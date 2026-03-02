import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.patkarsdigital.com";
  const routes = [
    "",
    "/about",
    "/case-studies",
    "/faq",
    "/industries",
    "/industries/manufacturing",
    "/industries/technology",
    "/industries/professional-services",
    "/industries/healthcare",
    "/industries/education",
    "/insights",
    "/insights/website-strategy",
    "/insights/social-growth",
    "/insights/digital-roi",
    "/insights/content-architecture",
    "/insights/security-seo",
    "/portfolio",
    "/services",
    "/services/content-design",
    "/services/performance-seo",
    "/services/brand-assets",
    "/services/paid-media",
    "/services/web-maintenance",
    "/services/website-development",
    "/services/social-media-management",
    "/services/digital-marketing",
    "/resources",
    "/process",
    "/quote",
    "/pricing",
    "/security",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route.includes("/services") ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
