# Patkars Digital Services Website (Next.js)

Professional agency website for:

1. Website creation + strong content
2. Social media booster + management
3. Digital marketing + business assets (flyers, decks, videos, presentations)

## What is implemented

- Professional multi-page design
- Strong service subfeatures
- Working contact form API with validation + rate limit
- Newsletter subscribe API
- Quick quote calculator
- FAQ accordion
- Case studies and resources pages
- SEO metadata, robots, sitemap, schema
- Security headers + proxy hardening

## Routes

Main routes:

- `/`
- `/services`
- `/services/website-development`
- `/services/social-media-management`
- `/services/digital-marketing`
- `/case-studies`
- `/resources`
- `/faq`
- `/quote`
- `/process`
- `/pricing`
- `/security`
- `/contact`
- `/about`

Functional API routes:

- `POST /api/contact`
- `POST /api/newsletter`

## End-to-End Flow (Simple)

1. Discovery: understand business, audience, and goals.
2. Planning: page structure, keywords, content map, framework choice.
3. Production: content writing, UI design, assets, social creatives.
4. Development: build pages, forms, SEO setup, security setup.
5. Launch: QA, deploy, indexing setup, monthly optimization.

## Key files

- `src/app/page.tsx` - homepage with trust, features, and CTAs
- `src/app/services/*` - service pages + subfeatures
- `src/app/contact/page.tsx` - contact details + working lead form
- `src/app/quote/page.tsx` - budget estimator
- `src/app/faq/page.tsx` - expandable FAQ
- `src/app/case-studies/page.tsx` - proof/results section
- `src/app/resources/page.tsx` - practical checklists
- `src/app/api/contact/route.ts` - lead API (validation + anti-spam)
- `src/app/api/newsletter/route.ts` - newsletter API
- `src/lib/rate-limit.ts` - simple in-memory rate limiting
- `src/app/layout.tsx` - global metadata and shell
- `src/app/sitemap.ts` and `src/app/robots.ts` - technical SEO
- `next.config.ts` and `src/proxy.ts` - security headers and protection

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Validate production build

```bash
npm run lint
npm run build
```

## Before going live

1. Replace demo domain (`patkarsdigital.com`) with your real domain.
2. Replace contact email/phone in `src/lib/site-data.ts`.
3. Connect APIs to real CRM/email tool.
4. Connect analytics and Search Console.
5. Add Privacy Policy and Terms pages.
