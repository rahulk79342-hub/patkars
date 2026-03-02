import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Social Growth Playbook",
  description:
    "A focused social media playbook for consistent visibility, authority building, and lead momentum.",
};

export default function SocialGrowthInsightPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Insight"
          title="Social growth playbook for consistent authority."
          lead="Sustainable social growth comes from repeatable systems, not isolated posts."
          panelTitle="Playbook Themes"
          panelPoints={[
            "Editorial cadence and content mix",
            "Thought leadership and proof content",
            "Monthly analytics and refinement cycle",
          ]}
          imageSrc="/images/insights.svg"
          imageAlt="Social growth playbook visual"
          actions={
            <Link href="/contact" className="btn btn-secondary">
              Build Social Playbook
            </Link>
          }
        />
        <article className="card">
          <h3>Execution Steps</h3>
          <ul className="points">
            <li>Align themes to business pipeline objectives.</li>
            <li>Create reusable post and short-video formats.</li>
            <li>Optimize with monthly engagement and lead data.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
