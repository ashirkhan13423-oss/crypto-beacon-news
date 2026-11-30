const fs = require('fs');
const path = require('path');

function searchDir(dir, term) {
  let count = 0;
  if (!fs.existsSync(dir)) return count;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      count += searchDir(full, term);
    } else if (e.isFile() && (e.name.endsWith('.html') || e.name.endsWith('.js') || e.name.endsWith('.mjs'))) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes(term)) {
        console.log(`Found "${term}" in ${full}`);
        count++;
      }
    }
  }
  return count;
}

const vCount = searchDir('.vercel/output', 'Advertisement');
console.log('Total occurrences of "Advertisement" in .vercel/output:', vCount);
