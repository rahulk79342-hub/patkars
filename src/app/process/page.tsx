import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "End-to-End Project Flow",
  description:
    "Step-by-step process for website, social media, and digital marketing projects from discovery to optimization.",
};

const steps = [
  {
    title: "1) Discovery",
    points: [
      "Understand your business, audience, and goals.",
      "Finalize scope and select the right framework.",
    ],
  },
  {
    title: "2) Planning",
    points: [
      "Define pages, content flow, and SEO keyword plan.",
      "Finalize design direction and CTA journey.",
    ],
  },
  {
    title: "3) Content & Design",
    points: [
      "Write clear content and design brand assets.",
      "Prepare social and campaign creatives.",
    ],
  },
  {
    title: "4) Development",
    points: [
      "Build responsive pages with SEO metadata.",
      "Add tracking and security configuration.",
    ],
  },
  {
    title: "5) Launch & Improve",
    points: [
      "QA, deploy, and submit sitemap for indexing.",
      "Review analytics and improve monthly.",
    ],
  },
];

export default function ProcessPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Execution Flow"
          title="Simple end-to-end project flow."
          lead="This is how we deliver your project from discovery to monthly optimization."
          panelTitle="Governance"
          panelPoints={[
            "Weekly sprint progress updates",
            "Single point of contact",
            "Risk and dependency visibility",
          ]}
          imageSrc="/images/industry.svg"
          imageAlt="Project delivery flow visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Start Discovery Call
            </Link>
          }
        />
        <div className="detail-stack">
          {steps.map((step) => (
            <article key={step.title} className="card">
              <h3>{step.title}</h3>
              <ul className="points">
                {step.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <article className="card">
          <h3>Final Deliverables</h3>
          <ul className="points">
            <li>Professional website with secure setup</li>
            <li>Service pages and SEO-ready content</li>
            <li>Social media content framework</li>
            <li>Digital marketing asset kit</li>
            <li>Reporting dashboard and growth roadmap</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
