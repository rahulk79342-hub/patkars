import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Resources",
  description: "Practical resources and checklists for website, SEO, social media, and digital growth.",
};

const resources = [
  {
    title: "Website Launch Checklist",
    points: [
      "Page structure, metadata, and schema coverage",
      "Forms, CTA flow, and analytics events",
      "Speed, accessibility, and security checks",
    ],
  },
  {
    title: "Monthly Social Media Checklist",
    points: [
      "Calendar planning and content mix",
      "Reels, carousels, and caption consistency",
      "Engagement report and next-month strategy",
    ],
  },
  {
    title: "Digital Campaign Checklist",
    points: [
      "Keyword clusters and landing intent mapping",
      "Ad copy, creative assets, and remarketing setup",
      "Weekly KPI review and optimization loop",
    ],
  },
];

export default function ResourcesPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Resources"
          title="Simple guides for better execution."
          lead="Practical checklists your team can apply across website, social, and campaign delivery."
          panelTitle="Resource Coverage"
          panelPoints={[
            "Launch and QA checklists",
            "Content and social planning workflows",
            "Campaign optimization framework",
          ]}
          imageSrc="/images/insights.svg"
          imageAlt="Resource library visual"
        />
        <div className="grid-3">
          {resources.map((resource) => (
            <article className="card" key={resource.title}>
              <h3>{resource.title}</h3>
              <ul className="points">
                {resource.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/contact">
            Request Full Resource Pack
          </Link>
        </div>
      </div>
    </section>
  );
}
