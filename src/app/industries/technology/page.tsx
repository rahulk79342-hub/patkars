import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Technology and SaaS",
  description:
    "Digital execution model for technology and SaaS companies focused on demos, authority, and pipeline growth.",
};

export default function TechnologyIndustryPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Industry"
          title="Technology and SaaS positioning for faster pipeline growth."
          lead="We combine product clarity, proof-led content, and conversion flow to improve demo and trial demand."
          panelTitle="Growth Priorities"
          panelPoints={[
            "Product narrative and value framing",
            "Demo-focused landing architecture",
            "Thought leadership visibility",
          ]}
          imageSrc="/images/insights.svg"
          imageAlt="Technology SaaS visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Discuss SaaS Growth Plan
            </Link>
          }
        />
        <div className="grid-3">
          <article className="card">
            <h3>Product Story</h3>
            <p>Position features, outcomes, and differentiators for clear buyer understanding.</p>
          </article>
          <article className="card">
            <h3>Demand Capture</h3>
            <p>Improve demo booking and trial conversion with intent-matched pages.</p>
          </article>
          <article className="card">
            <h3>Pipeline Quality</h3>
            <p>Target content and campaigns toward qualified ICP accounts.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
