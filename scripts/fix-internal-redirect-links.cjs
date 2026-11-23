const fs = require('fs');

const vj = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const redirects = vj.redirects.slice(1); // ignore root wildcard

const files = fs.readdirSync('src/routes').filter(f => f.endsWith('.tsx'));
let totalReplaced = 0;

for (const f of files) {
  const filePath = 'src/routes/' + f;
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  for (const r of redirects) {
    // Only replace internal links or references pointing to the old source
    // Do not alter the canonical URL or file route self-declarations if any
    const doubleQuotePattern = new RegExp(`to=["']${r.source}["']`, 'g');
    const hrefPattern = new RegExp(`href=["']${r.source}["']`, 'g');
    const linkPattern = new RegExp(`['"]${r.source}['"]`, 'g');

    // Be careful to replace only in JSX links, related cards, or markdown text
    if (content.includes(`"${r.source}"`) || content.includes(`'${r.source}'`)) {
      // Don't replace if this is the actual file defining its route id
      if (f.replace('.tsx', '').replace(/\./g, '/') === r.source.slice(1)) {
        continue;
      }
      content = content.split(`"${r.source}"`).join(`"${r.destination}"`);
      content = content.split(`'${r.source}'`).join(`'${r.destination}'`);
      changed = true;
      totalReplaced++;
    }
  }

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
}

console.log(`Successfully updated redirected links across ${totalReplaced} instances.`);
