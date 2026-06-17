# MeetMind AI — AI Meeting Assistant Website

A premium AI meeting assistant SaaS website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

**Live demo:** [https://ai-meeting-assistant-website.vercel.app/](https://ai-meeting-assistant-website.vercel.app/)

---

## Live Demo

Experience the full website at:

**[https://ai-meeting-assistant-website.vercel.app/](https://ai-meeting-assistant-website.vercel.app/)**

---

## Screenshots

Add the following screenshots to the `screenshots/` directory:

| File | Description |
|------|-------------|
| [./screenshots/01-home-desktop.png](./screenshots/01-home-desktop.png) | Home page — desktop |
| [./screenshots/02-home-mobile.png](./screenshots/02-home-mobile.png) | Home page — mobile |
| [./screenshots/03-transcript-preview.png](./screenshots/03-transcript-preview.png) | Transcript preview section |
| [./screenshots/04-summary-preview.png](./screenshots/04-summary-preview.png) | AI summary preview section |
| [./screenshots/05-integrations-section.png](./screenshots/05-integrations-section.png) | Integrations grid |
| [./screenshots/06-pricing-page.png](./screenshots/06-pricing-page.png) | Pricing page |
| [./screenshots/07-lighthouse.png](./screenshots/07-lighthouse.png) | Lighthouse performance score |

> Screenshot files are not included in the repository. Capture them from the live demo and add them locally.

---

## Project Overview

MeetMind AI is a fictional AI meeting assistant SaaS product website designed to turn conversations into summaries, action items, decisions, and searchable team knowledge.

The site demonstrates how a modern AI productivity company can communicate product value, build trust, and drive conversions through a polished multi-page marketing experience.

---

## Business Goal

The website helps an AI productivity SaaS company:

- Explain the product clearly within seconds of landing
- Show meeting summary and follow-up value through interactive mockups
- Build trust with security, compliance, and integration messaging
- Convert visitors into free trial users or demo requests

---

## Key Features

- Premium AI SaaS landing page with conversion-focused hero
- Meeting transcript preview with speaker labels and highlights
- AI summary preview with decisions, risks, and next steps
- Interactive action item cards with owner, priority, and status
- Integrations section (Zoom, Google Meet, Teams, Slack, Notion, Calendar)
- Security and trust page with compliance badges
- Pricing page with monthly/annual toggle and comparison table
- Contact/demo request form
- Responsive desktop and mobile layout
- Reusable component architecture (layout, sections, meeting, ui)
- Static data files for content management
- Subtle Framer Motion animations

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Next.js](https://nextjs.org/) | App Router, SSR, static generation |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe components and data |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling with design tokens |
| [Framer Motion](https://www.framer.com/motion/) | Subtle scroll and interaction animations |
| [Lucide React](https://lucide.dev/) | Consistent SVG icon system |
| [Vercel](https://vercel.com/) | Production deployment |

---

## Architecture

| Document | Description |
|----------|-------------|
| [architecture/system-overview.md](./architecture/system-overview.md) | High-level system diagram and page flow |
| [architecture/component-structure.md](./architecture/component-structure.md) | Component hierarchy and directory map |
| [architecture/user-flow.md](./architecture/user-flow.md) | Visitor conversion flow |
| [architecture/deployment.md](./architecture/deployment.md) | Build and deploy workflow |

---

## What This Project Demonstrates

- AI SaaS product website development
- Productivity product positioning and messaging
- Meeting workflow UI design (transcript → summary → action items)
- Responsive UI implementation (mobile-first)
- Reusable component architecture with clear separation of concerns
- Product-focused design thinking for B2B audiences
- Conversion-oriented page structure with repeated CTAs
- Frontend architecture suitable for real client projects

---

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm (recommended) or npm

### Installation

```bash
git clone https://github.com/Valakasneckle/06-ai-meeting-assistant.git
cd 06-ai-meeting-assistant
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Build

```bash
pnpm build
pnpm start
```

---

## Project Structure

```
06-ai-meeting-assistant/
├── app/                    Next.js App Router pages
├── components/
│   ├── layout/             Navbar, Footer
│   ├── sections/           Marketing section blocks
│   ├── meeting/            Product UI components
│   └── ui/                 Design system primitives
├── data/                   Static content (features, pricing, FAQs, etc.)
├── docs/                   Case study and technical documentation
├── architecture/           System diagrams and deployment guides
├── screenshots/            Portfolio screenshots (add locally)
├── lib/                    Utilities (cn helper)
└── public/                 Static assets
```

---

## Future Improvements

- Add real signup flow
- Add demo booking integration
- Add authentication
- Add meeting upload flow
- Add transcript processing backend
- Add AI summary generation
- Add CRM integration
- Add analytics tracking
- Add billing integration
- Add workspace/team management

See [docs/improvements.md](./docs/improvements.md) for the full roadmap.

---

## Case Study

Read the full business case study: [docs/case-study.md](./docs/case-study.md)

Additional documentation:

- [docs/features.md](./docs/features.md) — Product and UI features
- [docs/technical-notes.md](./docs/technical-notes.md) — Frontend architecture details
- [docs/improvements.md](./docs/improvements.md) — Future product and technical roadmap

---

## License

MIT — see [LICENSE](./LICENSE).
