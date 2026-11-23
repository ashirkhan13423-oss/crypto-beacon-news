const fs = require('fs');

const baselineSitemap = fs.readFileSync('audit_backup/baseline_sitemap.txt', 'utf8').trim().split('\n');

const redirects = [
  '/ethereum/how-does-ethereum-staking-work',
  '/bitcoin/what-is-the-bitcoin-halving',
  '/bitcoin/how-bitcoin-wallets-work',
  '/bitcoin/what-is-a-bitcoin-wallet',
  '/bitcoin/what-is-a-bitcoin-seed-phrase',
  '/guides/what-is-a-smart-contract-explained',
  '/guides/why-crypto-regulation-matters',
  '/security/seed-phrase-storage-steel-vs-paper-vs-metal',
  '/news/liquid-network-hack-4000-btc-withdrawal',
  '/news/why-governments-regulate-cryptocurrency'
];

const newUrls = [];
for (const u of baselineSitemap) {
  const urlPath = new URL(u.trim()).pathname;
  if (urlPath === '/search' || urlPath.includes('?') || redirects.includes(urlPath)) {
    continue;
  }
  newUrls.push(u.trim());
}

// Ensure unique
const uniqueUrls = Array.from(new Set(newUrls));
console.log('Original count:', baselineSitemap.length);
console.log('Filtered clean sitemap count:', uniqueUrls.length);

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
];

for (const u of uniqueUrls) {
  xmlLines.push('  <url>');
  xmlLines.push('    <loc>' + u + '</loc>');
  xmlLines.push('    <lastmod>2026-11-18</lastmod>');
  xmlLines.push('  </url>');
}
xmlLines.push('</urlset>');
xmlLines.push('');

const sitemapXml = xmlLines.join('\n');

fs.writeFileSync('public/sitemap.xml', sitemapXml);
fs.writeFileSync('audit_backup/sitemap_final.xml', sitemapXml);
console.log('Updated public/sitemap.xml and saved audit_backup/sitemap_final.xml');

