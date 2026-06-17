# Features Documentation

## Product Features

- AI meeting summaries with structured output
- Action item extraction with owner and due date
- Speaker-aware transcripts with timestamps
- Searchable meeting library (positioned)
- Team collaboration workflows
- Calendar integrations
- Decision tracking over time
- Secure workspace controls

## Meeting Workflow Features

### Transcript Preview

Animated meeting transcript mockup showing:

- Speaker names and avatar initials
- Timestamps per line
- Highlighted key discussion points
- Meeting metadata (title, duration, participants)
- Live recording indicator

### AI Summary Preview

Structured summary card including:

- Short executive summary
- Key decisions
- Risks and blockers
- Next steps with owners
- Shimmer loading → content reveal animation

### Action Item Extraction

Interactive action item cards with:

- Task description
- Assigned owner
- Due date
- Priority level (high, medium, low)
- Status (todo, in progress, done)
- Click-to-toggle completion

## Integration Features

Supported integrations (via `data/integrations.ts`):

| Integration | Category |
|-------------|----------|
| Zoom | Video |
| Google Meet | Video |
| Microsoft Teams | Video |
| Slack | Communication |
| Notion | Productivity |
| Google Calendar | Calendar |

## Security Features

- Encrypted meeting data (TLS 1.3, AES-256)
- Role-based access control
- Secure workspace isolation
- Privacy-focused design (no training on customer data)
- Enterprise-ready controls (SSO, data residency)
- Audit-friendly workflows

Dedicated `/security` page with expanded trust documentation.

## UI Features

- Premium B2B SaaS landing page design
- Glassmorphism sticky navigation
- Bento-style feature grid
- Pricing cards with monthly/annual toggle
- Testimonials section with metrics
- FAQ accordion with animated expand/collapse
- Contact/demo request form
- Responsive mobile-first layout

## Developer Features

- Reusable component architecture (`layout/`, `sections/`, `meeting/`, `ui/`)
- Static data files for content management
- TypeScript interfaces for all data models
- Framer Motion animations with `whileInView` and spring physics
- Tailwind CSS design tokens in `globals.css`
- `cn()` utility for className merging
- Next.js App Router with static page generation
