import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Common questions about website, social media, and digital marketing services.",
};

export default function FaqPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="FAQ"
          title="Common questions answered clearly."
          lead="Quick answers to help you choose scope, framework, and engagement model."
          panelTitle="Need direct help?"
          panelPoints={[
            "Share business goals and timeline",
            "Get framework recommendation",
            "Receive practical delivery plan",
          ]}
          imageSrc="/images/insights.svg"
          imageAlt="FAQ and support visual"
        />
        <FaqList />
      </div>
    </section>
  );
}
