const fs = require('fs');
const path = require('path');
const targetDir = 'archive/old-scripts';
if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });

const files = [
  'scripts/update-sitemap.js',
  'scripts/fix-sitemap.cjs',
  'scripts/seo-final-fix.js',
  'scripts/sitemap-review.cjs',
  'scripts/sitemap-review-2.cjs',
  'scripts/seo-update.js'
];

for (const f of files) {
  if (fs.existsSync(f)) {
    const dest = path.join(targetDir, path.basename(f));
    fs.renameSync(f, dest);
    console.log(`Moved ${f} to ${dest}`);
  }
}
