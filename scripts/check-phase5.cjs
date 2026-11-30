const fs = require('fs');

console.log('--- About page author check ---');
const about = fs.readFileSync('src/routes/about.tsx', 'utf8');
const aboutMatches = about.match(/Ashir[^\n<]*/g) || [];
console.log('About occurrences:', aboutMatches);

console.log('--- Breadcrumb crypto-regulation-explained-for-beginners check ---');
const reg = fs.readFileSync('src/routes/guides.crypto-regulation-explained-for-beginners.tsx', 'utf8');
const lines = reg.split('\n');
lines.forEach((l, idx) => {
  if (l.includes('Breadcrumb') || l.includes('breadcrumb') || l.includes('item:') || l.includes('name:')) {
    console.log(`Line ${idx+1}: ${l}`);
  }
});
const regH1 = reg.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
console.log('Reg H1:', regH1 ? regH1[1].trim() : 'NONE');

console.log('--- Read-time calculations check ---');
const files = fs.readdirSync('src/routes').filter(f => f.endsWith('.tsx'));
const hardcodedReadTime = [];
for (const f of files) {
  const content = fs.readFileSync('src/routes/' + f, 'utf8');
  const matches = content.match(/[0-9]+\s*min read/g);
  if (matches) hardcodedReadTime.push({ file: f, matches });
}
console.log('Files with literal min read count:', hardcodedReadTime.length);
if (hardcodedReadTime.length > 0) console.log(hardcodedReadTime.slice(0, 5));

console.log('--- Homepage title and meta description price data check ---');
const index = fs.readFileSync('src/routes/index.tsx', 'utf8');
const indexTitle = index.match(/const\s+(?:TITLE|META_TITLE)\s*=\s*["'`](.*?)["'`]/);
const indexDesc = index.match(/const\s+(?:DESC|META_DESC)\s*=\s*["'`](.*?)["'`]/);
console.log('Index title:', indexTitle ? indexTitle[1] : 'NONE');
console.log('Index desc:', indexDesc ? indexDesc[1] : 'NONE');
