import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Brand Asset System",
  description:
    "Strategic asset system including decks, one-pagers, demo videos, and campaign creatives.",
};

export default function BrandAssetsPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Capability"
          title="Brand asset systems that strengthen sales conversations."
          lead="We build practical assets your teams can use across marketing, sales, and client presentations."
          panelTitle="Asset Coverage"
          panelPoints={[
            "Pitch decks and sales presentations",
            "Flyers, brochures, and one-page profiles",
            "Demo video and campaign creatives",
          ]}
          imageSrc="/images/industry.svg"
          imageAlt="Brand asset system visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Build Asset System
            </Link>
          }
        />

        <div className="grid-3">
          <article className="card">
            <h3>Sales Enablement</h3>
            <p>Decks and one-pagers designed for faster decision support.</p>
          </article>
          <article className="card">
            <h3>Campaign Consistency</h3>
            <p>Visual and messaging standards applied across all media formats.</p>
          </article>
          <article className="card">
            <h3>Reusable Library</h3>
            <p>Editable templates to scale execution without quality drop.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
