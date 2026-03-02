import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.patkarsdigital.com"),
  title: {
    default: "Patkars Digital Services | Website, Social Media & Marketing",
    template: "%s | Patkars Digital Services",
  },
  description:
    "Industrial-grade digital agency for website creation, unique content design, social media growth, and full digital marketing assets.",
  applicationName: "Patkars Digital Services",
  keywords: [
    "website development company",
    "next.js website agency",
    "react web design services",
    "html website creation",
    "social media management company",
    "social media booster services",
    "digital marketing for industries",
    "SEO friendly website design",
    "company brochure and flyer design",
    "business pitch deck and presentation design",
    "product demo video services",
    "secure web development services",
  ],
  openGraph: {
    type: "website",
    title: "Patkars Digital Services",
    description:
      "Website creation, social media handling, and digital marketing execution with security-first engineering.",
    url: "https://www.patkarsdigital.com",
    siteName: "Patkars Digital Services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Patkars Digital Services",
    description:
      "Build websites, grow social media, and launch measurable digital marketing campaigns.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        <div className="site-shell">
          <SiteHeader />
          <Breadcrumbs />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
