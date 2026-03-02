import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Strategic insights for enterprise websites, social media systems, and digital marketing execution.",
};

const insightArticles = [
  {
    title: "Enterprise Website Patterns That Improve Trust",
    summary:
      "How clarity, hierarchy, and proof-driven sections improve enterprise decision confidence.",
  },
  {
    title: "SEO Architecture for Service-Led Businesses",
    summary:
      "Build page clusters that map to intent, reduce bounce, and increase qualified inquiries.",
  },
  {
    title: "Executive Social Media Strategy in 2026",
    summary:
      "Operational models for consistency, thought leadership, and measurable pipeline impact.",
  },
  {
    title: "High-Converting Digital Asset Stacks",
    summary:
      "Why decks, demos, one-pagers, and video explainers accelerate sales conversations.",
  },
];

export default function InsightsPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Insights"
          title="Practical thinking for better digital outcomes."
          lead="Actionable strategic notes to improve website, social, and performance marketing execution."
          panelTitle="Insight Themes"
          panelPoints={[
            "SEO architecture and content systems",
            "Corporate messaging and conversion strategy",
            "Campaign optimization frameworks",
          ]}
          imageSrc="/images/insights.svg"
          imageAlt="Insight report visual"
        />
        <div className="grid-3">
          {insightArticles.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>Website Strategy Guide</h3>
            <p>Enterprise page architecture and conversion principles.</p>
            <div className="cta-row">
              <Link href="/insights/website-strategy" className="btn btn-secondary">
                Read Guide
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Social Growth Playbook</h3>
            <p>Repeatable social operating model for visibility and lead momentum.</p>
            <div className="cta-row">
              <Link href="/insights/social-growth" className="btn btn-secondary">
                Read Guide
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Digital ROI Framework</h3>
            <p>Decision model to track channel return and optimize investment.</p>
            <div className="cta-row">
              <Link href="/insights/digital-roi" className="btn btn-secondary">
                Read Guide
              </Link>
            </div>
          </article>
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>Content Architecture Framework</h3>
            <p>Page hierarchy model to improve clarity, SEO, and conversion.</p>
            <div className="cta-row">
              <Link href="/insights/content-architecture" className="btn btn-secondary">
                Read Guide
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Security and SEO Checklist</h3>
            <p>Technical quality checklist for secure and indexable deployments.</p>
            <div className="cta-row">
              <Link href="/insights/security-seo" className="btn btn-secondary">
                Read Guide
              </Link>
            </div>
          </article>
        </div>
        <div className="cta-row">
          <Link href="/resources" className="btn btn-secondary">
            View Execution Resources
          </Link>
        </div>
      </div>
    </section>
  );
}
