import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Digital ROI Framework",
  description:
    "A practical ROI framework to connect website, social, and campaign investment to business outcomes.",
};

export default function DigitalRoiInsightPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Insight"
          title="Digital ROI framework for better investment decisions."
          lead="Track every channel using a unified KPI model to improve return and reduce waste."
          panelTitle="ROI Components"
          panelPoints={[
            "Channel-level cost and output tracking",
            "Lead quality and conversion analysis",
            "Quarterly optimization and reallocation",
          ]}
          imageSrc="/images/security.svg"
          imageAlt="Digital ROI framework visual"
          actions={
            <Link href="/quote" className="btn btn-secondary">
              Estimate Engagement
            </Link>
          }
        />
        <article className="card">
          <h3>Measurement Model</h3>
          <ul className="points">
            <li>Define baseline metrics before campaign start.</li>
            <li>Separate awareness KPIs from pipeline KPIs.</li>
            <li>Use monthly decision loops to improve ROI.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
