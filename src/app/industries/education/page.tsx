import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Education and Training",
  description:
    "Digital growth strategy for education and training institutions to improve admission inquiries and engagement.",
};

export default function EducationIndustryPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Industry"
          title="Education and training growth through clear digital journeys."
          lead="We improve program visibility, inquiry conversion, and communication consistency across channels."
          panelTitle="Education Focus"
          panelPoints={[
            "Program and course discoverability",
            "Admission and inquiry flow optimization",
            "Content plans for student engagement",
          ]}
          imageSrc="/images/contact.svg"
          imageAlt="Education industry visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Discuss Education Strategy
            </Link>
          }
        />
      </div>
    </section>
  );
}
