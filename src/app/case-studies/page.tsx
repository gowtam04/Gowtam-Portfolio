import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseStudiesGrid } from "@/components/CaseStudiesGrid";
import { caseStudies } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "AI Agent & System Case Studies | Gowtam Ramanujam",
  description:
    "A portfolio of AI systems and autonomous agents: reasoning agents, production LLM platforms, and enterprise AI tools, from requirements through deployment.",
  path: "/case-studies",
});

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: caseStudies.map((cs, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: cs.title,
    url: `https://gowtam.ai/case-studies/${cs.slug}`,
  })),
};

export default function CaseStudiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Header />
      <main className="px-6 pb-24 pt-28">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            as="h1"
            label="My work"
            title="Case studies with the architecture left in."
            lede="Pagemate, the AI chat assistant I built solo for websites, then the rest of the systems: multi-agent platforms, production LLM tools, and earlier product work."
          />
          <CaseStudiesGrid />
        </div>
      </main>
      <Footer />
    </>
  );
}
