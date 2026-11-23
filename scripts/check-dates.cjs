const fs = require('fs');
const path = require('path');

const routesDir = path.join(process.cwd(), 'src/routes');
const files = fs.readdirSync(routesDir).filter(f => f.endsWith('.tsx') && !f.startsWith('__'));

const withDate = [];
const withoutDate = [];

for (const file of files) {
  const content = fs.readFileSync(path.join(routesDir, file), 'utf8');
  const url = '/' + file.replace('.tsx', '').split('.').join('/');

  // Look for PUBLISHED constant in source file
  const pubMatch = content.match(/const\s+PUBLISHED\s*=\s*["']([^"']+)["']/);
  // Check if Author component receives publishedDate
  const authorPub = content.includes('publishedDate=');

  if (pubMatch) {
    withDate.push({
      file,
      url,
      date: pubMatch[1],
      visibleInAuthor: authorPub,
      source: 'src/routes/' + file + ' (const PUBLISHED)'
    });
  } else {
    withoutDate.push({
      file,
      url,
      reason: 'No const PUBLISHED defined'
    });
  }
}

console.log('Total route files checked:', files.length);
console.log('Routes WITH published date:', withDate.length);
console.log('Routes WITHOUT published date:', withoutDate.length);

console.log('\n--- Sample Routes WITH Date ---');
withDate.slice(0, 10).forEach(w => console.log(`${w.date} | visible=${w.visibleInAuthor} | ${w.url}`));

console.log('\n--- Routes WITHOUT Date ---');
withoutDate.forEach(w => console.log(`${w.url} (${w.file})`));

