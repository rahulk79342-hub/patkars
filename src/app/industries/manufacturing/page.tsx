import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Manufacturing and Industrial",
  description:
    "Digital growth model for manufacturing and industrial companies with trust-led conversion and SEO visibility.",
};

export default function ManufacturingIndustryPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Industry"
          title="Manufacturing and industrial growth with structured digital execution."
          lead="We help industrial businesses convert technical capability into clear market trust and qualified inquiries."
          panelTitle="Industry Focus Areas"
          panelPoints={[
            "Product and capability clarity",
            "Distributor and procurement journeys",
            "High-intent SEO page clusters",
          ]}
          imageSrc="/images/industry.svg"
          imageAlt="Manufacturing industry visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Discuss Manufacturing Strategy
            </Link>
          }
        />
        <div className="grid-3">
          <article className="card">
            <h3>Capability Showcase</h3>
            <p>Simple presentation of machinery, certifications, and project proof.</p>
          </article>
          <article className="card">
            <h3>Lead Quality</h3>
            <p>Content paths that filter and qualify inbound industrial inquiries.</p>
          </article>
          <article className="card">
            <h3>Market Expansion</h3>
            <p>SEO structure for local, regional, and export visibility.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
