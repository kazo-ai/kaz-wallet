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
