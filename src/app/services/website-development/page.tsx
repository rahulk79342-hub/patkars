import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { serviceSubfeatures } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Website Development Service",
  description:
    "Secure website creation with custom content, SEO structure, and framework options like Next.js, React, and HTML.",
};

export default function WebsiteDevelopmentPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Service 1"
          title="Website creation with strong content."
          lead="We build clean, fast, and secure business websites with clear information architecture."
          panelTitle="Website Outcomes"
          panelPoints={[
            "Higher search visibility",
            "Stronger trust and message clarity",
            "Better conversion journey",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Website development visual"
          actions={
            <Link href="/contact" className="btn btn-primary">
              Start Website Project
            </Link>
          }
        />
        <div className="card">
          <h3>Framework Choices</h3>
          <ul className="points">
            <li>Next.js for SEO and performance.</li>
            <li>React for interactive app experiences.</li>
            <li>HTML/CSS/JS for simple static websites.</li>
          </ul>
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>Design & Content</h3>
            <ul className="points">
              <li>Clean layout with clear message hierarchy.</li>
              <li>SEO page content for service visibility.</li>
            </ul>
          </article>
          <article className="card">
            <h3>Technical Build</h3>
            <ul className="points">
              <li>Mobile-ready and accessible pages.</li>
              <li>Metadata, sitemap, robots, and Open Graph setup.</li>
            </ul>
          </article>
          <article className="card">
            <h3>Security Focus</h3>
            <ul className="points">
              <li>CSP, HSTS, frame protection, and no-sniff headers.</li>
              <li>Secure deployment checklist and update policy.</li>
            </ul>
          </article>
        </div>
        <article className="card">
          <h3>Subfeatures Included</h3>
          <ul className="points">
            {serviceSubfeatures.website.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h3>Web Development Plans</h3>
          <div className="grid-3">
            <article className="card">
              <h3>Starter Site</h3>
              <p>For new brands needing a clean and fast business presence.</p>
              <ul className="points">
                <li>Up to 6 pages</li>
                <li>Basic SEO setup</li>
                <li>Lead form integration</li>
              </ul>
            </article>
            <article className="card">
              <h3>Growth Website</h3>
              <p>For businesses targeting lead generation and scalability.</p>
              <ul className="points">
                <li>10-15 pages</li>
                <li>Content + conversion architecture</li>
                <li>Analytics and tracking setup</li>
              </ul>
            </article>
            <article className="card">
              <h3>Enterprise Web System</h3>
              <p>For mature brands requiring full-stack website operations.</p>
              <ul className="points">
                <li>Custom architecture</li>
                <li>Advanced security and SEO</li>
                <li>Ongoing optimization support</li>
              </ul>
            </article>
          </div>
          <div className="cta-row">
            <Link href="/quote" className="btn btn-primary">
              Compare Plan Cost
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
