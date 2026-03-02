import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Patkars Digital Services and our execution model for web, social, and marketing projects.",
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="About Us"
          title="Your execution partner for digital growth."
          lead="We help businesses build trust and generate leads through website, social media, and digital marketing execution."
          panelTitle="How We Work"
          panelPoints={[
            "Business-first strategy and planning",
            "Clear scope, timeline, and ownership",
            "Monthly reporting and optimization",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Capability planning visual"
          actions={
            <Link href="/process" className="btn btn-secondary">
              View Execution Flow
            </Link>
          }
        />
        <div className="card">
          <h3>Why clients choose us</h3>
          <ul className="points">
            <li>One team for strategy, design, and delivery.</li>
            <li>SEO and security built from day one.</li>
          </ul>
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>Strategy</h3>
            <p>Audience research, messaging architecture, and KPI mapping.</p>
          </article>
          <article className="card">
            <h3>Execution</h3>
            <p>Fast implementation using weekly sprint milestones.</p>
          </article>
          <article className="card">
            <h3>Growth</h3>
            <p>Continuous optimization based on campaign and website data.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
