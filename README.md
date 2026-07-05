# Academy Platform

A premium online academy — courses, blog, payments, and dashboards — built with
Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma, and PostgreSQL.

> **Status: Foundation phase.** This scaffold includes the database schema,
> auth, SEO infrastructure, security middleware, and a fully working blog
> system template. Course pages, payments, and the student/instructor/admin
> dashboards are the next build phases — see [Roadmap](#roadmap).

## Stack

| Layer          | Choice                                      |
|----------------|----------------------------------------------|
| Framework      | Next.js 14 (App Router) + TypeScript          |
| Styling        | Tailwind CSS + `@tailwindcss/typography`      |
| Database       | PostgreSQL + Prisma ORM                       |
| Auth           | NextAuth (Credentials + Google OAuth)         |
| Forms          | React Hook Form + Zod                         |
| Payments       | Stripe (live), PayPal / JazzCash / EasyPaisa (adapters, sandbox-ready) |
| Data fetching  | React Query + Prisma (server components)      |
| Charts         | Chart.js                                       |
| Animation      | Framer Motion                                  |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables and fill in real values
cp .env.example .env

# 3. Push the schema to your database
npx prisma migrate dev --name init

# 4. Seed categories + a demo user/post
npm run prisma:seed

# 5. Run the dev server
npm run dev
```

Visit `http://localhost:3000`.

## Folder Structure

```
academy-platform/
├── prisma/
│   ├── schema.prisma        # Full data model (users, courses, blog, orders, etc.)
│   └── seed.ts               # Categories + demo user/instructor/post
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout, fonts, Organization schema, AdSense script
│   │   ├── page.tsx           # Home page
│   │   ├── globals.css        # Design tokens, ad slot styles, prose styles
│   │   ├── sitemap.ts         # Dynamic XML sitemap (Next.js Metadata API)
│   │   ├── robots.ts          # robots.txt
│   │   ├── not-found.tsx      # Custom 404
│   │   └── blog/
│   │       ├── page.tsx       # Blog index — filters, pagination
│   │       └── [slug]/page.tsx# Full article template (all required blocks)
│   ├── components/
│   │   ├── JsonLd.tsx
│   │   ├── AdSlot.tsx          # Leaderboard / sidebar / in-article / footer ad containers
│   │   ├── Breadcrumbs.tsx     # + BreadcrumbList schema
│   │   └── blog/               # TOC, ShareButtons, AuthorBox, FAQ, Comments, RelatedPosts
│   ├── lib/
│   │   ├── prisma.ts           # Prisma client singleton
│   │   ├── auth.ts             # NextAuth config + role helper
│   │   ├── seo.ts              # Metadata + JSON-LD schema builders
│   │   ├── validations.ts      # Zod schemas for all forms
│   │   └── utils.ts            # cn, formatCurrency, slugify, reading time, etc.
│   └── middleware.ts           # Route protection, rate limiting, security
├── .env.example
├── tailwind.config.ts
├── next.config.js               # Security headers, image optimization
└── package.json
```

## SEO Friendly URL Scheme

```
/courses/photoshop-masterclass
/blog/how-to-create-youtube-thumbnail
/category/web-development
/instructor/john
/student/dashboard
```

## What's implemented

- **Database schema** — every table from the spec (users, profiles, courses,
  lessons, categories, blog posts, tags, comments, reviews, orders, payments,
  certificates, notifications, wishlists, coupons, assignments, quizzes,
  results, settings, media, support tickets).
- **Auth** — NextAuth with credentials + Google OAuth, JWT sessions, role
  field (`STUDENT` / `INSTRUCTOR` / `ADMIN`), bcrypt password hashing.
- **Security middleware** — role-based route protection for
  `/admin`, `/instructor`, `/student`; basic in-memory rate limiting on
  `/api/*` (swap for Redis/Upstash before scaling past one instance); secure
  headers (HSTS, X-Frame-Options, XSS protection, etc.) in `next.config.js`.
- **SEO infrastructure** — dynamic `sitemap.xml`, `robots.txt`, canonical
  URLs, Open Graph + Twitter Card metadata, and JSON-LD builders for
  Organization, BreadcrumbList, BlogPosting, FAQPage, and Course schemas.
- **Blog system** — index page with category filters + pagination, and a
  full article template with: SEO title/meta description, featured image,
  category, author, publish/updated dates, reading time, breadcrumbs
  (with schema), table of contents, H1/H2/H3 structure, FAQ accordion (with
  FAQPage schema), tags, social share buttons, author box, related posts,
  prev/next navigation, and a comments section with reply threading.
- **Ad system** — reserved-space `AdSlot` component (leaderboard, sidebar,
  in-article, footer) that renders labeled placeholders in development and
  real `<ins class="adsbygoogle">` units once `NEXT_PUBLIC_ADSENSE_CLIENT_ID`
  is set — space is reserved either way to avoid layout shift.
- **Validation** — Zod schemas for register, login, contact, newsletter,
  reviews, coupons, support tickets, and course creation.

## Roadmap (next build phases)

1. **Content**: write out the remaining ~49 long-form (2000–3000 word) blog
   posts across all 18 categories, real category landing pages, tag pages,
   search page with autocomplete.
2. **Courses**: course listing/detail pages, lesson player, progress
   tracking, quizzes, assignments, certificate generation + verification page.
3. **Auth pages**: login, register, forgot password (UI + API routes using
   the Zod schemas already defined).
4. **Payments**: Stripe Checkout + webhook handler, coupon application,
   order history, invoice PDF download, refund request flow; PayPal /
   JazzCash / EasyPaisa adapters behind a common `PaymentProvider` interface.
5. **Dashboards**: student (progress, certificates, wishlist), instructor
   (course management, analytics, student messages), admin (users, courses,
   orders, coupons, SEO settings, activity logs).
6. **Static pages**: About, Contact (with form wired to `ContactMessage`),
   Pricing, FAQ, Privacy Policy, Terms, Disclaimer, Cookie Policy + consent
   banner.
7. **Deployment**: Dockerfile, `docker-compose.yml` for local Postgres,
   Vercel/Netlify config, CI build script.

## Notes on the "100/100/95+" targets

Lighthouse/PageSpeed scores, Core Web Vitals, and full WCAG accessibility
compliance depend on real hosting, a CDN, final images/fonts, and third-party
scripts (AdSense, analytics) actually being present — they can't be
guaranteed by code alone. This scaffold follows the practices that make high
scores achievable (image optimization via `next/image`, font `display: swap`,
reserved ad space to prevent CLS, semantic HTML, focus-visible states,
code-splitting via the App Router) but you'll want to run Lighthouse against
a deployed build and tune from there.
