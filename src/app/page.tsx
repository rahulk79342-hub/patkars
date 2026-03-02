import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AiReadinessScore } from "@/components/ai-readiness-score";
import { caseStudies, featureHighlights, seoKeywords, stats } from "@/lib/site-data";
import { GrowthOpportunityRadar } from "@/components/growth-opportunity-radar";
import { LivePulse } from "@/components/live-pulse";
import { NewsletterForm } from "@/components/newsletter-form";

export const metadata: Metadata = {
  title: "Enterprise Digital Consulting and Execution",
  description:
    "Corporate-grade website creation, social media management, and digital marketing execution with SEO and security focus.",
};

const industries = [
  "Manufacturing and Industrial",
  "Technology and SaaS",
  "Professional Services",
  "Education and Training",
  "Healthcare and Wellness",
  "Retail and E-commerce",
];

const insights = [
  {
    title: "Why enterprise websites need content architecture first",
    summary: "A structured page model improves SEO, trust, and conversion quality.",
  },
  {
    title: "How social media can support B2B lead generation",
    summary: "Consistent thought leadership content improves inbound demand quality.",
  },
  {
    title: "Digital asset systems that help sales teams close faster",
    summary: "Decks, demos, and one-pagers shorten sales cycle decision time.",
  },
];

export default function HomePage() {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Patkars Digital Services",
    url: "https://www.patkarsdigital.com",
    areaServed: "Global",
    serviceType: ["Website Development", "Social Media Management", "Digital Marketing"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      <section className="hero">
        <div className="container hero-layout">
          <article className="hero-primary">
            <span className="eyebrow">Enterprise Digital Partner</span>
            <h1>Build trust. Win demand. Scale faster.</h1>
            <p className="lead">
              High-performance website, social media, and growth marketing in one execution system.
            </p>
            <div className="cta-row">
              <Link href="/contact" className="btn btn-primary">
                Start Engagement
              </Link>
              <Link href="/services" className="btn btn-secondary">
                Explore Capabilities
              </Link>
            </div>
            <div className="kpi-grid">
              {stats.map((item) => (
                <article className="kpi" key={item.label}>
                  <h3>{item.value}</h3>
                  <p>{item.label}</p>
                </article>
              ))}
            </div>
          </article>

          <article className="hero-panel">
            <h3>What We Deliver</h3>
            <ul className="points">
              <li>SEO-ready and secure website foundations</li>
              <li>Executive-grade content and brand consistency</li>
              <li>Social media systems for sustained visibility</li>
              <li>Digital marketing assets for conversion velocity</li>
            </ul>
            <div className="hero-image">
              <Image src="/images/capabilities.svg" alt="Digital consulting visual" width={560} height={300} />
            </div>
            <div className="cta-row">
              <Link href="/quote" className="btn btn-secondary">
                Request Proposal
              </Link>
            </div>
          </article>
        </div>
      </section>

      <LivePulse />

      <section className="section">
        <div className="container">
          <div className="section-head detail-stack">
            <div className="rule" />
            <h2>Core Capabilities</h2>
            <p className="lead">
              Three integrated capability pillars designed for corporate growth and execution certainty.
            </p>
          </div>
          <div className="grid-3">
            <article className="card">
              <h3>Website Strategy and Build</h3>
              <p>From discovery and architecture to secure, SEO-optimized deployment.</p>
              <div className="hero-image">
                <Image src="/images/capabilities.svg" alt="Website strategy visual" width={560} height={300} />
              </div>
              <div className="cta-row">
                <Link className="btn btn-secondary" href="/services/website-development">
                  Learn More
                </Link>
              </div>
            </article>
            <article className="card">
              <h3>Social Media Management</h3>
              <p>Structured editorial planning, publishing operations, and performance reporting.</p>
              <div className="hero-image">
                <Image src="/images/insights.svg" alt="Social media operations visual" width={560} height={300} />
              </div>
              <div className="cta-row">
                <Link className="btn btn-secondary" href="/services/social-media-management">
                  Learn More
                </Link>
              </div>
            </article>
            <article className="card">
              <h3>Digital Marketing and Assets</h3>
              <p>SEO, paid media, and high-impact collateral for sales and brand visibility.</p>
              <div className="hero-image">
                <Image src="/images/industry.svg" alt="Digital marketing assets visual" width={560} height={300} />
              </div>
              <div className="cta-row">
                <Link className="btn btn-secondary" href="/services/digital-marketing">
                  Learn More
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section highlight-band">
        <div className="container detail-stack">
          <h2>Industries We Support</h2>
          <p>We align digital strategy with business context, stakeholder expectations, and market maturity.</p>
          <div className="highlight-grid">
            {industries.map((item) => (
              <article className="highlight-item" key={item}>
                <h4>{item}</h4>
                <p>Customized delivery model and KPI framework.</p>
              </article>
            ))}
          </div>
          <div className="cta-row">
            <Link href="/industries" className="btn btn-secondary">
              View Industry Focus
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head detail-stack">
            <div className="rule" />
            <h2>Case Study Outcomes</h2>
          </div>
          <div className="grid-3">
            {caseStudies.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>
                  <strong>{item.result}</strong>
                </p>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
          <div className="cta-row">
            <Link href="/case-studies" className="btn btn-secondary">
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head detail-stack">
            <div className="rule" />
            <h2>Latest Insights</h2>
          </div>
          <div className="grid-3">
            {insights.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
          <div className="cta-row">
            <Link href="/insights" className="btn btn-secondary">
              View Insights
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container card">
          <h2>Strategic Features Included</h2>
          <div className="badge-list">
            {featureHighlights.map((item) => (
              <span key={item} className="badge">
                {item}
              </span>
            ))}
            {seoKeywords.slice(0, 6).map((item) => (
              <span key={item} className="badge">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head detail-stack">
            <div className="rule" />
            <h2>New Growth Feature</h2>
            <p className="lead">
              Use our Growth Opportunity Radar to identify revenue gaps and prioritize next actions.
            </p>
          </div>
          <div className="feature-marquee">
            <article className="feature-panel">
              <h3>Why this is useful</h3>
              <p>
                Most service websites only show portfolio. This tool gives decision support with numeric clarity.
              </p>
              <div className="hero-image">
                <Image src="/images/growth-radar.svg" alt="Growth radar visual" width={560} height={300} />
              </div>
            </article>
            <article className="feature-panel">
              <h3>Live Visual Layer</h3>
              <p>Combined with animated background and live status data to make the site feel active and premium.</p>
              <div className="hero-image">
                <Image src="/images/live-bg.svg" alt="Live background visual" width={560} height={300} />
              </div>
            </article>
          </div>
          <GrowthOpportunityRadar />
          <AiReadinessScore />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head detail-stack">
            <div className="rule" />
            <h2>Engagement Journey</h2>
            <p className="lead">A clear, low-friction process from discovery to measurable growth.</p>
          </div>
          <div className="timeline-grid">
            <article className="timeline-step">
              <strong>01. Discover</strong>
              <p>Business goals, audience, and scope alignment.</p>
            </article>
            <article className="timeline-step">
              <strong>02. Design</strong>
              <p>Content structure, UX strategy, and visual direction.</p>
            </article>
            <article className="timeline-step">
              <strong>03. Build</strong>
              <p>Website, campaigns, and asset system implementation.</p>
            </article>
            <article className="timeline-step">
              <strong>04. Optimize</strong>
              <p>Reporting, iteration, and continuous performance upgrades.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container card">
          <h2>Subscribe to Digital Strategy Brief</h2>
          <p>Get concise insights on enterprise website, social, and marketing execution.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
