import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Content and UX Design",
  description:
    "Enterprise content systems and UX design for clarity, trust, and conversion performance.",
};

export default function ContentDesignPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Capability"
          title="Content and UX design for high-clarity user journeys."
          lead="We structure messaging and interaction flow so decision makers understand value fast."
          panelTitle="What This Solves"
          panelPoints={[
            "Message clarity across service pages",
            "Clean journey from awareness to contact",
            "Better conversion with lower friction",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Content and UX visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Plan Content System
            </Link>
          }
        />

        <div className="grid-3">
          <article className="card">
            <h3>Information Architecture</h3>
            <p>Define page hierarchy, section purpose, and narrative order.</p>
          </article>
          <article className="card">
            <h3>Conversion Copy</h3>
            <p>Strong headlines, trust blocks, and decisive call-to-action flow.</p>
          </article>
          <article className="card">
            <h3>UX Layout System</h3>
            <p>Reusable, consistent patterns for desktop and mobile behavior.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
