import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Professional Services",
  description:
    "Authority-first digital strategy for consulting, advisory, and professional service firms.",
};

export default function ProfessionalServicesIndustryPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Industry"
          title="Professional services visibility built on trust and authority."
          lead="We help consulting and advisory firms strengthen credibility and improve high-value inquiry conversion."
          panelTitle="Authority Model"
          panelPoints={[
            "Executive positioning and thought leadership",
            "Service clarity with proof blocks",
            "High-trust lead capture flow",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Professional services visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Discuss Authority Strategy
            </Link>
          }
        />
        <div className="grid-3">
          <article className="card">
            <h3>Credibility Design</h3>
            <p>Use credentials, case proof, and domain expertise to build trust fast.</p>
          </article>
          <article className="card">
            <h3>Service Framing</h3>
            <p>Clear articulation of scope, outcomes, and engagement model.</p>
          </article>
          <article className="card">
            <h3>Lead Qualification</h3>
            <p>Capture more relevant inquiries through message and form strategy.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
