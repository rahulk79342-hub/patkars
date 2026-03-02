import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { caseStudies } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Selected growth outcomes across website, social media, and digital marketing engagements.",
};

export default function CaseStudiesPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Case Studies"
          title="Results from real projects."
          lead="Focused strategy and disciplined execution create measurable business outcomes."
          panelTitle="Outcome Categories"
          panelPoints={[
            "Qualified lead generation growth",
            "Conversion rate and demo booking improvement",
            "Brand visibility and engagement uplift",
          ]}
          imageSrc="/images/industry.svg"
          imageAlt="Case outcome visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Discuss Similar Outcome
            </Link>
          }
        />
        <div className="grid-3">
          {caseStudies.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>
                <strong>{item.result}</strong>
              </p>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
