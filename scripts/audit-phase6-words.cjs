const fs = require('fs');
const meta = JSON.parse(fs.readFileSync('src/data/generated-metadata.json', 'utf8'));

const files = fs.readdirSync('src/routes').filter(f => f.endsWith('.tsx'));
const nonArticle = new Set([
  'index.tsx', '__root.tsx', '404.tsx', 'about.tsx', 'contact.tsx', 'privacy.tsx', 'terms.tsx', 'sitemap.tsx', 'search.tsx',
  'news.tsx', 'guides.tsx', 'security.tsx', 'bitcoin.tsx', 'ethereum.tsx', 'altcoins.tsx', 'defi.tsx',
  'category.bitcoin.tsx', 'category.ethereum.tsx', 'category.security.tsx', 'category.defi.tsx', 'category.altcoins.tsx', 'category.guides.tsx', 'category.news.tsx',
  'affiliate-disclosure.tsx', 'author.tsx', 'corrections.tsx', 'disclaimer.tsx', 'editorial-policy.tsx', 'glossary.index.tsx', 'etfs.index.tsx', 'taxes.index.tsx', 'learn.index.tsx', 'news.index.tsx', 'guides.index.tsx', 'security.index.tsx', 'bitcoin.index.tsx', 'ethereum.index.tsx', 'altcoins.index.tsx', 'defi.index.tsx'
]);

const articles = [];

for (const f of files) {
  if (nonArticle.has(f)) continue;

  const content = fs.readFileSync('src/routes/' + f, 'utf8');
  const route = '/' + f.replace('.tsx', '').replace(/\./g, '/');
  
  const titleMatch = content.match(/const\s+(?:TITLE|META_TITLE)\s*=\s*["'`](.*?)["'`]/);
  const descMatch = content.match(/const\s+(?:DESC|META_DESC)\s*=\s*["'`](.*?)["'`]/);
  const h1Match = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  
  const title = titleMatch ? titleMatch[1].trim() : '';
  const desc = descMatch ? descMatch[1].trim() : '';
  const h1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : '';

  const metaData = meta[route] || {};
  const wordCount = metaData.wordCount || 0;

  articles.push({
    file: f,
    route,
    title,
    desc,
    h1,
    wordCount
  });
}

const under600 = articles.filter(a => a.wordCount < 600);
console.log('Total articles audited:', articles.length);
console.log('Articles under 600 words:', under600.length);

fs.writeFileSync('articles_audit_600.json', JSON.stringify({
  total: articles.length,
  under600Count: under600.length,
  under600List: under600.map(a => ({ route: a.route, file: a.file, words: a.wordCount, title: a.title })),
  allArticles: articles
}, null, 2));

console.log('Top 10 lowest word counts:');
console.log(under600.sort((a,b) => a.wordCount - b.wordCount).slice(0, 10));
