const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(full));
    } else if (file.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const buildDirs = ['.vercel/output/static', '.output/public', 'dist'];
let htmlFiles = [];
for (const d of buildDirs) {
  htmlFiles = htmlFiles.concat(walk(d));
}

console.log('Total built HTML files found across build output:', htmlFiles.length);

let totalImgs = 0;
let missingAlt = [];

for (const f of htmlFiles) {
  const content = fs.readFileSync(f, 'utf8');
  const imgs = content.match(/<img[^>]*>/gi) || [];
  totalImgs += imgs.length;
  for (const img of imgs) {
    if (!/alt\s*=/i.test(img)) {
      missingAlt.push({ file: f, img });
    }
  }
}

console.log('Total <img> tags in static HTML output:', totalImgs);
console.log('Total <img> tags missing alt attribute:', missingAlt.length);

// Also check SSR server bundle files (_ssr)
const ssrFiles = walk('.output/server/_ssr').concat(walk('.vercel/output/functions'));
console.log('\nChecking compiled SSR JavaScript modules for <img> templates...');
let ssrMissing = [];
for (const f of ssrFiles) {
  if (!f.endsWith('.mjs') && !f.endsWith('.js')) continue;
  const content = fs.readFileSync(f, 'utf8');
  const imgs = content.match(/<img[^>]*>/gi) || [];
  for (const img of imgs) {
    if (!/alt\s*=/i.test(img)) {
      ssrMissing.push({ file: f, img });
    }
  }
}
console.log('<img> missing alt in compiled SSR bundle output:', ssrMissing.length);

