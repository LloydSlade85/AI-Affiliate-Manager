# Aff-Starter AI Affiliate Manager

Interactive walkthrough of the AI Affiliate Manager: 15 scenarios on desktop and in a 390px mobile frame, plus the knowledge base, specification, launch plan and reference data.

SpinVault Casino and the affiliates in the scenarios are sample records.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (http://localhost:5173).

```bash
npm run build
```

`npm run build` typechecks, then writes the production bundle to `dist/`. The Vite base path is `/AI-Affiliate-Manager/` so the production build loads on the GitHub project site.

## GitHub Pages

The live site is published by `.github/workflows/pages.yml` on every push to `main`.

https://lloydslade85.github.io/AI-Affiliate-Manager/

Publishing uses `.github/workflows/pages.yml`. The built site is also on the `gh-pages` branch. GitHub Pages has to be switched on once in the repository settings (Settings → Pages → GitHub Actions, or the `gh-pages` branch) before that URL serves the app.

The interface uses the Aff-Starter mark from aff-starter.com (`/img/mockup/logo.png`) and the site’s colours and type: ink `#19384c`, teal `#18aeae`, orange `#f14902`, paper `#fbfbfa`, Space Grotesk for headings, Inter for text, IBM Plex Mono for labels. Dark mode uses the same ink as the background. The public site does not publish a dark theme.

## What’s inside

- **Scenarios** cover brand onboarding, affiliate intake, outreach, matching, negotiation, proposals, pending deals, go-live, weekly numbers, payments, calls, escalation, the AM copilot, knowledge gaps, and profile edits.
- **Desktop / Mobile** switches the preview. Mobile uses a 390px phone frame.
- **Explanations** sit beside the mock and link into the docs.
- **Docs & Brain** renders the knowledge base (01–19), the specification (including decisions D1–D30 and acceptance tests 1–68), the pre-OS launch plan, the streamer deal models, and the GEO taxonomy.
