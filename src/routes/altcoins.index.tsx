import { buildMetadata } from "@/lib/metadata";

import { buildBreadcrumbSchema } from "@/lib/schema/builders";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleGrid } from "@/components/ArticleGrid";
import { z } from "zod";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const URL = "https://www.cryptobeacon.site/altcoins";
const TITLE = "Altcoins & Stablecoins | CryptoBeacon";
const DESC =
  "Educational guides on stablecoins, altcoin risk mechanics, blockchain forks, and how to evaluate cryptocurrency projects beyond Bitcoin and Ethereum.";

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Altcoins & Stablecoins",
  url: URL,
  description: DESC,
  hasPart: [
    { "@type": "WebPage", name: "What Is an Altcoin?", url: "https://www.cryptobeacon.site/altcoins/what-is-an-altcoin" },
    { "@type": "WebPage", name: "What is a Stablecoin?", url: "https://www.cryptobeacon.site/guides/what-is-a-stablecoin" },
    { "@type": "WebPage", name: "Stablecoin Regulation Explained", url: "https://www.cryptobeacon.site/guides/stablecoin-regulation-explained" },
    { "@type": "WebPage", name: "What Is a Blockchain Fork?", url: "https://www.cryptobeacon.site/guides/what-is-a-blockchain-fork" },
    { "@type": "WebPage", name: "What Is a Short Squeeze in Crypto?", url: "https://www.cryptobeacon.site/guides/what-is-a-short-squeeze-crypto-explained" },
    { "@type": "WebPage", name: "How to Spot a Rug Pull", url: "https://www.cryptobeacon.site/security/how-to-spot-a-rug-pull" },
    {
      "@type": "WebPage",
      name: "What is an AI Crypto Token?",
      url: "https://www.cryptobeacon.site/altcoins/what-is-an-ai-crypto-token",
    },
    {
      "@type": "WebPage",
      name: "Why Do Meme Coins Have Value?",
      url: "https://www.cryptobeacon.site/altcoins/why-do-meme-coins-have-value",
    },
  ],
};

const searchSchema = z.object({ page: z.number().catch(1).optional().default(1) });

export const Route = createFileRoute("/altcoins/")({ validateSearch: searchSchema,
  head: () => ({
    ...buildMetadata({ title: TITLE, description: DESC, url: URL, type: 'article', path: '/altcoins', publishedTime: undefined, section: 'Altcoins' }),
    
    
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildBreadcrumbSchema([
        { name: "Home", item: "https://www.cryptobeacon.site/" },
        { name: "Altcoins", item: "https://www.cryptobeacon.site/altcoins" }
      ])) }
    ]
  }),
  component: AltcoinsHub,
});

function Card({ to, tag, title, desc }: { to: string; tag: string; title: string; desc: string }) {
  return (
    <Link
      to={to}
      className="flex flex-col p-lg rounded-xl border border-outline-variant bg-surface-container-low hover:border-secondary transition-all h-full"
    >
      <span className="font-label-caps text-label-caps text-secondary font-semibold mb-xs">{tag}</span>
      <h2 className="font-headline-sm text-headline-sm text-primary mb-sm">{title}</h2>
      <p className="font-body-md text-body-md text-on-surface-variant flex-grow">{desc}</p>
      <span className="mt-md text-secondary font-medium text-body-md">Read →</span>
    </Link>
  );
}

function AltcoinsHub() {
  const { page } = Route.useSearch();
  return (
    <div className="bg-surface-bright text-on-surface min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-grow w-full max-w-6xl mx-auto px-gutter py-xl">
        <Breadcrumbs items={[{ label: "Altcoins" }]} />

        <div className="mb-xxl max-w-3xl space-y-md">
          <h1 className="font-display-lg text-display-lg text-primary mb-md">
            Altcoins &amp; Stablecoins
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            &quot;Altcoin&quot; covers every cryptocurrency other than Bitcoin. Start with our foundational guide on <Link to="/altcoins/what-is-an-altcoin" className="text-secondary font-medium hover:underline">what is an altcoin</Link> to understand the broader market hierarchy, token classifications, and distinct risk profiles. CryptoBeacon&apos;s coverage in this section focuses on the mechanics that apply broadly across the altcoin market: how stablecoins work and how they&apos;re regulated, what happens when a blockchain forks into two competing chains, how short squeezes and leverage affect smaller-cap tokens, and the specific risks — including rug pulls — that are more common in altcoin markets than in Bitcoin or Ethereum.
          </p>
          {/* INTRO COPY SLOT */}
          <div className="mt-lg prose prose-lg dark:prose-invert text-on-surface">
            {/* TODO: Add genuine intro section text here */}
          </div>
        </div>

        <section className="mb-xxl">
          <h2 className="font-headline-md text-headline-md text-primary mb-lg border-b border-outline-variant pb-xs">
            Getting Started
          </h2>
          <ArticleGrid category="Altcoins" currentPage={page} />
          </section>
      </main>
      <SiteFooter />
    </div>
  );
}
