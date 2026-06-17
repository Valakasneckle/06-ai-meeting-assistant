# Deployment

## Deployment Pipeline

```mermaid
flowchart LR
    LocalDev[Local Development] --> GitCommit[Git Commit]
    GitCommit --> PushGitHub[Push to GitHub]
    PushGitHub --> VercelImport[Vercel Import]
    VercelImport --> ProductionDeploy[Production Deployment]
    ProductionDeploy --> LiveURL[Live Demo URL]
```

**Live demo:** [https://ai-meeting-assistant-website.vercel.app/](https://ai-meeting-assistant-website.vercel.app/)

## Deployment Steps

1. **Build locally** — verify the production build succeeds:
   ```bash
   pnpm build
   ```

2. **Push to GitHub** — commit and push to the repository:
   ```bash
   git add .
   git commit -m "feat: build AI meeting assistant website and portfolio documentation"
   git push -u origin main
   ```

3. **Import into Vercel** — connect the GitHub repository at [vercel.com/new](https://vercel.com/new)

4. **Deploy** — use default Next.js settings (framework preset: Next.js, build command: `next build`, output: `.next`)

5. **Copy production URL** — after deployment, copy the Vercel production URL

6. **Update configuration** — set the live URL in:
   - `README.md` (Live Demo section)
   - `.env.example` (`NEXT_PUBLIC_SITE_URL`)
   - GitHub repository About section (Website field)

7. **Portfolio distribution** — add the live URL to:
   - GitHub repository About section
   - LinkedIn profile featured section
   - Personal portfolio hub

## Environment Variables

| Variable | Value | Purpose |
|----------|-------|---------|
| `NEXT_PUBLIC_SITE_URL` | `https://ai-meeting-assistant-website.vercel.app/` | Site metadata and Open Graph URLs |

Copy `.env.example` to `.env.local` for local development:

```bash
cp .env.example .env.local
```

## Repository

- **GitHub:** [https://github.com/Valakasneckle/06-ai-meeting-assistant](https://github.com/Valakasneckle/06-ai-meeting-assistant)
- **Owner:** Valakasneckle
