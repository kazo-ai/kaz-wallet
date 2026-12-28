// Derive exactly the original Solana BIP-44 account path. This module never sends
// data to a server, stores a secret, logs a key, or implements transactions.
import { generateMnemonic, mnemonicToSeedSync, validateMnemonic } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";

export type DerivedWallet = { index: number; address: string; secretKey: string; path: string };
export function normalizeMnemonic(value: string) {
  return value.normalize("NFKD").trim().toLowerCase().split(/\s+/).filter(Boolean).join(" ");
}
export function createRecoveryPhrase() { return generateMnemonic(128); }
export function isValidRecoveryPhrase(value: string) { return validateMnemonic(normalizeMnemonic(value)); }
export function deriveSolanaWallet(value: string, index: number): DerivedWallet {
  const mnemonic = normalizeMnemonic(value);
  if (!validateMnemonic(mnemonic)) throw new Error("Invalid BIP-39 recovery phrase");
  if (!Number.isSafeInteger(index) || index < 0 || index >= 0x80000000) throw new Error("Invalid account index");
  const seed = mnemonicToSeedSync(mnemonic);
  const path = `m/44'/501'/${index}'/0'`;
  const derived = derivePath(path, seed.toString("hex")).key;
  try {
    const keypair = Keypair.fromSeed(derived);
    return { index, path, address: keypair.publicKey.toBase58(), secretKey: bs58.encode(keypair.secretKey) };
  } finally {
    seed.fill(0);
    derived.fill(0);
  }
}
