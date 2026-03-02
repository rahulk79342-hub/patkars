import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry-focused digital consulting for manufacturing, technology, professional services, education, healthcare, and retail.",
};

const industryData = [
  {
    name: "Manufacturing and Industrial",
    focus: "Distributor and buyer journeys, product pages, trust-led conversion paths.",
  },
  {
    name: "Technology and SaaS",
    focus: "Demo acquisition, product value storytelling, and nurture automation support.",
  },
  {
    name: "Professional Services",
    focus: "Authority positioning, thought leadership content, and lead qualification.",
  },
  {
    name: "Education and Training",
    focus: "Program visibility, admission pipeline, and engagement campaigns.",
  },
  {
    name: "Healthcare and Wellness",
    focus: "Service clarity, patient trust signals, and compliant communication.",
  },
  {
    name: "Retail and E-commerce",
    focus: "Product discoverability, campaign velocity, and retention touchpoints.",
  },
];

export default function IndustriesPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Industries"
          title="Sector-specific digital execution."
          lead="We adapt content, design, and campaign strategy to your industry buying behavior."
          panelTitle="Industry Delivery Model"
          panelPoints={[
            "Buyer journey and content intent mapping",
            "Category-specific conversion journeys",
            "Performance reporting aligned to business KPI",
          ]}
          imageSrc="/images/industry.svg"
          imageAlt="Industry strategy visual"
        />
        <div className="grid-3">
          {industryData.map((item) => (
            <article className="card" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.focus}</p>
            </article>
          ))}
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>Manufacturing and Industrial</h3>
            <p>Trust-driven digital model for technical and procurement-led buyers.</p>
            <div className="cta-row">
              <Link href="/industries/manufacturing" className="btn btn-secondary">
                View Subpage
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Technology and SaaS</h3>
            <p>Demo-focused structure for product adoption and pipeline quality.</p>
            <div className="cta-row">
              <Link href="/industries/technology" className="btn btn-secondary">
                View Subpage
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Professional Services</h3>
            <p>Authority positioning with conversion-focused client journey design.</p>
            <div className="cta-row">
              <Link
                href="/industries/professional-services"
                className="btn btn-secondary"
              >
                View Subpage
              </Link>
            </div>
          </article>
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>Healthcare and Wellness</h3>
            <p>Patient-trust journey design with compliant digital communication structure.</p>
            <div className="cta-row">
              <Link href="/industries/healthcare" className="btn btn-secondary">
                View Subpage
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Education and Training</h3>
            <p>Program discovery and inquiry optimization for institutions and academies.</p>
            <div className="cta-row">
              <Link href="/industries/education" className="btn btn-secondary">
                View Subpage
              </Link>
            </div>
          </article>
        </div>
        <div className="cta-row">
          <Link href="/contact" className="btn btn-primary">
            Discuss Your Industry Use Case
          </Link>
        </div>
      </div>
    </section>
  );
}
