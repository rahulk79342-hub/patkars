import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container detail-stack">
        <PageHero
          eyebrow="404"
          title="Page not found."
          lead="The page you requested does not exist or has been moved."
          panelTitle="Next Best Actions"
          panelPoints={[
            "Go to homepage for navigation",
            "Explore capabilities and case studies",
            "Contact team for direct assistance",
          ]}
          imageSrc="/images/capabilities.svg"
          imageAlt="Navigation fallback visual"
        />
        <div className="cta-row">
          <Link href="/" className="btn btn-primary">
            Go to Homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
