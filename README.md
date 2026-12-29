# KazWallet

**Your keys. Your workspace.**

A browser-local educational Solana key-derivation studio built with Next.js and TypeScript. Explore how a BIP-39 recovery phrase deterministically derives multiple Ed25519 accounts, without connecting to a network or sending funds.

[**Try KazWallet**](https://kaz-wallet.vercel.app/) · [Report an issue](https://github.com/kazo-ai/kaz-wallet/issues)

[![KazWallet 2.0 landing screen](docs/wallet-home.jpg)](https://kaz-wallet.vercel.app/)

> **Educational use only.** KazWallet is not independently audited or a production wallet. Never enter a recovery phrase connected to real funds, and never send assets to a test account generated here.

## Features

- Generate or recover a **test** BIP-39 mnemonic, with checksum validation.
- Derive successive Solana accounts from the historical path `m/44'/501'/index'/0'`.
- Copy public addresses, reveal private material explicitly, and reset the session.
- Dark and light themes, responsive setup and reduced-motion support.
- Browser-local session: no network RPC calls or server-side key handling.

Ethereum, transaction signing, transfers, live balances and custody are **not implemented**.

### Recovery preview

![Blank test recovery form; no recovery phrase or private key is displayed](docs/wallet-recovery.jpg)

The screen captures show the actual deployed interface. They contain no recovery phrases, accounts or private keys.

## How key derivation works

1. A test mnemonic is generated or validated using BIP-39.
2. The mnemonic becomes seed bytes.
3. The seed and indexed BIP-44-style path feed Ed25519 HD derivation.
4. Solana's keypair derives the corresponding public address; private material stays hidden unless explicitly revealed.

The earlier derivation path is retained for consistency. JavaScript memory cannot be guaranteed to be securely erased, and this educational tool is not a substitute for an audited wallet.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js, React, TypeScript |
| Cryptography | BIP-39, ed25519-hd-key, @solana/web3.js, bs58 |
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
lib/wallet.ts                 Mnemonic and Solana derivation
tests/wallet.test.mjs         Public test fixture and unit tests
docs/                         Safe screenshots
```

## Safety and verification

The test suite checks BIP-39 validity, deterministic distinct derivation, the historical path and public/private key correspondence using a public fixture. Secrets are not deliberately persisted or logged. These checks are not a security audit. Use only test phrases and do not deposit real assets.

Built by [Aindrayan Mitra (Kazo)](https://github.com/kazo-ai).
