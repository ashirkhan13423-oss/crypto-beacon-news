const fs = require('fs');
let code = fs.readFileSync('scripts/generate-sitemap-index.cjs', 'utf8');

const addition = `
const GONE_PATHS = new Set([
  '/news/bitcoin-fed-rate-hike-jobs-report-september-2026',
  '/news/bitcoin-jobs-report-september-2026-fed-rate-risk',
  '/news/notebooklm-review-2026-gemini-notebook-ai-research-tool',
  '/news/what-is-a-blockchain-fork',
  '/news/what-it-means-when-exchange-pauses-withdrawals',
  '/news/why-bitcoin-price-moves-more-than-stocks',
]);
`;

if (!code.includes('GONE_PATHS')) {
  code = code.replace('const redirectSources = new Set(', addition + '\nconst redirectSources = new Set(');
  code = code.replace('if (redirectSources.has(slug)) {', 'if (GONE_PATHS.has(slug)) {\n    removed.push({ slug, reason: "410 permanently removed route" });\n    continue;\n  }\n\n  if (redirectSources.has(slug)) {');
  fs.writeFileSync('scripts/generate-sitemap-index.cjs', code, 'utf8');
  console.log('Updated generate-sitemap-index.cjs cleanly.');
} else {
  console.log('Already contains GONE_PATHS.');
}
