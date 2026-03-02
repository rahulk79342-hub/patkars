import Link from "next/link";
import Image from "next/image";
import { company, headerMenu } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="top-nav">
      <div className="container top-nav-inner">
        <Link href="/" className="brand">
          <Image src="/images/logo/logo1.svg" alt={company.name} width={60} height={50} priority />
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {headerMenu.map((item) => (
            <div key={item.label} className="nav-item">
              <div className="nav-link-group">
                <Link href={item.href} className="nav-link">
                  {item.label}
                </Link>
                {item.children ? (
                  <span className="nav-trigger" aria-hidden="true">
                    <svg
                      className="nav-caret-icon"
                      width="14"
                      height="14"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                ) : null}
              </div>

              {item.children ? (
                <div className="dropdown-menu">
                  <div className="mega-grid">
                    <div className="mega-links">
                      <Link href={item.href} className="dropdown-link dropdown-overview">
                        {item.label} Overview
                      </Link>
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="dropdown-link">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                    {"featured" in item && item.featured ? (
                      <aside className="mega-feature">
                        <p className="mega-label">{item.featured.title}</p>
                        <div className="mega-image">
                          <Image
                            src={item.featured.image}
                            alt={item.featured.heading}
                            width={360}
                            height={180}
                          />
                        </div>
                        <p className="mega-heading">{item.featured.heading}</p>
                        <p className="mega-subtext">{item.featured.subtext}</p>
                      </aside>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          ))}

          <Link href="/contact" className="btn btn-primary nav-cta">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
