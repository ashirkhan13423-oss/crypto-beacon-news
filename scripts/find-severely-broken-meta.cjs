const fs = require('fs');
const files = fs.readdirSync('src/routes').filter(f => f.endsWith('.tsx'));
const truncated = [];

for (const f of files) {
  const content = fs.readFileSync('src/routes/' + f, 'utf8');
  const titleMatch = content.match(/const\s+(?:TITLE|META_TITLE)\s*=\s*["'`](.*?)["'`]/);
  const descMatch = content.match(/const\s+(?:DESC|META_DESC)\s*=\s*["'`](.*?)["'`]/);
  
  if (titleMatch) {
    const title = titleMatch[1];
    const desc = descMatch ? descMatch[1] : '';
    const isTruncatedTitle = title.endsWith('What') || title.endsWith('Beginner') || title.endsWith('How') || title.endsWith('Bitcoin') || title.endsWith('(') || title.length < 45 || title.length > 60;
    const isShortDesc = desc.length < 140 || desc.length > 160;

    if (isTruncatedTitle || isShortDesc) {
      truncated.push({
        file: f,
        title,
        titleLen: title.length,
        isTruncatedTitle,
        desc,
        descLen: desc.length,
        isShortDesc
      });
    }
  }
}

console.log('Total articles needing title/desc optimization:', truncated.length);
fs.writeFileSync('truncated_candidates.json', JSON.stringify(truncated, null, 2));

const severe = truncated.filter(t => 
  t.title.endsWith('What') || 
  t.title.endsWith('Beginner') || 
  t.title.endsWith('Bitcoin') || 
  t.title.endsWith('(') ||
  t.descLen < 100
);
console.log('Severe truncation count:', severe.length);
for (const s of severe) {
  console.log(`${s.file} | TITLE (${s.titleLen}): "${s.title}" | DESC (${s.descLen}): "${s.desc}"`);
}
