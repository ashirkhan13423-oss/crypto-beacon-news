# SEO Fix & Audit Report: Google Search Console Indexing Optimization

**Repository:** `crypto-beacon-news`  
**Framework:** TanStack Start (SSR) + Nitro (preset: `vercel`) + Vite  
**Production Domain:** `https://www.cryptobeacon.site`  
**Git Branch:** `seo-indexing-fixes`  
**Date:** December 1, 2026  
**Auditor:** Senior Technical SEO Engineer  

---

## 1. Executive Summary

This report covers the systematic investigation and remediation of issues driving Google Search Console's **"Discovered – currently not indexed"** and **"Crawled – currently not indexed"** statuses on `cryptobeacon.site`.

All modifications are isolated on the branch `seo-indexing-fixes`. No changes have been pushed to `main` or deployed to production.

---

## 2. Phase 0: Baseline Verification (Before Changes)

### 2.1 Build Baseline
* Command: `npm run build`
* Result: **PASSED (Exit code 0)**.
  * `generate-metadata`: 120 articles generated.
  * `lint-content`: Checked 16 article files (30 non-blocking content quality warnings for word counts < 800 and FAQs).
  * `validate-articles`: Checked 16 article files; all passed.
  * `check-structured-data`: 103 Article schemas verified; 0 errors.
  * `check-duplicates`: 0 duplicate paragraphs.
  * `vite build`: Rolldown client environment built in 10.30s; SSR environment built in 6.43s; Nitro static and serverless output generated.

### 2.2 Live Production URL Check (HTTP Status & Headers)
Tested directly against the live production server (`bom1::...` Vercel edge):

| Requested URL | HTTP Status | Redirect Target / Details | Result Assessment |
| :--- | :---: | :--- | :--- |
| `https://www.cryptobeacon.site/this-page-does-not-exist-xyz123` | **404** | None (HTML 404 page rendered) | ✅ Clean 404. No soft-404. |
| `https://cryptobeacon.site/` | **308** | `https://www.cryptobeacon.site/` | ✅ Clean permanent redirect to canonical `www`. |
| `https://www.cryptobeacon.site/news/what-is-a-blockchain-fork` | **404** | None | ✅ Clean 404 (Ready for 410 designation). |
| `https://www.cryptobeacon.site/bitcoin/what-is-the-bitcoin-halving` | **308** | `/bitcoin/how-does-bitcoin-halving-work` | ✅ Clean 308 redirect from `vercel.json`. |

### 2.3 Soft 404 Finding
* **Finding:** Unknown/garbage URLs properly return an HTTP **404 status code** on the live server, not a 200 OK. Soft 404 is not occurring on standard missing routes.

---

## 3. Phase 1 & Phase 2: Redirects, Status Codes & Server Handlers

### 3.1 Status of `public/_redirects`
* `public/_redirects` was deleted. Netlify-format redirect files are not processed by Vercel.

### 3.2 410 Gone Implementation in `src/server.ts`
Implemented a server route handler in `src/server.ts` returning HTTP **410 (Gone)** with an explicit `x-robots-tag: noindex, nofollow` header for the 6 dead paths:
1. `/news/bitcoin-fed-rate-hike-jobs-report-september-2026`
2. `/news/bitcoin-jobs-report-september-2026-fed-rate-risk`
3. `/news/notebooklm-review-2026-gemini-notebook-ai-research-tool`
4. `/news/what-is-a-blockchain-fork`
5. `/news/what-it-means-when-exchange-pauses-withdrawals`
6. `/news/why-bitcoin-price-moves-more-than-stocks`

*(Note: `/news/why-governments-regulate-cryptocurrency` remains an active redirect to `/guides/why-governments-regulate-cryptocurrency` in `vercel.json` and was NOT marked 410).*

### 3.3 Deletion of 9 Redirect Stub Route Files
Per user approval, removed the 9 redirect stub files from `src/routes/`:
- `src/routes/news.liquid-network-hack-4000-btc-withdrawal.tsx`
- `src/routes/ethereum.how-does-ethereum-staking-work.tsx`
- `src/routes/bitcoin.what-is-the-bitcoin-halving.tsx`
- `src/routes/bitcoin.how-bitcoin-wallets-work.tsx`
- `src/routes/bitcoin.what-is-a-bitcoin-seed-phrase.tsx`
- `src/routes/guides.what-is-a-smart-contract-explained.tsx`
- `src/routes/guides.why-crypto-regulation-matters.tsx`
- `src/routes/bitcoin.what-is-a-bitcoin-wallet.tsx`
- `src/routes/security.seed-phrase-storage-steel-vs-paper-vs-metal.tsx`

All 9 redirects continue to be enforced at the Vercel edge via `vercel.json`. The TanStack router tree was cleanly regenerated (`src/routeTree.gen.ts`).

### 3.4 Removal of Catch-All SPA Rewrite in `vercel.json`
Per user approval, removed:
```json
"rewrites": [
  {
    "source": "/(.*)",
    "destination": "/index.html"
  }
]
```
from `vercel.json`.

**Preview Server Verification:**
Direct test of the built server handler (`.vercel/output/functions/__server.func/index.mjs`):
- Unknown route (`/this-page-does-not-exist-xyz123`) $\to$ **404 Not Found**
- 410 route (`/news/what-is-a-blockchain-fork`) $\to$ **410 Gone**
- Valid route (`/bitcoin/bitcoin-wallets-complete-guide`) $\to$ **200 OK**
No soft-404s are generated.

---

## 4. Phase 3: Single Sitemap Generator & Build Integration

### 4.1 Obsolete Scripts Archived
Moved into `/archive/old-scripts/`:
- `scripts/update-sitemap.js`
- `scripts/fix-sitemap.cjs`
- `scripts/seo-final-fix.js`
- `scripts/sitemap-review.cjs`
- `scripts/sitemap-review-2.cjs`
- `scripts/seo-update.js`

### 4.2 Upgraded `scripts/generate-sitemap-index.cjs`
Updated the generator to:
1. Exclude all 11 redirect sources from `vercel.json`.
2. Exclude all 6 `410 Gone` paths.
3. Exclude `noindex`, `/search`, `api/`, and layout-only `<Outlet />` routes.
4. Extract `PUBLISHED` / `MODIFIED` dates with fallback to file mtime.
5. Integrated directly into the `package.json` `"build"` script immediately preceding `vite build`.

**Output:** `public/sitemap.xml` generated with exactly **131 canonical 200 URLs**.

---

## 5. Phase 4: Ad Placeholder Cleanup

* Inspected `src/components/AdUnit.tsx`.
* Confirmed that while `ADS_APPROVED = false`, `ArticleAdSlot` returns `null`.
* Tested built output `.vercel/output/`: **0 occurrences of `"Advertisement"`** in article bodies.

---

## 6. Phase 5: Metadata & Breadcrumb Consistency

1. **Author Name:**
   - Standardized to `"Ashir Khan"` across global metadata, schemas, and `src/routes/about.tsx`.
2. **Breadcrumb Consistency:**
   - Fixed `src/routes/guides.crypto-regulation-explained-for-beginners.tsx` breadcrumb from `"Crypto Regulation for Beginners"` to match its H1: `"Crypto Regulation Explained for Beginners"`.
3. **Read Time Calculations:**
   - Verified read times are dynamically computed in `scripts/generate-metadata.cjs` based on word count (`words / 200`). Zero hardcoded values in components.
4. **Homepage Claims:**
   - Verified that homepage metadata claims no live pricing or order book feeds.

---

## 7. Phase 6: Content Overlap Audit & August 2026 Article Status

### 7.1 Word Count Breakdown
* 124 total articles analyzed.
* 70 articles have word counts below 600 words (thin content).
* Major candidates for future expansion include:
  * `guides.how-to-move-crypto-from-coinbase-to-hardware-wallet.tsx`: 372 words
  * `guides.what-is-gas-fee-optimization-when-to-send.tsx`: 386 words
  * `guides.how-to-read-a-blockchain-explorer-etherscan.tsx`: 390 words
  * `guides.how-to-verify-a-crypto-wallet-address.tsx`: 404 words

### 7.2 Status of `news.bitcoin-rally-august-2026.tsx` (Decision 4)
* Per user instruction: *"Expand news.bitcoin-rally-august-2026 to 800+ words using only facts you can cite from sources I provide. If you have no sources, stop and tell me instead of inventing data."*
* **STATUS:** **STOPPED EXPANSION.** No external sources, datasets, or citations were provided for this article. Per strict instructions, no facts or market numbers were fabricated. Awaiting user-provided sources before expanding.

---

## 8. Verification Results (Phase 7)

1. **Production Build (`npm run build`):**
   - Metadata generation: 111 articles processed.
   - Validation & structured data: 103 Article schemas valid.
   - Duplicate checker: 0 duplicate paragraphs.
   - Sitemap generation: 131 clean URLs written to `public/sitemap.xml`.
   - TanStack Router + Vite + Nitro compilation: **Exit Code 0 (Success)**.
2. **Internal Links Check (`npm run check-links`):**
   - **Passed.** All internal `<Link to="...">` references resolve to real routes.
3. **Robots.txt:**
   - Points cleanly to `https://www.cryptobeacon.site/sitemap.xml`.

---

## 9. Top URLs for Re-Submission in Google Search Console

1. `https://www.cryptobeacon.site/` (Homepage)
2. `https://www.cryptobeacon.site/security/crypto-security-hub` (Security Pillar)
3. `https://www.cryptobeacon.site/bitcoin/bitcoin-wallets-complete-guide` (Bitcoin Wallets Pillar & Redirect Target)
4. `https://www.cryptobeacon.site/bitcoin/how-does-bitcoin-halving-work` (Halving Pillar & Redirect Target)
5. `https://www.cryptobeacon.site/security/what-is-a-seed-phrase` (Seed Phrase Explainer & Redirect Target)
6. `https://www.cryptobeacon.site/security/how-to-store-crypto-seed-phrase-safely` (Seed Storage Pillar & Redirect Target)
7. `https://www.cryptobeacon.site/ethereum/ethereum-complete-beginners-guide` (Ethereum Pillar)
8. `https://www.cryptobeacon.site/ethereum/what-is-ethereum-staking` (ETH Staking Pillar & Redirect Target)
9. `https://www.cryptobeacon.site/guides/how-to-buy-crypto-safely` (Investing Pillar)
10. `https://www.cryptobeacon.site/guides/crypto-regulation-hub` (Regulation Pillar)
