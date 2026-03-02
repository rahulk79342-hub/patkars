import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Sample delivery categories for websites, social campaigns, and digital marketing assets.",
};

const portfolioItems = [
  "B2B website redesign with technical SEO setup",
  "Social media growth campaign with monthly reporting",
  "Corporate pitch deck and sales presentation kit",
  "Product demo video for onboarding and marketing",
];

export default function PortfolioPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Portfolio"
          title="Representative project categories."
          lead="A quick view of project types executed across web, social, and marketing."
          panelTitle="Portfolio Value"
          panelPoints={[
            "Industry-aligned solution frameworks",
            "Conversion-centered execution",
            "Scalable content and campaign assets",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Portfolio capability visual"
          actions={
            <Link href="/case-studies" className="btn btn-secondary">
              View Case Studies
            </Link>
          }
        />
        <div className="card">
          <ul className="points">
            {portfolioItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
