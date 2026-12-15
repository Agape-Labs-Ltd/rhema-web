# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

`rhema-web` is the public web presence for **Rhema** (Flutter Scripture memorization app by Agape Labs Ltd). It hosts the marketing landing page and the privacy and terms pages. (A Bible trivia quiz at `/quiz` was removed on 15 Dec 2026; `/quiz` now redirects home.) Deployed to GitHub Pages at `rhema-app.com` (see `CNAME`).

The project was bootstrapped with Lovable (`https://lovable.dev/projects/ab52e3df-df92-4b55-ac81-4ed38496e345`). Changes pushed to `main` sync back to Lovable, and edits made in Lovable auto-commit here — expect commits from the Lovable bot and don't be surprised by `lovable-tagger` in devDependencies (Vite plugin active only in `development` mode).

## Commands

```bash
npm install          # install deps (npm is used in CI; bun.lockb is also present but CI uses package-lock.json)
npm run dev          # Vite dev server on http://localhost:8080 (host "::", not the default 5173)
npm run build        # production build → dist/
npm run build:dev    # build with development mode (keeps lovable-tagger output)
npm run lint         # eslint . — note: @typescript-eslint/no-unused-vars is disabled
npm run preview      # preview the production build
```

There are no automated tests in this repo — verify changes by running the dev server and exercising the UI.

## Architecture

### Routing & entrypoint
- `src/main.tsx` → `src/App.tsx` mounts `BrowserRouter` around `AppRoutes`: `/` (`Index` → `LandingB`), `/get` (store redirect), `/privacy`, `/terms` (also at `.html`), `/quiz` (redirects home) and a catch-all `NotFound`. A `ScrollToTop` component resets scroll on route change.
- Path alias: `@/*` resolves to `src/*` (see `vite.config.ts` + `tsconfig.json`). shadcn aliases in `components.json` (`@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`).
- UI primitives under `src/components/ui/` are the standard shadcn/ui set — prefer extending these over adding new primitives.

### Landing page
`src/components/landing/LandingB.tsx` ("Landing B" on the Rhema · Web design canvas) with its sections in `src/components/landing/`; styles are scoped under `.lb` in `landing.css`. The hero's App Store rating comes from `src/app-store-rating.json`, which `scripts/fetch-rating.mjs` refreshes from Apple at the start of every build.

### Styling
Tailwind with a custom theme in `tailwind.config.ts`:
- Fonts: Noto Sans / Noto Serif loaded from Google Fonts in `index.html`.
- Custom color tokens use HSL CSS variables (`--brand-*`, `--teal-*`, `--sacred-text`) defined in `src/index.css` — use the token classes (`bg-brand-primary`, `text-teal-dark`, etc.) rather than raw hex.
- Custom animations: `fade-in`, `scale-in`, `slide-up`, `teal-glow`, `float`, plus gradient utilities `bg-gradient-divine/spiritual/peaceful`.

## Deployment

GitHub Actions workflow `.github/workflows/deploy.yml` runs on push to `main`/`master`:
1. `npm ci` → `npm run build`, which runs three steps: the client build, an SSR build of `src/entry-server.tsx` into `dist-ssr/`, then `scripts/prerender.mjs`.
2. The prerender writes static HTML for each public page in `src/seo.ts` (`PAGES`): `dist/index.html` (with JSON-LD), `dist/privacy.html`, `dist/terms.html`. GitHub Pages serves `/privacy` from `privacy.html` with a 200, which the Google Play crawler needs. `/get/index.html` and `404.html` are empty shells marked noindex. It also writes `sitemap.xml`.
3. Copies `CNAME`, touches `dist/.nojekyll`, publishes to the `gh-pages` branch with `force_orphan: true`.

`src/main.tsx` hydrates when the page arrived pre-rendered and renders fresh otherwise. **To add a public page:** add the route in `AppRoutes` (`App.tsx`) and an entry in `PAGES` (`src/seo.ts`); the prerender, sitemap and per-page title/canonical follow. Components must render on the server without touching `window`/`document`/`navigator` outside effects, and their first render must match on server and client (no `Math.random()`/`Date.now()` in render) or hydration fails. The landing FAQ (`FAQ` in `src/seo.ts`) feeds both the visible section and the FAQPage structured data, so keep them as one list. `public/llms.txt` is the summary for AI assistants: update it when the product facts change.

## Gotchas

- **Dev server port is 8080**, not Vite's default 5173 (`vite.config.ts`). Scripts/bookmarks that assume 5173 won't work.
- **Two lockfiles exist** (`package-lock.json` and `bun.lockb`). CI uses npm — prefer `npm install` to avoid drift. Only fall back to bun if the user explicitly asks.
- Root catch-all route `*` serves `NotFound`; GitHub Pages serves the empty-shell `404.html` for unknown paths, which renders the route client-side.
