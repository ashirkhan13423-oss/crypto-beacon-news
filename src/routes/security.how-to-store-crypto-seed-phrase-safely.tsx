import { createFileRoute, Link } from "@tanstack/react-router";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildArticleSchema, buildFAQSchema } from "@/lib/schema/builders";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Author } from "@/components/Author";
import seedVault from "@/assets/seed-phrase-vault.webp";
import seedMetalPaper from "@/assets/seed-metal-vs-paper.webp";
import seedPhishing from "@/assets/seed-phishing.webp";
import { Plus } from "lucide-react";
import { Disclaimer } from "@/components/Disclaimer";
import { KeyTakeaway } from "@/components/KeyTakeaway";
import { LastUpdated } from "@/components/LastUpdated";
import { TableOfContents } from "@/components/TableOfContents";
import { FAQ } from "@/components/FAQ";
import { RelatedArticles } from "@/components/RelatedArticles";

const URL = "https://www.cryptobeacon.site/security/how-to-store-crypto-seed-phrase-safely";
const TITLE = "How to Store a Crypto Seed Phrase Safely | CryptoBeacon";
const DESC =
  "Learn how to store your crypto seed phrase safely, avoid the mistakes that cause permanent loss, and choose the right backup method for you.";
const PUBLISHED = "2026-08-15";
let MODIFIED = PUBLISHED;
let keyTakeaway = "";
const faqs: { q: string; a: string }[] = [
  {
    q: "What is a seed phrase used for?",
    a: "It's used to generate and restore access to every private key in a wallet. If you lose your device but still have the seed phrase, you can recover full access on a new one.",
  },
  {
    q: "Is it safe to store a seed phrase in a password manager?",
    a: "This isn't recommended. Even security-focused apps are connected to the internet in some form, which introduces risk that fully offline storage avoids.",
  },
  {
    q: "What happens if I lose my seed phrase?",
    a: "If it's the only backup and the wallet device is also lost or damaged, the funds are typically unrecoverable. There is no central authority able to restore access.",
  },
  {
    q: "Is paper or metal better for seed phrase storage?",
    a: "Paper is accessible and low-cost but vulnerable to fire, water, and fading. Metal plates cost more but withstand environmental damage far better, making them a stronger choice for long-term or larger holdings.",
  },
  {
    q: "Can someone steal my crypto with just my seed phrase?",
    a: "Yes. Anyone who has the complete, correctly ordered phrase can regenerate your private keys and move your funds. It should be treated with the same seriousness as physical cash.",
  },
];




export const Route = createFileRoute("/security/how-to-store-crypto-seed-phrase-safely")({
  head: () => ({
    ...buildMetadata({ title: TITLE, description: DESC, url: URL, type: 'article', path: '/security/how-to-store-crypto-seed-phrase-safely', publishedTime: PUBLISHED, section: 'Security' }),
    
    
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildArticleSchema({ headline: "How to Store a Crypto Seed Phrase Safely | CryptoBeacon", description: "Learn how to store your crypto seed phrase safely, avoid the mistakes that cause permanent loss, and choose the right backup method for you.", imageUrl: `https://www.cryptobeacon.site${seedVault}`, datePublished: "2026-08-15", dateModified: "2026-08-15", url: "https://www.cryptobeacon.site/security/how-to-store-crypto-seed-phrase-safely", section: "Security", isNews: false })) },
      { type: "application/ld+json", children: JSON.stringify(buildFAQSchema(faqs)) },
      { type: "application/ld+json", children: JSON.stringify(buildBreadcrumbSchema([
        { name: "Home", item: "https://www.cryptobeacon.site/" },
        { name: "Security", item: "https://www.cryptobeacon.site/security" },
        { name: "How to Store a Crypto Seed Phrase Safely | CryptoBeacon", item: "https://www.cryptobeacon.site/security/how-to-store-crypto-seed-phrase-safely" }
      ])) }
    ],
  }),
  component: ArticlePage,
});

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-28 font-headline-md text-headline-md md:text-headline-lg text-primary mt-xxl mb-md"
    >
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-body-lg text-body-lg text-on-surface leading-relaxed mb-md">{children}</p>
  );
}

function ArticlePage() {
  return (
    <div className="bg-surface-bright text-on-surface min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-grow w-full max-w-4xl mx-auto px-gutter py-xl">
        <article>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-lg font-label-caps text-label-caps text-on-surface-variant"
        >
          <ol className="flex flex-wrap items-center gap-xs">
            <li>
              <Link to="/" className="hover:text-secondary">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link to="/security" className="hover:text-secondary">
                Security
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-primary">Seed Phrase Storage</li>
          </ol>
        </nav>

        <span className="inline-block px-sm py-xs rounded-full bg-[#0F9D58] text-white font-label-caps text-[11px] uppercase tracking-widest font-semibold">
          Security
        </span>

        <h1 className="mt-md font-headline-lg text-headline-lg md:text-display-lg md:font-display-lg text-primary leading-tight">
          How to Store Your Crypto Seed Phrase Safely
        </h1>

        <Author
          publishedDate={<time dateTime={PUBLISHED}>July 2, 2026</time>}
          
        />

        <figure className="mt-lg mb-lg rounded-xl overflow-hidden bg-[#0A0B0D]">
          <img
            src={seedVault}
            alt="Illustration of a secure vault representing safe crypto seed phrase storage"
            width={1536}
            height={896}
            className="w-full h-auto"
          loading="lazy" decoding="async" />
        </figure>

        <P>
          If you own cryptocurrency and hold it yourself rather than leaving it on an exchange, one
          piece of information matters more than anything else you'll ever write down: your{" "}
          <strong><Link to="/glossary#seed-phrase" className="text-secondary hover:underline decoration-secondary/50 underline-offset-4" title="Glossary: Seed Phrase">seed phrase</Link></strong>. It's a short sequence of words, but it's also the single
          point of failure for everything you own on-chain.
        </P>
        <P>
          This guide walks through what a seed phrase actually is, why it deserves more care than a
          typical password, the mistakes that cause people to lose access permanently, and a
          practical framework for storing yours — whether you're protecting fifty dollars or a life
          savings.
        </P>
        <P>
          <em>
            This article is educational. It does not recommend any specific product or brand, and it
            isn't financial advice.
          </em>
        </P>

        {/* Table of contents */}
        <aside className="my-xl p-lg rounded-lg border border-outline-variant bg-surface-container-low">
          <h2 className="font-headline-sm text-headline-sm text-primary mb-sm">
            Table of Contents
          </h2>
          <ol className="list-decimal list-inside space-y-xs font-body-md text-body-md text-on-surface">
            <li>
              <a href="#what" className="hover:underline decoration-secondary">
                What Is a Seed Phrase, Exactly?
              </a>
            </li>
            <li>
              <a href="#different" className="hover:underline decoration-secondary">
                Why Seed Phrase Security Is Different From Password Security
              </a>
            </li>
            <li>
              <a href="#mistakes" className="hover:underline decoration-secondary">
                Common Seed Phrase Storage Mistakes
              </a>
            </li>
            <li>
              <a href="#methods" className="hover:underline decoration-secondary">
                Storage Methods Compared
              </a>
            </li>
            <li>
              <a href="#plan" className="hover:underline decoration-secondary">
                Building a Storage Plan That Fits Your Holdings
              </a>
            </li>
            <li>
              <a href="#test" className="hover:underline decoration-secondary">
                Testing Your Backup Before You Need It
              </a>
            </li>
            <li>
              <a href="#compromised" className="hover:underline decoration-secondary">
                What to Do If You Suspect Your Seed Phrase Is Compromised
              </a>
            </li>
            <li>
              <a href="#takeaways" className="hover:underline decoration-secondary">
                Key Takeaways
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:underline decoration-secondary">
                Frequently Asked Questions
              </a>
            </li>
          </ol>
        </aside>

        <H2 id="what">1. What Is a Seed Phrase, Exactly?</H2>
        <P>
          When you create a self-custody <Link to="/glossary#wallet" className="text-secondary hover:underline decoration-secondary/50 underline-offset-4" title="Glossary: Wallet">wallet</Link>, it generates a sequence of 12 or 24 words, chosen
          from a standardized list of 2,048 words defined by a technical standard called{" "}
          <a
            href="https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2563EB] underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
          >
            BIP39
          </a>
          . This sequence is called a seed phrase, recovery phrase, or mnemonic phrase.
        </P>
        <P>
          That phrase is not just a password. It's the mathematical starting point your wallet uses
          to generate every <Link to="/glossary#private-key" className="text-secondary hover:underline decoration-secondary/50 underline-offset-4" title="Glossary: Private Key">private key</Link> it will ever produce — for every address, on every account,
          for as long as you use that wallet. Enter the same 12 or 24 words into any compatible
          wallet software, on any device, anywhere in the world, and it will regenerate the exact
          same keys and give whoever holds it full control of the funds.
        </P>
        <P>
          That's what makes it powerful for recovery, and dangerous if mishandled. There's no
          customer support line to call if it's lost, and no way to freeze funds if it's stolen. The
          phrase itself is the entire security model.
        </P>

        <H2 id="different">2. Why Seed Phrase Security Is Different From Password Security</H2>
        <P>
          Most people carry decades of instinct about password hygiene into crypto, and some of it
          works against them here.
        </P>
        <P>
          A forgotten email password can be reset. A seed phrase cannot — there is no "forgot
          phrase" flow, because there's no company on the other end holding a backup. And where a
          leaked password might expose one account, a leaked seed phrase exposes every asset that
          wallet has ever held or will ever hold, instantly and irreversibly.
        </P>
        <P>
          This is why security guidance for seed phrases tends to sound more absolute than typical
          digital security advice: never type it into a website, never store it as a photo or text
          file, never share it with anyone claiming to offer support. Those aren't exaggerations —
          they reflect that there's no recovery path if the rule is broken.
        </P>

        <H2 id="mistakes">3. Common Seed Phrase Storage Mistakes</H2>
        <P>Most losses trace back to a small number of repeated errors:</P>
        <ul className="list-disc pl-lg space-y-md font-body-lg text-body-lg text-on-surface leading-relaxed mb-md">
          <li>
            <strong>Storing it digitally.</strong> Screenshots, notes apps, cloud drives, and
            password managers are all internet-connected in some way, which means they're reachable
            by malware, account breaches, or accidental cloud sync. A seed phrase stored digitally
            is no longer offline, no matter how it's labeled.
          </li>
          <li>
            <strong>Keeping only one copy.</strong> A single paper backup is a single point of
            failure — one fire, flood, or misplaced drawer away from total loss.
          </li>
          <li>
            <strong>Never testing the backup.</strong> A transposed word or a smudged character is
            invisible until the moment you try to restore from it — usually the worst possible time
            to discover an error.
          </li>
          <li>
            <strong>Treating "written down" as "done."</strong> Writing the phrase is step one.
            Where it's stored, how many copies exist, and who could physically access it matter just
            as much.
          </li>
          <li>
            <strong>Sharing it under pressure.</strong> Scammers posing as wallet or exchange
            support routinely ask for seed phrases, often creating a false sense of urgency. No
            legitimate service will ever ask for it. The U.S. Federal Trade Commission's{" "}
            <a
              href="https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563EB] underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
            >
              consumer guidance on cryptocurrency scams
            </a>{" "}
            documents how these impersonation tactics work in practice.
          </li>
        </ul>

{/* Routine vs. Warning Sign Framework */}
<h2 id="routinevswarning" className="font-headline-sm text-headline-sm text-primary mb-md">Routine vs. Warning Sign Framework</h2>
<table className="w-full border-collapse text-left font-body-md text-body-md">
  <thead className="bg-[#0F9D58] text-white">
    <tr>
      <th className="p-md font-semibold">Routine Behavior</th>
      <th className="p-md font-semibold">Warning Sign</th>
    </tr>
  </thead>
  <tbody className="bg-white">
    <tr>
      <td className="p-md border border-outline-variant">Storing seed phrase digitally (notes app, screenshot)</td>
      <td className="p-md border border-outline-variant">Any request to share seed phrase online or in messages</td>
    </tr>
    <tr>
      <td className="p-md border border-outline-variant">Using a single backup copy</td>
      <td className="p-md border border-outline-variant">No redundant backup or fireproof storage</td>
    </tr>
  </tbody>
</table>


        <figure className="my-xl">
          <img
            src={seedPhishing}
            alt="Illustration of a phishing hook emerging from a smartphone, representing seed phrase social engineering attacks"
            width={1536}
            height={896}
            loading="lazy"
            className="w-full h-auto rounded-xl bg-[#0A0B0D]"
          />
          <figcaption className="mt-sm text-center font-body-md text-body-md text-on-surface-variant italic">
            Phishing is the leading cause of seed phrase compromise — no legitimate service will
            ever ask for your recovery words.
          </figcaption>
        </figure>

        <H2 id="methods">4. Storage Methods Compared</H2>
        <div className="overflow-x-auto -mx-gutter md:mx-0 mb-md">
          <table className="w-full min-w-[640px] border-collapse text-left font-body-md text-body-md">
            <thead>
              <tr
                className="bg-[#0F9D58] text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <th className="p-md font-semibold border border-[#0F9D58]">Method</th>
                <th className="p-md font-semibold border border-[#0F9D58]">Offline?</th>
                <th className="p-md font-semibold border border-[#0F9D58]">Durability</th>
                <th className="p-md font-semibold border border-[#0F9D58]">Best For</th>
              </tr>
            </thead>
            <tbody className="text-[#0A0B0D] bg-white">
              <tr>
                <td className="p-md border border-outline-variant">Paper</td>
                <td className="p-md border border-outline-variant">Yes</td>
                <td className="p-md border border-outline-variant">
                  Low — vulnerable to fire, water, fading
                </td>
                <td className="p-md border border-outline-variant">
                  Small test wallets, short-term use
                </td>
              </tr>
              <tr>
                <td className="p-md border border-outline-variant">Metal plate (steel/titanium)</td>
                <td className="p-md border border-outline-variant">Yes</td>
                <td className="p-md border border-outline-variant">
                  High — fire and water resistant
                </td>
                <td className="p-md border border-outline-variant">
                  Long-term savings, larger holdings
                </td>
              </tr>
              <tr>
                <td className="p-md border border-outline-variant">
                  Password manager / cloud note
                </td>
                <td className="p-md border border-outline-variant">No</td>
                <td className="p-md border border-outline-variant">N/A — internet-connected</td>
                <td className="p-md border border-outline-variant">
                  Not recommended at any amount
                </td>
              </tr>
              <tr>
                <td className="p-md border border-outline-variant">Memory only</td>
                <td className="p-md border border-outline-variant">Yes</td>
                <td className="p-md border border-outline-variant">
                  Unreliable — human memory fails
                </td>
                <td className="p-md border border-outline-variant">
                  Not recommended except as a supplementary factor (e.g., a passphrase)
                </td>
              </tr>
              <tr>
                <td className="p-md border border-outline-variant">
                  Split storage (e.g., Shamir's Secret Sharing)
                </td>
                <td className="p-md border border-outline-variant">Yes</td>
                <td className="p-md border border-outline-variant">
                  High, but operationally complex
                </td>
                <td className="p-md border border-outline-variant">
                  Larger holdings, multiple trusted parties
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="my-xl">
          <img
            src={seedMetalPaper}
            alt="Illustration comparing a stainless steel seed phrase backup plate with a folded paper backup"
            width={1536}
            height={896}
            loading="lazy"
            className="w-full h-auto rounded-xl"
          />
          <figcaption className="mt-sm text-center font-body-md text-body-md text-on-surface-variant italic">
            Metal backups outlast paper against fire, water, and time — the medium becomes the
            failure point when the stakes rise.
          </figcaption>
        </figure>

        <P>
          Paper is not inherently wrong — it's simply easy to do badly. If you use it, treat it as
          an interim solution while you set up something more durable, particularly once the amount
          at stake grows beyond what you'd casually risk losing. The{" "}
          <a
            href="https://www.cisa.gov/news-events/news/using-encryption-protect-sensitive-information"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2563EB] underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
          >
            CISA guidance on protecting sensitive information
          </a>{" "}
          reinforces the same principle: offline, redundant, and physically controlled storage beats
          convenience every time. If you are deciding specifically between paper, DIY-stamped metal,
          and commercial metal backup products, our{" "}
          <Link
            to="/security/how-to-store-crypto-seed-phrase-safely"
            className="text-[#2563EB] underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
          >
            steel vs. paper vs. metal deep-dive
          </Link>{" "}
          covers the durability and cost differences in detail.
        </P>

        <H2 id="plan">5. Building a Storage Plan That Fits Your Holdings</H2>
        <P>
          Rather than asking "what's the single best storage method," it's more useful to ask: what
          does my setup need to survive?
        </P>
        <P>A reasonable framework:</P>
        <ul className="list-disc pl-lg space-y-md font-body-lg text-body-lg text-on-surface leading-relaxed mb-md">
          <li>
            Write it down accurately, offline, away from cameras or onlookers, and double-check word
            order and spelling against the device before funding the wallet.
          </li>
          <li>
            <strong>Avoid a single point of failure.</strong> Keep at least two copies, in two
            physically separate locations, so no single event — theft, fire, flood — can wipe out
            your only backup.
          </li>
          <li>
            <strong>Match the storage medium to the stakes.</strong> Paper may be fine for a small
            amount you're experimenting with. For meaningful savings, a fire- and water-resistant
            medium like a stainless steel plate reduces the risk of the backup itself becoming the
            failure point.
          </li>
          <li>
            <strong>Control who can physically access it.</strong> A fireproof safe defeats its
            purpose if it sits somewhere accessible to anyone who visits your home.
          </li>
          <li>
            <strong>Never digitize it "just to be safe."</strong> The instinct to photograph or type
            out a backup as insurance is exactly what creates most real-world losses.
          </li>
        </ul>
        <P>
          There's no universal answer for everyone — someone holding a small amount for occasional
          use has different needs than someone holding long-term savings. The goal is a setup that
          survives ordinary real-world accidents and human error, not just a theoretical attacker.
          For a deeper look at the trade-offs, see our guide to{" "}
          <Link
            to="/bitcoin"
            className="text-[#2563EB] underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
          >
            Bitcoin self-custody
          </Link>{" "}
          and how it compares to leaving funds on exchanges.
        </P>

        <H2 id="test">6. Testing Your Backup Before You Need It</H2>
        <P>
          This step is the one most beginners skip, and it's the one that catches errors while
          they're still fixable.
        </P>
        <P>Before transferring meaningful funds into a wallet:</P>
        <ol className="list-decimal pl-lg space-y-sm font-body-lg text-body-lg text-on-surface leading-relaxed mb-md">
          <li>Send a small, low-value test amount to the wallet.</li>
          <li>Wipe or factory-reset the device (or remove the wallet from your software).</li>
          <li>Restore the wallet using only your written backup.</li>
          <li>Confirm the same address and balance reappear.</li>
          <li>
            Send the test funds onward to confirm you can actually spend from the restored wallet,
            not just view it.
          </li>
        </ol>
        <P>
          If anything goes wrong during this process, it happens with a small test amount instead of
          your full holdings.
        </P>

        <H2 id="compromised">7. What to Do If You Suspect Your Seed Phrase Is Compromised</H2>
        <P>
          If you believe your seed phrase has been exposed — through phishing, malware, a lost
          device, or a backup you no longer trust — treat it as urgent:
        </P>
        <ul className="list-disc pl-lg space-y-md font-body-lg text-body-lg text-on-surface leading-relaxed mb-md">
          <li>
            Move funds to a new wallet with a freshly generated seed phrase as soon as possible.
            There is no way to "revoke" a compromised phrase; the only fix is to move funds out of
            its reach.
          </li>
          <li>Do this from a device you're confident is not compromised.</li>
          <li>
            Once funds are moved, the old seed phrase is permanently retired — don't reuse it for
            anything.
          </li>
        </ul>
        <P>
          Speed matters more than perfection here. A partially rushed move to safety is better than
          a delayed, perfect one.
        </P>

        <H2 id="takeaways">8. Key Takeaways</H2>
        <div className="border-l-4 border-[#0F9D58] bg-[#0F9D58]/5 p-lg rounded-r-lg mb-md">
          <ul className="list-disc pl-lg space-y-sm font-body-md text-body-md text-on-surface">
            <li>
              A seed phrase generates every private key your wallet will ever use — treat it as more
              sensitive than any password you own.
            </li>
            <li>
              The most common losses come from digital storage, single points of failure, and
              untested backups — not sophisticated hacking.
            </li>
            <li>
              Match your storage method to what's at stake: paper can work for small amounts, but
              durable, offline media matters more as holdings grow.
            </li>
            <li>
              Always test recovery with a small amount before trusting a backup with significant
              funds.
            </li>
            <li>
              No legitimate service will ever ask for your seed phrase — treat any request for it as
              a scam.
            </li>
          </ul>
        </div>

        <H2 id="faq">9. Frequently Asked Questions</H2>
        <div className="divide-y divide-outline-variant border-y border-outline-variant">
          <FAQ faqs={faqs} />
        </div>

        <H2 id="conclusion">Conclusion</H2>
        <P>
          Seed phrase security isn't about finding one perfect product — it's about eliminating the
          single points of failure that cause almost all real-world losses: digital exposure, single
          copies, untested backups, and social engineering. A setup that's boring, duplicated, and
          verified will outperform an expensive one that's rushed or untested. Take the time to
          write it down carefully, store it offline in more than one place, and confirm it works
          before you trust it with real funds.
        </P>

        <H2 id="sources">Sources</H2>
        <ul className="list-disc pl-lg space-y-sm font-body-md text-body-md text-on-surface leading-relaxed mb-md">
          <li>
            <Link
              to="/bitcoin/bitcoin-wallets-complete-guide"
              className="text-[#2563EB] underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
            >
              What Is a Bitcoin Wallet? Types, Custody, and How It Works
            </Link>
          </li>
          <li>
            <a
              href="https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563EB] underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
            >
              Bitcoin BIP-39 — Mnemonic Code (how seed phrases are generated)
            </a>
          </li>
          <li>
            <a
              href="https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563EB] underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
            >
              FTC — What to Know About Cryptocurrency and Scams
            </a>
          </li>
          <li>
            <a
              href="https://www.cisa.gov/news-events/news/using-encryption-protect-sensitive-information"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563EB] underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
            >
              CISA — Using Encryption to Protect Sensitive Information
            </a>
          </li>
        </ul>

        <div className="mt-xxl p-lg rounded-lg bg-surface-container-low border border-outline-variant">
          <h3 className="font-label-caps text-label-caps text-secondary font-semibold mb-sm">
            Financial Disclaimer
          </h3>
          <Disclaimer />
        </div>

        <RelatedArticles currentUrl={URL} />
              </article>
</main>
      <SiteFooter />
    </div>
  );
}
