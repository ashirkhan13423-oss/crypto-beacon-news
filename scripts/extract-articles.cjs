const fs = require('fs');
const path = require('path');

const routeFiles = fs.readdirSync('src/routes').filter(f => f.endsWith('.tsx'));
const nonArticle = new Set([
  'index.tsx', '__root.tsx', '404.tsx', 'about.tsx', 'contact.tsx', 'privacy.tsx', 'terms.tsx', 'sitemap.tsx', 'search.tsx',
  'news.tsx', 'guides.tsx', 'security.tsx', 'bitcoin.tsx', 'ethereum.tsx', 'altcoins.tsx', 'defi.tsx',
  'category.bitcoin.tsx', 'category.ethereum.tsx', 'category.security.tsx', 'category.defi.tsx', 'category.altcoins.tsx', 'category.guides.tsx', 'category.news.tsx'
]);

const articles = [];

for (const file of routeFiles) {
  if (nonArticle.has(file)) continue;

  const fullPath = path.join('src/routes', file);
  const content = fs.readFileSync(fullPath, 'utf8');

  const parts = file.replace('.tsx', '').split('.');
  const route = '/' + parts.join('/');

  let title = '';
  const titleMatch = content.match(/const\s+(?:TITLE|META_TITLE|PAGE_TITLE)\s*=\s*["'`](.*?)["'`]/) ||
                     content.match(/title:\s*["'`](.*?)["'`]/) ||
                     content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (titleMatch) {
    title = titleMatch[1].replace(/<[^>]+>/g, '').trim();
  } else {
    title = file.replace('.tsx', '').replace(/[-.]/g, ' ');
  }

  const category = parts[0];

  articles.push({
    file,
    route,
    category,
    title
  });
}

console.log('Count:', articles.length);
fs.writeFileSync('all_articles.json', JSON.stringify(articles, null, 2));
const catCounts = {};
articles.forEach(a => { catCounts[a.category] = (catCounts[a.category] || 0) + 1; });
console.log('Categories:', catCounts);
