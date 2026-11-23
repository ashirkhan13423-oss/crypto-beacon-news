const fs = require('fs');
const list = JSON.parse(fs.readFileSync('articles_final.json'));

for (const a of list) {
  const content = fs.readFileSync('src/routes/' + a.file, 'utf8');
  
  // Extract h1
  const h1Match = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (h1Match) {
    a.h1 = h1Match[1].replace(/<[^>]+>/g, '').trim();
  } else {
    a.h1 = a.title;
  }
  
  // Clean title if it has fallback like "bitcoin what is a bitcoin wallet"
  if (a.title.includes(a.file.replace('.tsx','').replace(/\./g, ' '))) {
    a.title = a.h1 || a.title;
  }
}

fs.writeFileSync('articles_enriched.json', JSON.stringify(list, null, 2));
console.log('Enriched successfully. Total:', list.length);
