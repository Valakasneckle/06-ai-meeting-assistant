# Component Structure

## Component Hierarchy

```mermaid
flowchart TD
    AppLayout[App Layout] --> Navbar[Navbar]
    AppLayout --> PageContent[Page Content]
    AppLayout --> Footer[Footer]

    PageContent --> Hero[Hero]
    PageContent --> TranscriptPreview[TranscriptPreview]
    PageContent --> SummaryPreview[SummaryPreview]
    PageContent --> ActionItems[ActionItems]
    PageContent --> Integrations[Integrations]
    PageContent --> Features[Features]
    PageContent --> Security[Security]
    PageContent --> Pricing[Pricing]
    PageContent --> Testimonials[Testimonials]
    PageContent --> FAQ[FAQ]
    PageContent --> CTA[CTA]

    TranscriptPreview --> TranscriptCard[TranscriptCard]
    SummaryPreview --> SummaryCard[SummaryCard]
    ActionItems --> ActionItemCard[ActionItemCard]
    Integrations --> IntegrationCard[IntegrationCard]
    Security --> SecurityFeature[SecurityFeature]
    Pricing --> PricingCard[PricingCard]

    SharedUI[Shared UI] --> Button[Button]
    SharedUI --> Card[Card]
    SharedUI --> Badge[Badge]
    SharedUI --> Section[Section]
    SharedUI --> Input[Input]
    SharedUI --> Textarea[Textarea]
```

## Explanation

The component tree follows a four-layer architecture:

1. **Layout** — `Navbar` and `Footer` wrap every page via `app/layout.tsx`
2. **Sections** — marketing blocks composed on the home page and reused partially on sub-pages
3. **Meeting** — product-specific UI cards that render data from `data/` files
4. **UI** — generic design system primitives used across all layers

Section components import meeting components and UI primitives. Data flows one-way: `data/*.ts` → meeting components → section components → pages. No global state management is needed for a static marketing site.

## Directory Map

```
components/
├── layout/
│   ├── Navbar.tsx
│   └── Footer.tsx
├── sections/
│   ├── Hero.tsx
│   ├── TranscriptPreview.tsx
│   ├── SummaryPreview.tsx
│   ├── ActionItems.tsx
│   ├── Integrations.tsx
│   ├── Features.tsx
│   ├── Security.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   └── CTA.tsx
├── meeting/
│   ├── TranscriptCard.tsx
│   ├── SummaryCard.tsx
│   ├── ActionItemCard.tsx
│   ├── IntegrationCard.tsx
│   ├── SecurityFeature.tsx
│   └── PricingCard.tsx
└── ui/
    ├── Button.tsx
    ├── Card.tsx
    ├── Badge.tsx
    ├── Section.tsx
    ├── Input.tsx
    └── Textarea.tsx
```
