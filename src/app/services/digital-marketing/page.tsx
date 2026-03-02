import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { serviceSubfeatures } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Digital Marketing and Brand Asset Service",
  description:
    "End-to-end digital marketing with SEO, paid campaigns, and company assets like flyers, decks, demo videos, and presentations.",
};

export default function DigitalMarketingPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Service 3"
          title="Digital marketing and company assets."
          lead="We run campaigns and produce business assets that improve pipeline quality and conversion speed."
          panelTitle="Marketing Outcomes"
          panelPoints={[
            "SEO and paid performance lift",
            "Sales-ready assets for faster decisions",
            "Stronger campaign consistency",
          ]}
          imageSrc="/images/insights.svg"
          imageAlt="Digital marketing visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Start Marketing Program
            </Link>
          }
        />
        <div className="grid-3">
          <article className="card">
            <h3>Performance Marketing</h3>
            <ul className="points">
              <li>SEO setup with focused keyword clusters.</li>
              <li>Google and Meta campaign support.</li>
            </ul>
          </article>
          <article className="card">
            <h3>Company Collateral</h3>
            <ul className="points">
              <li>Flyers, brochures, and one-page company profiles.</li>
              <li>Pitch decks and presentation templates.</li>
            </ul>
          </article>
          <article className="card">
            <h3>Media Assets</h3>
            <ul className="points">
              <li>Demo videos and explainer content.</li>
              <li>Campaign creatives for social platforms.</li>
            </ul>
          </article>
        </div>
        <article className="card">
          <h3>Subfeatures Included</h3>
          <ul className="points">
            {serviceSubfeatures.marketing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
