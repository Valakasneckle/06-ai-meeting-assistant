# System Overview

MeetMind AI is a static marketing website for a fictional AI meeting assistant SaaS product. It presents product value, builds trust, and drives conversions through a multi-page Next.js application deployed on Vercel.

## Architecture Diagram

```mermaid
flowchart TD
    Visitor[Visitor] --> Website[MeetMind AI Website]
    Website --> HomePage[Home Page]
    Website --> FeaturesPage[Features Page]
    Website --> PricingPage[Pricing Page]
    Website --> SecurityPage[Security Page]
    Website --> ContactPage[Contact Page]

    HomePage --> Hero[Hero]
    HomePage --> TranscriptPreview[Transcript Preview]
    HomePage --> SummaryPreview[Summary Preview]
    HomePage --> ActionItems[Action Items]
    HomePage --> Integrations[Integrations]
    HomePage --> Security[Security]
    HomePage --> Pricing[Pricing]
    HomePage --> CTA[CTA]

    ContactPage --> DemoForm[Demo Request Form]
    DemoForm --> FutureCRM[Future CRM Integration]
    DemoForm --> FutureEmail[Future Email Notification]
```

## Explanation

Visitors arrive at the MeetMind AI website through direct links, search, or portfolio referrals. The home page is the primary conversion surface — it walks visitors through the meeting workflow (transcript → summary → action items) before presenting integrations, features, security, pricing, and testimonials.

Secondary pages (`/features`, `/pricing`, `/security`) provide deeper information for evaluators who need more detail before requesting a demo. The contact page captures demo requests through a UI-only form, designed for future integration with CRM and email notification systems.

All pages share a common layout (Navbar + Footer) and pull content from static data files, keeping the architecture simple and maintainable.

**Live demo:** [https://ai-meeting-assistant-website.vercel.app/](https://ai-meeting-assistant-website.vercel.app/)
