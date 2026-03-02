import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Website Strategy Guide",
  description:
    "A practical guide to enterprise website strategy with clear structure, trust elements, and conversion paths.",
};

export default function WebsiteStrategyInsightPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Insight"
          title="Website strategy guide for enterprise-ready digital presence."
          lead="A high-performing website is clear in messaging, fast in delivery, and disciplined in conversion architecture."
          panelTitle="Core Principles"
          panelPoints={[
            "Clarity of value proposition",
            "Trust through proof and structure",
            "Strong conversion path on every page",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Website strategy guide visual"
          actions={
            <Link href="/contact" className="btn btn-secondary">
              Request Strategy Workshop
            </Link>
          }
        />
        <article className="card">
          <h3>Quick Framework</h3>
          <ul className="points">
            <li>Define top intent pages and user journeys first.</li>
            <li>Place evidence blocks near key conversion actions.</li>
            <li>Apply SEO architecture before design expansion.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
