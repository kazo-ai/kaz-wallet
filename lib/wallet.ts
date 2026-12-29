import { generateMnemonic, mnemonicToSeedSync, validateMnemonic } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";
import { secp256k1 } from "@noble/curves/secp256k1";
import { hmac } from "@noble/hashes/hmac";
import { sha512 } from "@noble/hashes/sha512";
import { keccak_256 } from "@noble/hashes/sha3";
import { bytesToHex, hexToBytes, concatBytes, utf8ToBytes } from "@noble/hashes/utils";

export type Network = "Solana" | "Ethereum";
export type DerivedWallet = { network: Network; index: number; address: string; secretKey: string; path: string };
const HARDENED = 0x80000000;
const ORDER = secp256k1.CURVE.n;

export function normalizeMnemonic(value: string) {
  return value.normalize("NFKD").trim().toLowerCase().split(/\s+/).filter(Boolean).join(" ");
}
export function createRecoveryPhrase() { return generateMnemonic(128); }
export function isValidRecoveryPhrase(value: string) { return validateMnemonic(normalizeMnemonic(value)); }
function checkedSeed(value: string, index: number) {
  const mnemonic = normalizeMnemonic(value);
  if (!validateMnemonic(mnemonic)) throw new Error("Invalid BIP-39 recovery phrase");
  if (!Number.isSafeInteger(index) || index < 0 || index >= HARDENED) throw new Error("Invalid account index");
  return mnemonicToSeedSync(mnemonic);
}
export function deriveSolanaWallet(value: string, index: number): DerivedWallet {
  const seed = checkedSeed(value, index);
  const path = `m/44'/501'/${index}'/0'`;
  try {
    const derived = derivePath(path, seed.toString("hex")).key;
    try {
      const keypair = Keypair.fromSeed(derived);
      return { network: "Solana", index, path, address: keypair.publicKey.toBase58(), secretKey: bs58.encode(keypair.secretKey) };
    } finally { derived.fill(0); }
  } finally { seed.fill(0); }
}

// BIP-32 CKDpriv over secp256k1 using Noble's curve and hash primitives.
// Invalid child scalars fail explicitly rather than silently changing the displayed path.
// https://bips.dev/32/
function scalar(bytes: Uint8Array) { return BigInt("0x" + bytesToHex(bytes)); }
function scalarBytes(value: bigint) { return hexToBytes(value.toString(16).padStart(64, "0")); }
function ethereumPrivateKey(seed: Uint8Array, index: number) {
  let material = hmac(sha512, utf8ToBytes("Bitcoin seed"), seed);
  try {
    let key = scalar(material.subarray(0, 32));
    if (key === 0n || key >= ORDER) throw new Error("Invalid master key");
    for (const component of [44 + HARDENED, 60 + HARDENED, HARDENED, 0, index]) {
      const privateBytes = scalarBytes(key);
      const indexBytes = new Uint8Array(4);
      new DataView(indexBytes.buffer).setUint32(0, component, false);
      const data = concatBytes(component >= HARDENED
        ? concatBytes(new Uint8Array([0]), privateBytes)
        : secp256k1.getPublicKey(privateBytes, true), indexBytes);
      try {
        const next = hmac(sha512, material.subarray(32), data);
        material.fill(0);
        material = next;
        const left = scalar(material.subarray(0, 32));
        if (left >= ORDER) throw new Error("Invalid child key; select a different recovery phrase or account");
        key = (key + left) % ORDER;
        if (key === 0n) throw new Error("Invalid child key; select a different recovery phrase or account");
      } finally { privateBytes.fill(0); data.fill(0); }
    }
    return scalarBytes(key);
  } finally { material.fill(0); }
}

export function ethereumAddress(privateKey: Uint8Array): string {
  const publicKey = secp256k1.getPublicKey(privateKey, false);
  const address = bytesToHex(keccak_256(publicKey.subarray(1)).subarray(12));
  const checksum = bytesToHex(keccak_256(utf8ToBytes(address)));
  return "0x" + Array.from(address, (char, i) => parseInt(checksum[i], 16) >= 8 ? char.toUpperCase() : char).join("");
}
export function deriveEthereumWallet(value: string, index: number): DerivedWallet {
  const seed = checkedSeed(value, index);
  try {
    const key = ethereumPrivateKey(seed, index);
    try {
      return { network: "Ethereum", index, path: `m/44'/60'/0'/0/${index}`, address: ethereumAddress(key), secretKey: "0x" + bytesToHex(key) };
    } finally { key.fill(0); }
  } finally { seed.fill(0); }
}
export function deriveWallet(network: Network, value: string, index: number) {
  return network === "Solana" ? deriveSolanaWallet(value, index) : deriveEthereumWallet(value, index);
}
