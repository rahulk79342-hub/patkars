import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Web Maintenance and Support",
  description:
    "Ongoing website maintenance, performance monitoring, and security updates for reliable operations.",
};

export default function WebMaintenancePage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Capability"
          title="Website maintenance and support for enterprise reliability."
          lead="We keep your website fast, secure, and updated with structured maintenance cycles."
          panelTitle="Support Coverage"
          panelPoints={[
            "Content updates and page enhancements",
            "Security patching and dependency updates",
            "Performance monitoring and uptime checks",
          ]}
          imageSrc="/images/security.svg"
          imageAlt="Web maintenance visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Request Support Plan
            </Link>
          }
        />
      </div>
    </section>
  );
}
