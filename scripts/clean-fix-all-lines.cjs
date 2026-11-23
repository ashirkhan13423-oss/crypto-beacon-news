const fs = require('fs');

const OPTIMIZATIONS = {
  'bitcoin.bitcoin-address-vs-wallet-address.tsx': {
    title: 'Bitcoin Address vs Wallet Address: Differences Explained',
    desc: 'Understand the difference between a Bitcoin address and a wallet address. Learn format variations, generation mechanics, and how to avoid costly sending mistakes.'
  },
  'bitcoin.bitcoin-wallets-complete-guide.tsx': {
    title: 'Bitcoin Wallets Explained: Complete Guide to Self-Custody',
    desc: 'Comprehensive guide to Bitcoin wallets. Master cold storage, hot wallets, hardware setups, private keys, and seed phrases to secure your BTC safely in 2026.'
  },
  'bitcoin.how-does-bitcoin-halving-work.tsx': {
    title: 'How Does Bitcoin Halving Work? Complete Cycle Mechanics',
    desc: 'A complete technical breakdown of the Bitcoin halving: block reward reduction schedule, inflation supply dynamics, and why the 210,000 block cycle matters.'
  },
  'bitcoin.how-to-buy-your-first-bitcoin-safely.tsx': {
    title: 'How to Buy Your First Bitcoin Safely: Complete Step Guide',
    desc: 'Learn how to buy your first Bitcoin safely. Master exchange selection, account security, identity verification, and moving coins to non-custodial storage.'
  },
  'bitcoin.how-to-send-bitcoin-safely.tsx': {
    title: 'How to Send Bitcoin Safely: Avoid Costly Transfer Errors',
    desc: 'Learn how Bitcoin transactions work, the mistakes that cause permanent loss, and follow our tested step-by-step checklist to transfer Bitcoin safely every time.'
  },
  'bitcoin.why-do-bond-yields-affect-bitcoin-price.tsx': {
    title: 'Why Do Falling Bond Yields Affect Bitcoin Price Action?',
    desc: 'Explore the macroeconomic relationship between Treasury yields and Bitcoin price action. Understand risk-free rates, opportunity cost, and global capital flows.'
  },
  'ethereum.can-you-send-bitcoin-to-an-ethereum-address.tsx': {
    title: 'Can You Send Bitcoin to an Ethereum Address? What Happens',
    desc: 'Wondering if you can send Bitcoin to an Ethereum address? Discover what happens on-chain, why chains are incompatible, and safe conversion alternatives.'
  },
  'ethereum.ethereum-complete-beginners-guide.tsx': {
    title: 'Ethereum Explained: Complete Beginner Guide to EVM and ETH',
    desc: 'The definitive beginner guide to Ethereum. Learn how the EVM works, understand gas fees, smart contracts, ERC-20 tokens, and the Proof-of-Stake consensus model.'
  },
  'ethereum.proof-of-stake-explained.tsx': {
    title: 'Proof of Stake Explained: How Ethereum Consensus Operates',
    desc: 'Discover how Ethereum Proof of Stake works. Explore validator duties, 32 ETH requirements, slashing penalties, and how PoS differs from Proof of Work.'
  },
  'ethereum.what-is-an-erc-20-token.tsx': {
    title: 'What Is an ERC-20 Token? Standards and Uses Explained',
    desc: 'A complete technical guide to the ERC-20 token standard on Ethereum. Learn how smart contract tokens function, approval risks, and essential wallet safety.'
  },
  'guides.coin-vs-token-difference.tsx': {
    title: 'Difference Between Coin and Token: Crypto Asset Guide',
    desc: 'Understand the fundamental differences between cryptocurrency coins and tokens. Learn blockchain layer independence, gas utility, and token standards.'
  },
  'guides.how-to-read-a-block-explorer.tsx': {
    title: 'How to Read a Block Explorer: Track Any Crypto Transfer',
    desc: 'A straightforward guide to using block explorers like Mempool.space and Etherscan to track your transactions, verify balances, and read blockchain data.'
  },
  'guides.not-your-keys-not-your-coins-meaning.tsx': {
    title: 'Not Your Keys, Not Your Coins: Crypto Meaning Explained',
    desc: 'Explore the meaning and history of Not Your Keys, Not Your Coins. Understand custodial exchange risks, proof of reserves, and self-custody essentials.'
  },
  'guides.what-is-a-wallet-address.tsx': {
    title: 'What Is a Wallet Address? Public Keys & Address Guide',
    desc: 'Learn what a crypto wallet address is, how public keys derive addresses, format variations across chains, and how to verify recipients before sending.'
  },
  'guides.what-is-a-crypto-wallet-address.tsx': {
    title: 'What Is a Crypto Wallet Address? Safe Usage Guide',
    desc: 'A plain-language guide to crypto wallet addresses: learn address formats across blockchains, test transaction best practices, and address poisoning defense.'
  },
  'guides.why-bitcoin-price-moves-more-than-stocks.tsx': {
    title: 'Why Does Bitcoin Price Move More Than Stocks? Volatility',
    desc: 'Understand the structural reasons behind Bitcoin price volatility: 24/7 trading, lack of circuit breakers, leveraged derivatives, and market liquidity.'
  },
  'news.bitcoin-rally-august-2026.tsx': {
    title: 'Bitcoin Rallies Toward $77K: What Is Driving the Surge?',
    desc: 'Bitcoin surged toward $77,000 in late August 2026. An in-depth market analysis on spot ETF demand, short liquidations, and shifting macroeconomic sentiment.'
  },
  'news.bitcoin-september-rally-macro-test.tsx': {
    title: 'Bitcoin Rally Faces Macro Test: CPI, Oil, and Fed Rates',
    desc: 'Brent crude near $96, the U.S. 10-year yield approaching 4.8%, and a 68% chance of a September Fed rate hike are pressuring Bitcoin toward $77K–$78K levels.'
  },
  'security.hardware-wallet-mistakes-to-avoid.tsx': {
    title: '5 Fatal Hardware Wallet Mistakes and How to Avoid Them',
    desc: 'Buying a hardware wallet is not enough. Discover the 5 fatal mistakes crypto users make with Ledger and Trezor devices and how to protect your assets.'
  },
  'security.how-to-identify-a-fake-crypto-website.tsx': {
    title: 'How to Identify a Fake Crypto Website: 7 Red Flags',
    desc: 'Learn how to spot a fake crypto website before entering keys or signing transactions. Check domain spoofing, SSL certificates, and search ad traps.'
  },
  'security.private-key-vs-seed-phrase.tsx': {
    title: 'Private Key vs Seed Phrase: What Is the Real Difference?',
    desc: 'Understand the technical and practical differences between a private key and a seed phrase. Learn derivation paths, BIP-39 standards, and secure backup.'
  },
  'security.what-happens-if-you-lose-your-hardware-wallet.tsx': {
    title: 'Lost Hardware Wallet Recovery: What You Need to Know',
    desc: 'Lost your Ledger or Trezor device? Learn why your funds remain safe on-chain, how to recover with your seed phrase, and critical security steps to take.'
  }
};

let count = 0;
for (const [file, opt] of Object.entries(OPTIMIZATIONS)) {
  const filePath = 'src/routes/' + file;
  if (!fs.existsSync(filePath)) continue;

  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  let newLines = lines.map(line => {
    if (line.trim().startsWith('const TITLE =') || line.trim().startsWith('const META_TITLE =')) {
      return `const TITLE = "${opt.title}";`;
    }
    if (line.trim().startsWith('const DESC =') || line.trim().startsWith('const META_DESC =')) {
      return `const DESC = "${opt.desc}";`;
    }
    return line;
  });

  fs.writeFileSync(filePath, newLines.join('\n'), 'utf8');
  count++;
}

console.log(`Successfully cleanly replaced entire TITLE and DESC lines in ${count} files.`);
