import { createFileRoute, Link } from "@tanstack/react-router";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildArticleSchema, buildFAQSchema } from "@/lib/schema/builders";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Author } from "@/components/Author";
import hero from "@/assets/ethereum-layer-2-scaling.webp";
import { ChevronRight, Cpu, Layers, Shield, Zap } from "lucide-react";
import { KeyTakeaway } from "@/components/KeyTakeaway";
import { LastUpdated } from "@/components/LastUpdated";
import { TableOfContents } from "@/components/TableOfContents";
import { FAQ } from "@/components/FAQ";
import { RelatedArticles } from "@/components/RelatedArticles";

const URL = "https://www.cryptobeacon.site/ethereum/ethereum-layer-2-scaling-rollups-explained";
const TITLE = "Ethereum Layer 2 Scaling & Rollups Explained | CryptoBeacon";
const DESC =
  "Understand how Optimistic Rollups and Zero-Knowledge (ZK) Rollups scale Ethereum, reduce transaction fees, and preserve Layer 1 security.";
const PUBLISHED = "2026-08-15";
let MODIFIED = "2026-11-18";
let keyTakeaway = "Layer 2 rollups process transactions off-chain and post cryptographic or fraud-proof commitments to Ethereum Layer 1, delivering 10x to 100x lower fees while preserving mainnet security.";

const faqs: { q: string; a: string }[] = [
  {
    q: "What is the primary difference between Optimistic and ZK-Rollups?",
    a: "Optimistic Rollups assume off-chain transactions are valid by default and rely on a fraud-proof dispute window (typically 7 days) before finalizing withdrawals. Zero-Knowledge (ZK) Rollups use cryptographic validity proofs (such as SNARKs or STARKs) to mathematically prove transaction correctness instantly on Layer 1.",
  },
  {
    q: "Do Layer 2 networks compromise Ethereum's underlying security?",
    a: "Fully decentralized rollups inherit Ethereum's security because all state data or validity commitments are anchored directly to Ethereum mainnet. If an L2 sequencer fails, users retain escape hatches to force withdrawals via Layer 1 contracts.",
  },
  {
    q: "Why are L2 gas fees significantly cheaper than Ethereum mainnet?",
    a: "Rollups execute computational workloads off-chain and compress hundreds or thousands of transactions into a single batch, spreading the gas cost of Layer 1 data availability across all users in the batch.",
  },
  {
    q: "How do users move assets between Ethereum Layer 1 and Layer 2?",
    a: "Users bridge assets by depositing funds into a verified bridge smart contract on Layer 1, which credits a corresponding representation on Layer 2. Withdrawing back to L1 requires completing the rollup challenge or proof verification cycle.",
  },
];

export const Route = createFileRoute("/ethereum/ethereum-layer-2-scaling-rollups-explained")({
  head: () => ({
    ...buildMetadata({
      title: TITLE,
      description: DESC,
      url: URL,
      type: "article",
      path: "/ethereum/ethereum-layer-2-scaling-rollups-explained",
      publishedTime: PUBLISHED,
      modifiedTime: MODIFIED,
      section: "Ethereum",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildArticleSchema({
            headline: TITLE,
            description: DESC,
            imageUrl: `https://www.cryptobeacon.site${hero}`,
            datePublished: PUBLISHED,
            dateModified: MODIFIED,
            url: URL,
            section: "Ethereum",
            isNews: false,
          })
        ),
      },
      { type: "application/ld+json", children: JSON.stringify(buildFAQSchema(faqs)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbSchema([
            { name: "Home", item: "https://www.cryptobeacon.site/" },
            { name: "Ethereum", item: "https://www.cryptobeacon.site/ethereum" },
            { name: TITLE, item: URL },
          ])
        ),
      },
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

function ArticlePage() {
  return (
    <div className="bg-surface-bright text-on-surface min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-grow w-full max-w-4xl mx-auto px-gutter py-xl">
        <nav aria-label="Breadcrumb" className="mb-md">
          <ol className="flex items-center gap-xs font-body-sm text-body-sm text-on-surface-variant">
            <li>
              <Link to="/" className="hover:text-primary hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="w-3 h-3" />
            </li>
            <li>
              <Link to="/ethereum" className="hover:text-primary hover:underline">
                Ethereum
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="w-3 h-3" />
            </li>
            <li className="text-primary font-medium truncate">
              Ethereum Layer 2 Scaling & Rollups
            </li>
          </ol>
        </nav>

        <span className="inline-block px-sm py-xs rounded-full bg-[#627EEA] text-white font-label-caps text-[11px] uppercase tracking-widest font-semibold">
          Ethereum
        </span>

        <h1 className="mt-md font-headline-lg text-headline-lg md:text-display-lg md:font-display-lg text-primary leading-tight">
          Ethereum Layer 2 Scaling & Rollups Explained
        </h1>

        <Author
          publishedDate={<time dateTime={PUBLISHED}>August 15, 2026</time>}
        />
        <LastUpdated date={MODIFIED} />
        <KeyTakeaway text={keyTakeaway} />
        <TableOfContents />

        <figure className="mt-lg mb-lg rounded-xl overflow-hidden bg-[#0A0B0D]">
          <img
            fetchPriority="high"
            src={hero}
            alt="Multi-layered geometric representation of Ethereum Layer 2 rollup scaling"
            width={1600}
            height={900}
            className="w-full h-auto"
          />
        </figure>

        <article className="prose max-w-none font-body-lg text-body-lg text-on-surface-variant space-y-xl">
          <p className="leading-relaxed">
            The Ethereum base layer (Layer 1) was designed from inception to prioritize security and decentralized consensus above throughput. Because every validator on the network must verify and execute each transaction, block space is finite. When network activity spikes, competing bids for inclusion drive gas fees up sharply, making everyday micro-transactions and small token transfers uneconomical.
          </p>

          <p className="leading-relaxed">
            To scale throughput to tens of thousands of transactions per second without abandoning decentralization, the Ethereum ecosystem adopted a rollup-centric roadmap. Layer 2 (L2) systems shift heavy computational work and contract execution off-chain while continuing to post transaction data or validity attestations to Layer 1 for settlement and permanent storage.
          </p>

          <H2 id="how-rollups-work">How Rollups Work: Off-Chain Execution with On-Chain Settlement</H2>
          <p className="leading-relaxed">
            A rollup is an independent execution framework that sits above Ethereum. Users submit transactions to an operator or sequencer within the rollup environment. The sequencer executes these actions, updates the local account state, and batches multiple transactions into compressed bundles.
          </p>
          <p className="leading-relaxed">
            Crucially, instead of requiring Ethereum nodes to re-execute every transaction step-by-step, the rollup posts the bundled data to a smart contract on Ethereum mainnet. Because Ethereum only verifies the cryptographic proof or stores the compressed state diff—rather than executing individual application instructions—the gas footprint per transfer is reduced by orders of magnitude.
          </p>

          <H2 id="optimistic-vs-zk">Optimistic Rollups vs. Zero-Knowledge (ZK) Rollups</H2>
          <p className="leading-relaxed">
            Two distinct cryptographic architectures dominate modern Ethereum Layer 2 scaling: Optimistic Rollups and Zero-Knowledge Rollups. While both inherit Layer 1 security, they resolve transaction validity through opposite philosophical paradigms.
          </p>

          <div className="space-y-md my-lg">
            <div className="p-lg rounded-xl border border-outline-variant bg-surface-container-low">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">
                1. Optimistic Rollups
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Optimistic rollups assume that all proposed state updates are valid by default without computing proof up front. They maintain an open challenge window (commonly seven days). During this dispute period, independent network watchers can submit a &quot;fraud proof&quot; showing that an invalid transaction was processed. If a fraud proof is verified on Layer 1, the fraudulent batch is slashed and the state is reverted. This design simplifies smart contract compatibility but introduces a delay when bridging native funds back to Ethereum mainnet.
              </p>
            </div>

            <div className="p-lg rounded-xl border border-outline-variant bg-surface-container-low">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">
                2. Zero-Knowledge (ZK) Rollups
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Zero-Knowledge rollups generate succinct mathematical validity proofs (such as SNARKs or STARKs) alongside each transaction batch. These cryptographic proofs demonstrate mathematically that all state transitions strictly adhered to protocol rules. When the proof is submitted to the Layer 1 verifier contract, verification happens within milliseconds. Once verified on Layer 1, transactions achieve finality immediately, eliminating extended withdrawal dispute windows.
              </p>
            </div>
          </div>

          <H2 id="architectural-trade-offs">Key Architectural Trade-offs</H2>
          <p className="leading-relaxed">
            Choosing between rollup architectures involves balancing computational overhead, withdrawal latency, and developer tooling familiarity:
          </p>
          <ul className="list-disc pl-lg space-y-sm font-body-md text-body-md text-on-surface-variant leading-relaxed">
            <li>
              <strong>Withdrawal Latency:</strong> Optimistic networks require waiting through the dispute period for native bridge exits, whereas ZK-rollups settle withdrawals as soon as a validity proof is included on mainnet.
            </li>
            <li>
              <strong>Proof Generation Costs:</strong> Generating zero-knowledge validity proofs demands high-performance computational hardware, whereas optimistic execution requires minimal off-chain compute during normal operation.
            </li>
            <li>
              <strong>EVM Equivalence:</strong> Optimistic rollups achieved early EVM equivalence, allowing developers to port existing Solidity codebases without modification. Modern zkEVM implementations now provide comparable compatibility.
            </li>
          </ul>

          <H2 id="user-interaction">How End Users Interact with Layer 2 Networks</H2>
          <p className="leading-relaxed">
            From an end-user perspective, using a Layer 2 network is nearly identical to using Ethereum mainnet, with significantly reduced latency and transaction fees. Users add the respective L2 RPC endpoint to their self-custody wallet, bridge assets from Layer 1 or centralized exchanges, and interact with decentralized applications seamlessly.
          </p>
          <p className="leading-relaxed">
            When initiating transfers or swaps on an L2, gas is typically paid in ETH, though some rollups support custom gas tokens. Because rollups periodically commit data back to mainnet, users benefit from the institutional-grade settlement guarantees of Ethereum while transacting at a fraction of the cost. For more foundational background on how decentralized networks structure transactions, see our guide on <Link to="/ethereum/what-is-ethereum" className="text-secondary hover:underline">what is Ethereum</Link> and exploring <Link to="/ethereum/what-are-gas-fees-how-to-save" className="text-secondary hover:underline">what are gas fees and how to save</Link>.
          </p>

          <p className="font-body-sm text-body-sm text-on-surface-variant italic border-l-2 border-outline-variant pl-md my-lg">
            This article is educational. It isn't financial advice.
          </p>

          <FAQ items={faqs} />
          <RelatedArticles currentUrl={URL} />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
