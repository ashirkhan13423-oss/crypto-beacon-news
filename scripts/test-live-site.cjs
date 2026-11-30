const https = require('https');

function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) SEO-Verifier/1.0' }, timeout: 10000 }, (res) => {
      let data = '';
      res.on('data', chunk => { if (data.length < 50000) data += chunk; });
      res.on('end', () => {
        resolve({
          url,
          status: res.statusCode,
          headers: res.headers,
          bodySnippet: data.slice(0, 3000)
        });
      });
    }).on('error', (err) => {
      resolve({ url, error: err.message });
    });
  });
}

async function run() {
  const urls = [
    'https://www.cryptobeacon.site/',
    'https://cryptobeacon.site/',
    'https://www.cryptobeacon.site/robots.txt',
    'https://www.cryptobeacon.site/sitemap.xml',
    'https://www.cryptobeacon.site/bitcoin/bitcoin-wallets-complete-guide',
    'https://www.cryptobeacon.site/security/crypto-security-hub',
    'https://www.cryptobeacon.site/bitcoin/what-is-the-bitcoin-halving',
    'https://www.cryptobeacon.site/bitcoin/bitcoin-address-vs-wallet-address',
    'https://www.cryptobeacon.site/ethereum/proof-of-stake-explained'
  ];

  for (const u of urls) {
    const res = await checkUrl(u);
    console.log('--------------------------------------------------');
    console.log('URL:', u);
    if (res.error) {
      console.log('Error:', res.error);
    } else {
      console.log('Status:', res.status);
      if (res.headers.location) console.log('Location:', res.headers.location);
      if (res.headers['x-vercel-id']) console.log('Vercel ID:', res.headers['x-vercel-id']);
      if (res.headers.server) console.log('Server:', res.headers.server);
      
      const titleMatch = res.bodySnippet.match(/<title>([^<]*)<\/title>/i);
      const descMatch = res.bodySnippet.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
      const canonicalMatch = res.bodySnippet.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);

      if (titleMatch) console.log('Title:', titleMatch[1]);
      if (descMatch) console.log('Desc:', descMatch[1]);
      if (canonicalMatch) console.log('Canonical:', canonicalMatch[1]);
      if (u.endsWith('.txt') || u.endsWith('.xml')) {
        console.log('Snippet:', res.bodySnippet.slice(0, 200).replace(/\n/g, ' '));
      }
    }
  }
}

run();
