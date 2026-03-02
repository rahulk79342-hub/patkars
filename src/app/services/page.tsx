import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { serviceSubfeatures } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Explore enterprise capabilities across website strategy, social media operations, and digital marketing execution.",
};

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Capabilities"
          title="Integrated capability model for growth execution."
          lead="Select one pillar or deploy all three in a unified engagement model."
          panelTitle="Capability Structure"
          panelPoints={[
            "Strategy and planning layer",
            "Creative and technical delivery layer",
            "Reporting and optimization layer",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Capabilities overview visual"
        />
        <div className="grid-3">
          <article className="card">
            <h3>Website & Content</h3>
            <p>
              Professional website, SEO structure, and strong business content.
            </p>
            <ul className="points">
              {serviceSubfeatures.website.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="cta-row">
              <Link className="btn btn-secondary" href="/services/website-development">
                View Capability
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Social Media Handling</h3>
            <p>
              Content planning, publishing, and growth reporting.
            </p>
            <ul className="points">
              {serviceSubfeatures.social.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="cta-row">
              <Link
                className="btn btn-secondary"
                href="/services/social-media-management"
              >
                View Capability
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Digital Marketing & Assets</h3>
            <p>
              SEO, ads, and company assets for better conversions.
            </p>
            <ul className="points">
              {serviceSubfeatures.marketing.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="cta-row">
              <Link className="btn btn-secondary" href="/services/digital-marketing">
                View Capability
              </Link>
            </div>
          </article>
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>Content and UX Design</h3>
            <p>Messaging architecture and clean interaction patterns for decision-ready journeys.</p>
            <div className="cta-row">
              <Link className="btn btn-secondary" href="/services/content-design">
                View Capability
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Performance SEO</h3>
            <p>Technical and content SEO framework for sustained visibility and lead quality.</p>
            <div className="cta-row">
              <Link className="btn btn-secondary" href="/services/performance-seo">
                View Capability
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Brand Asset System</h3>
            <p>Presentation-ready decks, one-pagers, and visual assets for faster sales movement.</p>
            <div className="cta-row">
              <Link className="btn btn-secondary" href="/services/brand-assets">
                View Capability
              </Link>
            </div>
          </article>
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>Paid Media Optimization</h3>
            <p>Structured ad operations focused on lead quality and ROI efficiency.</p>
            <div className="cta-row">
              <Link className="btn btn-secondary" href="/services/paid-media">
                View Capability
              </Link>
            </div>
          </article>
          <article className="card">
            <h3>Web Maintenance and Support</h3>
            <p>Continuous security, performance, and content maintenance model.</p>
            <div className="cta-row">
              <Link className="btn btn-secondary" href="/services/web-maintenance">
                View Capability
              </Link>
            </div>
          </article>
        </div>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/quote">
            Request Proposal Estimate
          </Link>
        </div>
      </div>
    </section>
  );
}
