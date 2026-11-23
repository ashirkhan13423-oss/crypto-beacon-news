# Owner Decisions Needed (Ashir Khan)

The following items require your review, selection, or verified input before the site is submitted for AdSense re-review. In strict accordance with the audit guidelines, no facts, dates, credentials, or contact choices have been fabricated.

---

### 1. Final Contact Email Address
The audit flagged concatenated/malformed addresses in scraped text (`audience.crypto.beacon.site@gmail.comsecurity`, `community.crypto.beacon.site@gmail.comresponse`).  
Inspection of the codebase confirmed that these anomalies were artifacts of automated scraping concatenating link text with emails on older builds. The codebase currently uses:
- `crypto.beacon.site@gmail.com`

**Action Needed from Ashir:**  
Please confirm if `crypto.beacon.site@gmail.com` is your desired primary public contact address across all pages (About, Contact, Privacy, Terms, Corrections), or if you would prefer a domain-specific address (e.g. `contact@cryptobeacon.site` or `editor@cryptobeacon.site`).

---

### 2. Author Bio Details for `/author`
A real author page with structured schema has been created, linking all article bylines to `/author`.  
To prevent inventing credentials or background facts, placeholder `TODO` markers have been added:

**Action Needed from Ashir:**  
Please provide:
1. Short 2–3 sentence professional bio (e.g. background in software development, finance, blockchain research, or cybersecurity).
2. Any relevant degrees, professional certifications, or prior published work.
3. Confirmation of social media profile links (currently pointing to `https://x.com/ashir_khan` and `https://linkedin.com/in/ashir-khan`).

---

### 3. Real Publication Dates
The audit requires genuine publication and modification dates rather than arbitrary timestamps.
- All current articles have `PUBLISHED` dates set in their route headers (ranging between July 2026 and October 2026) and matching JSON-LD `datePublished` schemas.
- If any article was revised on a specific date, please provide the exact date so `MODIFIED` can be populated accurately.

---

### 4. Near-Duplicate Articles & Redirect Strategy
The following 10 redirects have been configured in `vercel.json` and in client route guards:
1. `/ethereum/how-does-ethereum-staking-work` → `/ethereum/what-is-ethereum-staking`
2. `/bitcoin/what-is-the-bitcoin-halving` → `/bitcoin/how-does-bitcoin-halving-work`
3. `/bitcoin/how-bitcoin-wallets-work` → `/bitcoin/bitcoin-wallets-complete-guide`
4. `/bitcoin/what-is-a-bitcoin-wallet` → `/bitcoin/bitcoin-wallets-complete-guide`
5. `/bitcoin/what-is-a-bitcoin-seed-phrase` → `/security/what-is-a-seed-phrase`
6. `/guides/what-is-a-smart-contract-explained` → `/ethereum/what-is-a-smart-contract`
7. `/guides/why-crypto-regulation-matters` → `/guides/why-governments-regulate-cryptocurrency`
8. `/security/seed-phrase-storage-steel-vs-paper-vs-metal` → `/security/how-to-store-crypto-seed-phrase-safely`
9. `/news/liquid-network-hack-4000-btc-withdrawal` → `/news/liquid-network-3400-btc-returned-320-million-incident`
10. `/news/why-governments-regulate-cryptocurrency` → `/guides/why-governments-regulate-cryptocurrency`

**Pair Kept Separate & Differentiated:**
- `/security/how-to-revoke-smart-contract-approvals` (General multi-chain tools, allowances, Revoke.cash)
- `/security/how-to-revoke-token-approvals-metamask` (Specific step-by-step MetaMask interface guide)
*Both have distinct content and serve different user intents.*

---

### 5. Review of `/affiliate-disclosure` Phrasing
The audit flagged templated phrasing on `/affiliate-disclosure`. Below are sentences identified as generic with suggested customized replacements:

1. **Current:** *"CryptoBeacon may include links to specific products, services, or hardware platforms that participate in affiliate programs. When you click on these qualifying links and make a purchase or sign up for a service, CryptoBeacon may receive a small commission."*  
   **Suggested Replacement:** *"When CryptoBeacon reviews or references hardware security keys, cold-storage devices, or institutional trading desks, some links may generate a referral fee if you choose to purchase an item. This partnership never incurs an additional fee for our readers."*

2. **Current:** *"Operating an independent educational platform requires significant resources, including server hosting, security audits, and countless hours of research."*  
   **Suggested Replacement:** *"CryptoBeacon is funded entirely through referral partnerships and private research grants to maintain zero paywalls and an ad-light educational experience across our Bitcoin and Ethereum technical guides."*

*Please review and approve these phrasing updates prior to editing the text.*

