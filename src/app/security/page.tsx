import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Security System",
  description:
    "Security controls used in this project: headers, middleware hardening, secure form handling practices, and deployment checklist.",
};

export default function SecurityPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Security First"
          title="Built-in security controls."
          lead="Security is integrated in architecture, runtime headers, and delivery workflows."
          panelTitle="Security Layers"
          panelPoints={[
            "Configuration and header controls",
            "Runtime proxy and request handling",
            "Operational hardening checklist",
          ]}
          imageSrc="/images/security.svg"
          imageAlt="Security architecture visual"
        />
        <div className="grid-3">
          <article className="card">
            <h3>HTTP Security Headers</h3>
            <ul className="points">
              <li>CSP to reduce script injection risks.</li>
              <li>HSTS for HTTPS-only traffic.</li>
              <li>Frame and no-sniff protections enabled.</li>
            </ul>
          </article>
          <article className="card">
            <h3>Proxy Security Layer</h3>
            <ul className="points">
              <li>Extra headers applied on all routes.</li>
              <li>Referrer and permissions restrictions.</li>
            </ul>
          </article>
          <article className="card">
            <h3>Operational Security</h3>
            <ul className="points">
              <li>Dependency review and update policy.</li>
              <li>HTTPS deployment and periodic audits.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
