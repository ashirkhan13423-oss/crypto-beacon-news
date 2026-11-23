const fs = require('fs');
const files = fs.readdirSync('src/routes').filter(f => f.endsWith('.tsx'));
const vj = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const redirects = vj.redirects.slice(1);

let count = 0;
for (const f of files) {
  const content = fs.readFileSync('src/routes/' + f, 'utf8');
  for (const r of redirects) {
    if (content.includes('"' + r.source + '"') || content.includes("'" + r.source + "'")) {
      console.log(`Internal link to redirected URL: in ${f} -> ${r.source} (should be ${r.destination})`);
      count++;
    }
  }
}
console.log('Total internal links pointing to redirected targets:', count);
