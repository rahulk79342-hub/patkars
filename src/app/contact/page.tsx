import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/site-data";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Patkars Digital Services for website creation, social media management, and digital marketing support.",
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="Contact"
          title="Share your requirement."
          lead="We will send the right solution, timeline, and framework suggestion."
          panelTitle="Response SLA"
          panelPoints={[
            "Initial response within 24 hours",
            "Scope clarification call in 48 hours",
            "Proposal and timeline summary",
          ]}
          imageSrc="/images/contact.svg"
          imageAlt="Contact process visual"
          actions={
            <Link href="/quote" className="btn btn-secondary">
              Start with Quick Quote
            </Link>
          }
        />
        <div className="grid-3">
          <article className="card">
            <h3>Email</h3>
            <p>{company.email}</p>
          </article>
          <article className="card">
            <h3>Phone</h3>
            <p>{company.phone}</p>
          </article>
          <article className="card">
            <h3>Location</h3>
            <p>{company.location}</p>
          </article>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
