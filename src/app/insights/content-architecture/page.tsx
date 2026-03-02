import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Content Architecture Framework",
  description:
    "A practical framework to structure website content for clarity, search visibility, and conversion performance.",
};

export default function ContentArchitectureInsightPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Insight"
          title="Content architecture framework for enterprise websites."
          lead="Structured content systems improve discoverability, trust, and conversion consistency."
          panelTitle="Framework Pillars"
          panelPoints={[
            "Intent-based page mapping",
            "Message hierarchy by decision stage",
            "Reusable content components",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Content architecture framework visual"
          actions={
            <Link href="/contact" className="btn btn-secondary">
              Request Content Audit
            </Link>
          }
        />
      </div>
    </section>
  );
}
