import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Paid Media Optimization",
  description:
    "Performance-led paid media strategy for Google and Meta with clear ROI controls.",
};

export default function PaidMediaPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Capability"
          title="Paid media optimization for scalable lead growth."
          lead="We build and optimize campaign systems with budget discipline, clear targeting, and conversion focus."
          panelTitle="Paid Media Scope"
          panelPoints={[
            "Campaign strategy and audience architecture",
            "Ad creative testing and funnel alignment",
            "Cost-per-lead and ROI tracking",
          ]}
          imageSrc="/images/insights.svg"
          imageAlt="Paid media optimization visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Launch Paid Campaigns
            </Link>
          }
        />
      </div>
    </section>
  );
}
