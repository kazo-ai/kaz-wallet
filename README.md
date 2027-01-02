# KazWallet

**Your crypto world, in one orbit.**

An interactive, browser-local educational wallet concept for Solana and Ethereum. Kaz brings together an animated product tour, a sample portfolio playground and the existing local test-account derivation lab.

[Live site](https://kaz-wallet.vercel.app/) · [Try the playground](https://kaz-wallet.vercel.app/wallet) · [Test key lab](https://kaz-wallet.vercel.app/keys)

## Highlight reel

[![KazWallet animated highlight reel: the new orbital homepage, swap storyboard, and fictional portfolio dashboard](https://raw.githubusercontent.com/kazo-ai/kazo-portfolio/84105c6b3f425b20de136b0d873b334148f39bde/docs/reels/kazwallet-highlight.gif)](https://kaz-wallet.vercel.app/)

*10.5-second loop of actual deployed app screens. The swap and portfolio values are fictional examples.* [Open the interactive app ↗](https://kaz-wallet.vercel.app/)

> **Educational use only.** KazWallet is not independently audited or a production wallet. Never use a recovery phrase connected to real funds, and never send assets to a generated test account.

## Explore the concept

| Experience | What it does |
| --- | --- |
| Animated landing page | Four scroll-driven chapters and interactive navigation |
| Portfolio | Fictional holdings, sample charts, allocation and masked balances |
| Discover | Search fictional sample assets, select a watchlist |
| Swap, send, receive and buy | Frontend-only previews with fixed illustrative rates |
| Activity | Filter and inspect fictional transaction history |
| Collectibles | Browse original abstract artwork, not NFTs |
| Settings | Theme controls and resettable, in-memory demo preferences |
| Local test key lab | Generate/recover disposable BIP-39 phrases and derive test accounts |

**Every playground balance, asset price, receipt and activity event is fictional.** No live market data, connection to a blockchain, transaction signing, payments or actual transfers are implemented.

### Test key lab

- Generate or recover a **test** BIP-39 mnemonic, with checksum validation.
- Derive Solana accounts via the preserved historical path `m/44'/501'/index'/0'`.
- Derive checksummed Ethereum addresses using the indexed path `m/44'/60'/0'/0/index`.
- Switch chains, manage independent account indexes, copy public addresses and explicitly reveal disposable key material when needed.
- Keys are derived in the browser and not deliberately persisted.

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
| UI | Framer Motion, Tailwind CSS, Radix UI, local Nocturn typography, Lucide icons |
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
app/                          Landing, playground, key lab, styling
components/kaz-landing.tsx    Scroll-driven product tour
components/kaz-playground.tsx Interactive fictional wallet UI
components/kaz-shared.tsx     Shared navigation and visual primitives
components/walletgenerator.tsx Guided setup and derived-account UI
lib/wallet.ts                 Mnemonic and multi-chain derivation
tests/wallet.test.mjs         Public test fixture and unit tests
public/kaz-orbit-hero.jpg     Original concept artwork
```

## Safety and verification

The test suite checks BIP-39 validity, deterministic distinct derivation, the historical Solana path, public/private key correspondence, and Ethereum addresses from a known public development mnemonic. Secrets are not deliberately persisted or logged. The BIP-32 child-key derivation is composed from Noble hashing and curve primitives and verified against known addresses. These checks are not a security audit. Use only test phrases and do not deposit real assets.

References: [BIP-32](https://bips.dev/32/), [BIP-44](https://bips.dev/44/), [EIP-55](https://eips.ethereum.org/EIPS/eip-55).

Built by [Aindrayan Mitra (Kazo)](https://github.com/kazo-ai).
