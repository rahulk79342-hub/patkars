import Link from "next/link";
import { company } from "@/lib/site-data";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container detail-stack">
        <div className="footer-grid">
          
          {/* Brand Section */}
          <article className="footer-box">
            <Link href="/" className="brand inline-block mb-3">
              <Image
                src="/images/logo/logo.svg"
                className="bg-white p-1 rounded-md"
                alt={company.name}
                width={100}
                height={90}
                priority
              />
            </Link>
            <h3 className="text-lg font-semibold">{company.name}</h3>
            <p className="text-sm mt-2">
              Enterprise website execution, social media operations, and digital
              marketing systems designed for measurable growth.
            </p>
            <p className="footer-note mt-2">
              {company.location} | {company.phone} | {company.email}
            </p>
          </article>
          {/* Explore */}
          <article className="footer-box">
            <h3 className="mb-4 text-lg font-semibold text-primary">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services">Capabilities</Link></li>
              <li><Link href="/industries">Industries</Link></li>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/case-studies">Case Studies</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </article>

          {/* Resources */}
          <article className="footer-box">
            <h3 className="mb-4 text-lg font-semibold text-primary">
              Resources
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/resources">Resources</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/process">Execution Flow</Link></li>
              <li><Link href="/security">Security</Link></li>
              <li><Link href="/quote">Quick Quote</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
            </ul>
          </article>

        </div>

        <p className="footer-note text-center mt-8">
          © 2026 {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}