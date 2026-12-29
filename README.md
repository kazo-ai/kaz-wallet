# KazWallet

**Multi-chain key derivation, built for learning.**

A browser-local educational multi-chain wallet built with Next.js and TypeScript. Explore how a BIP-39 recovery phrase deterministically derives Solana (Ed25519) and Ethereum (secp256k1) accounts, without connecting to a network or sending funds.

[**Try KazWallet**](https://kaz-wallet.vercel.app/) · [Report an issue](https://github.com/kazo-ai/kaz-wallet/issues)

[![KazWallet home, original design restored](docs/wallet-home.jpg)](https://kaz-wallet.vercel.app/)

> **Educational use only.** KazWallet is not independently audited or a production wallet. Never enter a recovery phrase connected to real funds, and never send assets to a test account generated here.

## Features

- Generate or recover a **test** BIP-39 mnemonic, with checksum validation.
- Derive successive Solana accounts from the historical path `m/44'/501'/index'/0'`.
- Derive checksummed Ethereum addresses using BIP-32 and the indexed BIP-44 path `m/44'/60'/0'/0/index`.
- Switch networks, manage independently indexed wallets, and remove accounts without reusing their indexes.
- Copy public addresses, reveal private material explicitly, and reset the session.
- Dark and light themes, responsive setup and reduced-motion support.
- Browser-local session: no network RPC calls or server-side key handling.

Transaction signing, transfers, live balances and custody are **not implemented**.

### Recovery preview

![Empty Ethereum recovery form, no secrets displayed](docs/wallet-recovery.jpg)

## How key derivation works

1. A test mnemonic is generated or validated using BIP-39.
2. The mnemonic becomes seed bytes.
3. The seed and indexed BIP-44-style path feed Ed25519 or secp256k1 HD derivation.
4. Solana derives a Base58 public address; Ethereum derives an EIP-55 checksummed address using Keccak-256. Private material stays hidden unless explicitly revealed.

The original Solana path is retained for consistency. Ethereum uses the common indexed account path (not the old Solana-style Ethereum logic); addresses from the incorrect earlier implementation cannot be recovered as standard Ethereum accounts. JavaScript memory cannot be guaranteed to be securely erased, and this educational tool is not a substitute for an audited wallet.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js, React, TypeScript |
| Cryptography | BIP-39, ed25519-hd-key, @solana/web3.js, bs58, @noble/curves, @noble/hashes |
| UI | CSS, local Nocturn typography, Lucide icons |
| Hosting | Vercel |

## Local development

Requirements: Node.js 22+ (the test command uses native TypeScript stripping) and npm.

```bash
git clone https://github.com/kazo-ai/kaz-wallet.git
cd kaz-wallet
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No RPC keys, API keys or environment variables are required.

```bash
npm test        # deterministic derivation and mnemonic validation
npm run build   # production build
npm start       # serve the production build
```

## Source layout

```text
app/                          Page, layout, styling
components/walletgenerator.tsx Guided setup and derived-account UI
lib/wallet.ts                 Mnemonic and multi-chain derivation
tests/wallet.test.mjs         Public test fixture and unit tests
docs/                         Safe screenshots
```

## Safety and verification

The test suite checks BIP-39 validity, deterministic distinct derivation, the historical Solana path, public/private key correspondence, and Ethereum addresses from a known public development mnemonic. Secrets are not deliberately persisted or logged. The BIP-32 child-key derivation is composed from Noble hashing and curve primitives and verified against known addresses. These checks are not a security audit. Use only test phrases and do not deposit real assets.

References: [BIP-32](https://bips.dev/32/), [BIP-44](https://bips.dev/44/), [EIP-55](https://eips.ethereum.org/EIPS/eip-55).

Built by [Aindrayan Mitra (Kazo)](https://github.com/kazo-ai).
