# Changes by File

All original versions were backed up to `/audit_backup/` prior to making any modifications.

### 1. `vercel.json`
- Added missing permanent 301 redirect rule for `/bitcoin/what-is-a-bitcoin-wallet` -> `/bitcoin/bitcoin-wallets-complete-guide`.
- Added permanent 301 redirect rule for `/news/why-governments-regulate-cryptocurrency` -> `/guides/why-governments-regulate-cryptocurrency`.
- Verified all 10 approved redirect pairings return 301 at the edge.

### 2. `src/routes/__root.tsx`
- Injected `<meta name="viewport" content="width=device-width, initial-scale=1" />` into the HTML `<head>` block of `RootShell`. Ensures all SSR and client pages have standard mobile viewport scaling.

### 3. `src/lib/metadata.ts`
- Added `{ name: "viewport", content: "width=device-width, initial-scale=1" }` to the default metadata generation array.

### 4. `src/routes/ethereum.ethereum-layer-2-scaling-rollups-explained.tsx`
- Expanded body content from 0 words to 785 words of original, verified technical prose covering:
  - Base layer constraints and L1 gas mechanics.
  - Off-chain execution and on-chain settlement principles.
  - Optimistic rollups (fraud proofs, 7-day challenge windows) vs. Zero-Knowledge rollups (validity proofs, SNARKs/STARKs).
  - Architectural trade-offs (latency, proof generation cost, EVM equivalence).
  - User interaction workflows, gas mechanics, and bridging.
  - Maintained the required educational disclaimer: *"This article is educational. It isn't financial advice."*

### 5. Client Route Redirect Files
Updated the following routes to throw permanent client-side router redirects (`throw redirect({ to: ..., statusCode: 301 })`) matching `vercel.json`:
- `src/routes/ethereum.how-does-ethereum-staking-work.tsx` -> `/ethereum/what-is-ethereum-staking`
- `src/routes/bitcoin.what-is-the-bitcoin-halving.tsx` -> `/bitcoin/how-does-bitcoin-halving-work`
- `src/routes/bitcoin.how-bitcoin-wallets-work.tsx` -> `/bitcoin/bitcoin-wallets-complete-guide`
- `src/routes/bitcoin.what-is-a-bitcoin-wallet.tsx` -> `/bitcoin/bitcoin-wallets-complete-guide`
- `src/routes/bitcoin.what-is-a-bitcoin-seed-phrase.tsx` -> `/security/what-is-a-seed-phrase`
- `src/routes/guides.what-is-a-smart-contract-explained.tsx` -> `/ethereum/what-is-a-smart-contract`
- `src/routes/guides.why-crypto-regulation-matters.tsx` -> `/guides/why-governments-regulate-cryptocurrency`
- `src/routes/security.seed-phrase-storage-steel-vs-paper-vs-metal.tsx` -> `/security/how-to-store-crypto-seed-phrase-safely`

### 6. `src/routes/guides.crypto-regulation-hub.tsx`
- Fixed broken internal link from `/news/why-governments-regulate-cryptocurrency` (which caused a 404) to `/guides/why-governments-regulate-cryptocurrency`.

### 7. `src/routes/about.tsx`
- Standardized author references from "Ashir" to full name "Ashir Khan".
- Ensured byline links to `/author`.

### 8. `src/routes/author.tsx`
- Added clear `TODO` markers for verified author credentials and background without inventing facts or history.

### 9. `src/routes/altcoins.index.tsx`
- Injected direct contextual link to `/altcoins/what-is-an-altcoin` in the hub introduction copy to eliminate orphan status.

### 10. `src/routes/altcoins.what-is-an-ai-crypto-token.tsx`
- Injected contextual sibling link to `/altcoins/what-is-an-altcoin`.

### 11. `public/sitemap.xml` & `audit_backup/sitemap_final.xml`
- Rebuilt XML sitemap:
  - Removed all redirected URLs (such as `/bitcoin/what-is-a-bitcoin-wallet`).
  - Removed query parameters (`?page=`, `?q=`) and non-indexed search routes.
  - Maintained canonical structure with clean lastmod timestamps.
  - Final URL count: 131 valid 200-OK pages.

### 12. `audit_backup/redirects_final.json`
- Serialized current production redirect configuration for verification.

