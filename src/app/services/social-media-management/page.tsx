import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { serviceSubfeatures } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Social Media Booster and Management",
  description:
    "Professional social media handling service for brand growth, engagement, content consistency, and lead generation.",
};

export default function SocialMediaManagementPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Service 2"
          title="Social media booster and handling."
          lead="We manage social channels with structured planning, consistent publishing, and clear reporting."
          panelTitle="Social Outcomes"
          panelPoints={[
            "Consistent brand voice and visibility",
            "Audience growth and engagement improvement",
            "Content system your team can scale",
          ]}
          imageSrc="/images/insights.svg"
          imageAlt="Social media strategy visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Start Social Program
            </Link>
          }
        />
        <div className="grid-3">
          <article className="card">
            <h3>Content Plan</h3>
            <ul className="points">
              <li>Monthly calendar and topic strategy.</li>
              <li>Post copy, captions, and creative ideas.</li>
            </ul>
          </article>
          <article className="card">
            <h3>Profile Management</h3>
            <ul className="points">
              <li>Profile optimization and keyword alignment.</li>
              <li>Audience targeting and response guidelines.</li>
            </ul>
          </article>
          <article className="card">
            <h3>Performance Reporting</h3>
            <ul className="points">
              <li>Reach, engagement, and lead tracking.</li>
              <li>Simple monthly report with next actions.</li>
            </ul>
          </article>
        </div>
        <article className="card">
          <h3>Subfeatures Included</h3>
          <ul className="points">
            {serviceSubfeatures.social.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
