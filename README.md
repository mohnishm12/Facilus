# Facilus — Facility Management Website

A production-grade, enterprise marketing website for **Facilus Facility Management** (Bengaluru) — a technology-driven, ISO-certified integrated facility management company.

Built as a complete redesign inspired by the design philosophy of Apple, Linear, Stripe and Vercel: minimalist, editorial, with restrained neomorphic detail. The full colour system and brand identity are derived from the Facilus logo.

## Tech stack

- **Next.js 16** (App Router, React 19, Server Components)
- **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-first `@theme` design tokens)
- **Framer Motion** (subtle, reduced-motion-aware animation)
- **React Hook Form + Zod** (typed, validated forms)
- **Radix UI** primitives (accordion, dialog, label)
- **lucide-react** icons · **next/image** · **next/font** (Fraunces + Inter)

## Design system

The editorial-hybrid palette, typography, spacing, elevation and neomorphism utilities live in [`src/app/globals.css`](src/app/globals.css). Reusable primitives are in [`src/components/ui`](src/components/ui), composable page sections in [`src/components/sections`](src/components/sections).

- **Surfaces:** warm cream + paper white
- **Typography / primary:** deep forest green (`Fraunces` display + `Inter` body)
- **Accents:** logo-derived royal blue + teal wave
- **Semantics:** success / warning / error / info

## Project structure

```
src/
  app/            App Router pages, routes, sitemap, robots, OG image, API
  components/
    ui/           Button, Card, Badge, Input, Accordion, Section, Container…
    sections/     Hero, ServicesGrid, Timeline, Stats, Testimonials, FAQ, CTA…
    layout/       Header (mega-menu + mobile sheet), Footer, WhatsApp float
    forms/        Contact, Careers, Newsletter (RHF + Zod)
    motion/       Reveal / Stagger (Framer Motion)
    seo/          JSON-LD renderer
  data/           Services, industries, testimonials, company, posts, nav, FAQs
  lib/            site config, SEO/schema builders, validators, utils, icons
```

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build
pnpm start        # serve production build
pnpm lint         # ESLint (zero warnings)
pnpm typecheck    # tsc --noEmit
```

## Environment

All variables are optional — see [`.env.example`](.env.example). Forms work out of the box (validated + logged); add `RESEND_API_KEY` to enable real email delivery.

## SEO

Dynamic Metadata API, canonical URLs, Open Graph + Twitter cards, a generated OG image, `sitemap.xml`, `robots.txt`, and JSON-LD for Organization, LocalBusiness, Service, Article, FAQ and Breadcrumb.

## Deployment

Optimised for Vercel — zero-config. Push or run `vercel --prod`.
