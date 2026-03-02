import type { Metadata } from "next";
import Link from "next/link";
import { EstimateCalculator } from "@/components/estimate-calculator";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Quick Quote",
  description: "Use a quick estimator to plan website, social media, and digital marketing project budget.",
};

export default function QuotePage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Quick Quote"
          title="Estimate your project in one minute."
          lead="Select services, framework, and duration to get a rough investment range."
          panelTitle="How to Use"
          panelPoints={[
            "Choose required service pillars",
            "Select preferred framework",
            "Adjust duration for estimate range",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Proposal estimator visual"
        />
        <EstimateCalculator />
        <div className="cta-row">
          <Link href="/contact" className="btn btn-primary">
            Request Exact Proposal
          </Link>
        </div>
      </div>
    </section>
  );
}
