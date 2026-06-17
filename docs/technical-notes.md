# Technical Notes

## Frontend Architecture

MeetMind AI uses a layered component architecture optimized for a marketing website with reusable product UI mockups.

```
components/
├── layout/       Navbar, Footer
├── sections/     Page-level marketing blocks
├── meeting/      Product-specific UI cards
└── ui/           Generic design system primitives
```

## App Routing

Next.js App Router pages:

| Route | File | Purpose |
|-------|------|---------|
| `/` | `app/page.tsx` | Home — all marketing sections |
| `/features` | `app/features/page.tsx` | Feature deep-dive |
| `/pricing` | `app/pricing/page.tsx` | Pricing + comparison table |
| `/security` | `app/security/page.tsx` | Trust and compliance |
| `/contact` | `app/contact/page.tsx` | Demo request form |

Root layout (`app/layout.tsx`) wraps all pages with Navbar, Footer, fonts, and metadata.

## Data Structure

Content is stored in typed static files:

```
data/
├── features.ts        Product feature definitions
├── transcript.ts      Meeting transcript mock data
├── summary.ts         AI summary mock data
├── action-items.ts    Action item mock data
├── integrations.ts    Integration catalog
├── security.ts        Security/trust points
├── pricing.ts         Pricing plan definitions
├── testimonials.ts    Customer testimonials
└── faqs.ts            FAQ questions and answers
```

Each file exports typed interfaces and arrays consumed by section and meeting components.

## Meeting UI Components

| Component | Purpose |
|-----------|---------|
| `TranscriptCard` | Animated live transcript with speaker diarization |
| `SummaryCard` | AI summary with shimmer loading and section reveal |
| `ActionItemCard` | Task card with owner, priority, status |
| `IntegrationCard` | Integration tile with category badge |
| `SecurityFeature` | Security point with icon and badge |
| `PricingCard` | Pricing tier with feature list and CTA |

## Styling

- **Tailwind CSS v4** with `@theme` tokens in `app/globals.css`
- **Plus Jakarta Sans** via `next/font/google`
- Custom utilities: `.glass`, `.gradient-btn`, `.gradient-text`, `.shadow-card`, `.shimmer`
- Color palette: navy `#0f172a`, blue `#0369a1`, violet `#8b5cf6`, cyan `#0ea5e9`
- `tailwind.config.ts` documents theme for tooling compatibility

## Animations

Framer Motion used sparingly for:

- Hero staggered entrance (`staggerChildren: 0.08`)
- Section reveal on scroll (`whileInView`, `viewport: { once: true }`)
- Transcript line-by-line appearance
- Summary shimmer → content transition
- FAQ accordion height animation
- Pricing card hover lift (`whileHover: { y: -6 }`)

All animations respect performance — transform and opacity only, no layout thrashing.

## Responsiveness

- Mobile-first breakpoints: base → `sm` (640px) → `md` (768px) → `lg` (1024px)
- Sticky mobile navigation with hamburger menu
- Grid layouts collapse to single column on mobile
- Touch-friendly form inputs (min 44px height)
- Readable typography at 16px base on mobile

## Deployment

Deployed on Vercel with default Next.js settings.

**Production URL:** [https://ai-meeting-assistant-website.vercel.app/](https://ai-meeting-assistant-website.vercel.app/)

See [architecture/deployment.md](../architecture/deployment.md) for the full deployment workflow.
