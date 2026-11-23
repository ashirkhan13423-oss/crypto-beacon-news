const fs = require('fs');
const list = JSON.parse(fs.readFileSync('clean_articles.json'));
const sorted = list.sort((a,b) => a.route.localeCompare(b.route));
for (const a of sorted) {
  console.log(`${a.route} ||| ${a.title}`);
}
