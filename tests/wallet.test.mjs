import test from "node:test";
import assert from "node:assert/strict";
import { deriveSolanaWallet, isValidRecoveryPhrase, normalizeMnemonic, createRecoveryPhrase } from "../lib/wallet.ts";
import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";
// Public BIP39 test vector: never use for real funds.
const fixture = "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about";
test("validates BIP39 and normalizes whitespace",()=>{
  assert.ok(isValidRecoveryPhrase(fixture));
  assert.equal(normalizeMnemonic("  "+fixture.toUpperCase().replaceAll(" ","  ")+" "),fixture);
  assert.ok(!isValidRecoveryPhrase("wrong phrase"));
  assert.ok(isValidRecoveryPhrase(createRecoveryPhrase()));
});
test("historical path preserved; public address corresponds to secret, not swapped",()=>{
  const result=deriveSolanaWallet(fixture,0);
  assert.equal(result.path,"m/44'/501'/0'/0'");
  assert.equal(bs58.decode(result.address).length,32);
  assert.equal(bs58.decode(result.secretKey).length,64);
  assert.equal(Keypair.fromSecretKey(bs58.decode(result.secretKey)).publicKey.toBase58(),result.address);
  assert.deepEqual(deriveSolanaWallet(fixture,0),result);
  assert.notEqual(deriveSolanaWallet(fixture,1).address,result.address);
  assert.throws(()=>deriveSolanaWallet(fixture,-1));
  assert.throws(()=>deriveSolanaWallet("wrong phrase",0));
});

import { deriveEthereumWallet, deriveWallet, ethereumAddress } from "../lib/wallet.ts";
import { hexToBytes } from "@noble/hashes/utils";
// Public Hardhat development mnemonic and its published addresses, never for real funds.
const hardhat = "test test test test test test test test test test test junk";
test("Ethereum follows the indexed BIP44 path and known EIP55 addresses", () => {
  const a = deriveEthereumWallet(hardhat, 0);
  const b = deriveEthereumWallet(hardhat, 1);
  assert.equal(a.path, "m/44'/60'/0'/0/0");
  assert.equal(b.path, "m/44'/60'/0'/0/1");
  assert.equal(a.address, "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266");
  assert.equal(b.address, "0x70997970C51812dc3A010C7d01b50e0d17dc79C8");
  assert.match(a.secretKey, /^0x[0-9a-f]{64}$/);
  assert.equal(ethereumAddress(hexToBytes(a.secretKey.slice(2))), a.address);
  assert.deepEqual(deriveWallet("Ethereum", hardhat, 0), a);
  assert.notEqual(deriveWallet("Solana", hardhat, 0).address, a.address);
  assert.throws(() => deriveEthereumWallet(hardhat, -1));
  assert.throws(() => deriveEthereumWallet(hardhat, 0x80000000));
  assert.throws(() => deriveEthereumWallet("not a valid phrase", 0));
});
