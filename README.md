# me2

Personal website of Muhammad Rayhan Hamada Budiman — a static Astro site with a home page, projects, tools, donation channels, and an installer endpoint for omp.

## Getting Started

```bash
pnpm install
pnpm dev
```

The development server runs at `http://localhost:3000`.

## Building For Production

```bash
pnpm build
pnpm preview
```

`pnpm build` produces a fully static site in `dist/`.

## Testing

This project uses the Vite+ test runner (Vitest) for tests:

```bash
pnpm test
```

## Linting, Formatting & Type Checking

This project uses Vite+ (Oxlint for linting, Oxfmt for formatting, tsrs for type checking) configured in `vite.config.ts`:

```bash
pnpm check   # vp check: format, lint and type-check
pnpm fix     # vp check --fix: auto-fix formatting and safe lint issues
```

## Deployment

Pushes to `main` deploy the static `dist/` directory to Cloudflare Workers as an assets-only Worker using the Cloudflare CLI (`cf`). Deployment needs the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

```bash
pnpm build
pnpm deploy
```

## Project Structure

- `src/pages/` — static Astro pages and build-time endpoints (`install`, `sitemap.xml`)
- `src/layouts/BaseLayout.astro` — shared document shell and head tags
- `src/data/site.json` — all editable site content and configuration
- `src/lib/constants.ts` — validated typed exports built from `site.json`
- `src/lib/seo.ts` — metadata, structured data, sitemap and robots helpers
- `src/styles.css` — Tailwind CSS styles
- `src/scripts/omp-debian.sh` — the omp installer served at `/install`
- `public/` — static assets and Cloudflare `_headers`
- `CONTEXT.md`, `docs/agents/` — domain glossary and agent documentation
