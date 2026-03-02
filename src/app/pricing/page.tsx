import type { Metadata } from "next";
import Link from "next/link";
import { BillingPlans } from "@/components/billing-plans";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Starter, growth, and full-stack pricing plans for website, social media, and digital marketing services.",
};

export default function PricingPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Pricing"
          title="Clear plans. Custom scope available."
          lead="Use these plans as reference. Final commercial proposal depends on scope and timeline."
          panelTitle="Commercial Model"
          panelPoints={[
            "Transparent scope and deliverables",
            "Milestone-based execution",
            "Upgrade path from single to full stack",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Pricing model visual"
        />
        <BillingPlans />
        <div className="cta-row">
          <Link href="/contact" className="btn btn-primary">
            Request Exact Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
