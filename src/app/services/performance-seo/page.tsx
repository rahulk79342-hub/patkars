import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Performance SEO",
  description:
    "Technical SEO and content performance framework for sustained search visibility and qualified leads.",
};

export default function PerformanceSeoPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Capability"
          title="Performance SEO that aligns search intent with business goals."
          lead="We combine technical SEO, keyword architecture, and conversion mapping for measurable growth."
          panelTitle="SEO Framework"
          panelPoints={[
            "Keyword cluster and intent mapping",
            "On-page technical quality and metadata",
            "Tracking, ranking, and conversion monitoring",
          ]}
          imageSrc="/images/insights.svg"
          imageAlt="Performance SEO visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Start SEO Program
            </Link>
          }
        />

        <div className="grid-3">
          <article className="card">
            <h3>Technical SEO</h3>
            <p>Indexing, schema, internal links, page speed, and crawl readiness.</p>
          </article>
          <article className="card">
            <h3>Content SEO</h3>
            <p>Service-led content clusters that match buyer search behavior.</p>
          </article>
          <article className="card">
            <h3>Growth Reporting</h3>
            <p>Rank, traffic, and lead-quality dashboards with monthly actions.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
