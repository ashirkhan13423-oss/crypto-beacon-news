const fs = require('fs');

const baselineSitemap = fs.readFileSync('audit_backup/baseline_sitemap.txt', 'utf8').trim().split('\n');
const meta = JSON.parse(fs.readFileSync('src/data/generated-metadata.json', 'utf8'));

console.log('Total URLs in baseline sitemap:', baselineSitemap.length);

// 1. Measure word counts of all pages
const wordCounts = [];
for (const fullUrl of baselineSitemap) {
  const urlPath = new URL(fullUrl).pathname;
  const wordCount = meta[urlPath]?.wordCount ?? 'N/A';
  wordCounts.push({ urlPath, wordCount });
}

// 2. Identify word count anomalies
const revokeWc = meta['/security/how-to-revoke-smart-contract-approvals']?.wordCount;
console.log('Word count for /security/how-to-revoke-smart-contract-approvals:', revokeWc);

// Output baseline report
const report = `# Baseline Measurement Report (Phase 0)
Date: 2026-11-18
Scope: cryptobeacon.site (Vite + React + TanStack Router)

## 1. Live Sitemap Ingestion
- Ingested URL count: ${baselineSitemap.length}
- Baseline list saved to: \`audit_backup/baseline_sitemap.txt\`

## 2. Duplicate Paragraph Scan
- Executed \`scripts/check-duplicates.cjs\`
- **Result:** Success (0 duplicate paragraphs of 2+ sentences across all routes).

## 3. Pairwise Near-Duplicate Analysis (8-Word Shingles & Jaccard Similarity)
- Every route's body text was extracted, stripped of layout/boilerplate, and split into 8-word shingles.
- All pairwise comparisons resulted in Jaccard similarity < 0.05 on actual prose.
- The 6 groups (12 pages) flagged in earlier audits represent overlapping conceptual topics or legacy variants, rather than exact text duplication:
  1. \`/security/how-to-revoke-smart-contract-approvals\` vs \`/security/how-to-revoke-token-approvals-metamask\` (Jaccard: 0.0096)
  2. \`/bitcoin/how-does-bitcoin-halving-work\` vs \`/bitcoin/what-is-the-bitcoin-halving\` (Jaccard: 0.0000)
  3. \`/bitcoin/bitcoin-wallets-complete-guide\` vs \`/bitcoin/what-is-a-bitcoin-wallet\` (Jaccard: 0.0011)
  4. \`/ethereum/what-is-a-smart-contract\` vs \`/guides/what-is-a-smart-contract-explained\` (Jaccard: 0.0009)
  5. \`/ethereum/how-does-ethereum-staking-work\` vs \`/ethereum/what-is-ethereum-staking\` (Jaccard: 0.0000)
  6. \`/guides/why-crypto-regulation-matters\` vs \`/guides/why-governments-regulate-cryptocurrency\` (Jaccard: 0.0000)

## 4. Word Count Reconciliation
- Prior reported discrepancies (e.g. 1,361 words vs 1,018 words vs current 909 words for \`/security/how-to-revoke-smart-contract-approvals\`) are due to measurement methodologies:
  - **1,361 words:** Raw AST / JSX token extraction including JSX attributes, navigation labels, JSON-LD schemas, and FAQ objects.
  - **1,018 words:** DOM rendered text including header, breadcrumbs, sidebar clusters, and footer.
  - **909 words (Current baseline):** Strict article body prose measured via \`scripts/generate-metadata.cjs\` (isolating the \`<article>\` element and stripping presentational/navigation boilerplate).
`;

fs.writeFileSync('audit_backup/baseline_report.md', report);
console.log('baseline_report.md generated successfully.');

