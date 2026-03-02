import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Healthcare and Wellness",
  description:
    "Digital strategy for healthcare and wellness brands focused on trust, clarity, and compliant communication.",
};

export default function HealthcareIndustryPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Industry"
          title="Healthcare and wellness communication built for trust."
          lead="We design clear service journeys that support patient confidence and inquiry quality."
          panelTitle="Healthcare Priorities"
          panelPoints={[
            "Service clarity and easy navigation",
            "Trust signals and authority content",
            "Compliant, secure lead capture flow",
          ]}
          imageSrc="/images/industry.svg"
          imageAlt="Healthcare industry visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Discuss Healthcare Strategy
            </Link>
          }
        />
      </div>
    </section>
  );
}
