import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Security and SEO Checklist",
  description:
    "Execution checklist for aligning technical security controls with SEO and website performance goals.",
};

export default function SecuritySeoInsightPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Insight"
          title="Security and SEO checklist for production websites."
          lead="Technical quality should protect users and improve search performance at the same time."
          panelTitle="Checklist Areas"
          panelPoints={[
            "Headers, HTTPS, and secure request handling",
            "Indexing controls and metadata consistency",
            "Performance, crawlability, and monitoring",
          ]}
          imageSrc="/images/security.svg"
          imageAlt="Security and SEO checklist visual"
          actions={
            <Link href="/security" className="btn btn-secondary">
              View Security System
            </Link>
          }
        />
      </div>
    </section>
  );
}
