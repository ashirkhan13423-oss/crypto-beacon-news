const fs = require('fs');

// Fix guides.what-is-a-wallet-address.tsx
let f1 = fs.readFileSync('src/routes/guides.what-is-a-wallet-address.tsx', 'utf8');
f1 = f1.replace(/const TITLE = [^\n]+/, 'const TITLE = "What Is a Wallet Address? Public Keys & Address Guide";');
f1 = f1.replace(/const DESC = [^\n]+/, 'const DESC = "Learn what a crypto wallet address is, how public keys derive addresses, format variations across chains, and how to verify recipients before sending.";');
fs.writeFileSync('src/routes/guides.what-is-a-wallet-address.tsx', f1, 'utf8');

// Fix security.what-happens-if-you-lose-your-hardware-wallet.tsx
let f2 = fs.readFileSync('src/routes/security.what-happens-if-you-lose-your-hardware-wallet.tsx', 'utf8');
f2 = f2.replace(/const TITLE = [^\n]+/, 'const TITLE = "Lost Hardware Wallet Recovery: What You Need to Know";');
f2 = f2.replace(/const DESC = [^\n]+/, 'const DESC = "Lost your Ledger or Trezor device? Learn why your funds remain safe on-chain, how to recover with your seed phrase, and critical security steps to take.";');
fs.writeFileSync('src/routes/security.what-happens-if-you-lose-your-hardware-wallet.tsx', f2, 'utf8');

console.log('Fixed both files cleanly.');
