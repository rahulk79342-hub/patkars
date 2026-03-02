export const company = {
  name: "Patkars Digital Services",
  email: "hello@patkarsdigital.com",
  phone: "+91 98765 43210",
  location: "Pune, India",
};

export const headerMenu = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Capabilities",
    featured: {
      image: "/images/capabilities.svg",
      title: "Featured",
      heading: "Capability Stack",
      subtext: "Build, scale, and optimize with one integrated digital team.",
    },
    children: [
      { href: "/services/website-development", label: "Website Strategy and Build" },
      { href: "/services/social-media-management", label: "Social Media Management" },
      { href: "/services/digital-marketing", label: "Digital Marketing and Assets" },
      { href: "/services/content-design", label: "Content and UX Design" },
      { href: "/services/performance-seo", label: "Performance SEO" },
      { href: "/services/brand-assets", label: "Brand Asset System" },
      { href: "/services/paid-media", label: "Paid Media Optimization" },
      { href: "/services/web-maintenance", label: "Web Maintenance and Support" },
      { href: "/quote", label: "Proposal Estimator" },
    ],
  },
  {
    href: "/industries",
    label: "Industries",
    featured: {
      image: "/images/industry.svg",
      title: "Featured",
      heading: "Industry Models",
      subtext: "Sector-specific execution for higher trust and faster conversion.",
    },
    children: [
      { href: "/industries/manufacturing", label: "Manufacturing and Industrial" },
      { href: "/industries/technology", label: "Technology and SaaS" },
      { href: "/industries/professional-services", label: "Professional Services" },
      { href: "/industries/healthcare", label: "Healthcare and Wellness" },
      { href: "/industries/education", label: "Education and Training" },
      { href: "/case-studies", label: "Industry Outcomes" },
    ],
  },
  {
    href: "/insights",
    label: "Insights",
    featured: {
      image: "/images/insights.svg",
      title: "Featured",
      heading: "Strategic Thinking",
      subtext: "Actionable frameworks for SEO, content, and growth operations.",
    },
    children: [
      { href: "/insights/website-strategy", label: "Website Strategy Guide" },
      { href: "/insights/social-growth", label: "Social Growth Playbook" },
      { href: "/insights/digital-roi", label: "Digital ROI Framework" },
      { href: "/insights/content-architecture", label: "Content Architecture Framework" },
      { href: "/insights/security-seo", label: "Security and SEO Checklist" },
      { href: "/faq", label: "Client FAQs" },
    ],
  },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
];

export const secondaryLinks = [
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/process", label: "Flow" },
  { href: "/quote", label: "Quote" },
  { href: "/pricing", label: "Pricing" },
  { href: "/security", label: "Security" },
];

export const seoKeywords = [
  "industrial web development",
  "B2B website design services",
  "SEO optimized company website",
  "next.js development agency",
  "react js website company",
  "html css website creation",
  "social media growth strategy",
  "social media account handling services",
  "digital marketing for manufacturing companies",
  "company flyer and brochure design",
  "startup pitch deck design services",
  "corporate presentation and demo video production",
  "conversion focused landing page design",
  "secure website deployment",
  "technical SEO implementation",
];

export const frameworkOptions = [
  {
    name: "Next.js",
    summary: "Best for SEO, speed, and secure production websites.",
  },
  {
    name: "React",
    summary: "Best for interactive apps, portals, and custom dashboards.",
  },
  {
    name: "HTML/CSS/JS",
    summary: "Best for simple, fast, and low-maintenance business sites.",
  },
];

export const featureHighlights = [
  "SEO-ready page architecture",
  "Security-first deployment setup",
  "Fast mobile performance baseline",
  "Conversion-focused content blocks",
  "Analytics and lead tracking support",
  "Social media and marketing workflow",
];

export const serviceSubfeatures = {
  website: [
    "Brand discovery workshop",
    "UI system and content map",
    "SEO metadata and schema setup",
    "Lead form and CTA optimization",
    "Speed, accessibility, and QA checks",
    "Launch and support handover",
  ],
  social: [
    "Platform audit and audience plan",
    "Monthly content calendar",
    "Graphic posts and short video scripts",
    "Captions, hashtags, and publishing",
    "Comment/DM response framework",
    "Monthly growth report",
  ],
  marketing: [
    "SEO and paid campaign strategy",
    "Landing page conversion copy",
    "Company flyer and brochure design",
    "Pitch deck and presentation creation",
    "Product demo and explainer video flow",
    "Performance dashboard and optimization",
  ],
};

export const stats = [
  { label: "Project kick-off", value: "48 Hours" },
  { label: "Average pages", value: "8-15" },
  { label: "Delivery model", value: "Weekly Sprints" },
  { label: "Reporting", value: "Monthly KPI" },
];

export const caseStudies = [
  {
    title: "Industrial Equipment Brand",
    result: "64% more qualified leads in 4 months",
    summary:
      "Redesigned website, added SEO service pages, and integrated lead tracking with social remarketing.",
  },
  {
    title: "B2B SaaS Startup",
    result: "2.1x increase in demo bookings",
    summary:
      "Built conversion landing flow, pitch deck assets, and campaign creatives for product demos.",
  },
  {
    title: "Training Institute",
    result: "3x growth in inbound inquiries",
    summary:
      "Created content-led website, social posting system, and monthly paid campaign optimization.",
  },
];

export const faqs = [
  {
    question: "How do I choose between Next.js, React, and HTML?",
    answer:
      "Choose Next.js for SEO and scale, React for app-like interactivity, and HTML for simple static websites.",
  },
  {
    question: "Do you provide content writing and design together?",
    answer:
      "Yes. We provide content strategy, copywriting, visual layout, and conversion-focused design as one package.",
  },
  {
    question: "Can you handle social media and website together?",
    answer:
      "Yes. Most clients choose a combined model to keep messaging, campaigns, and lead flow consistent.",
  },
  {
    question: "Is this project secure for production?",
    answer:
      "Yes. It includes strict headers, proxy hardening, secure deployment checklist, and SEO-safe indexing setup.",
  },
];
