# perf-hunt

A small Astro static site showcasing the performance-engineering pull requests that **sleepingeight** has contributed to open-source projects. In the spirit of [ossperf.com](https://ossperf.com): a quiet hero, six measured highlight cards, project tabs, and a compact list of pull requests.

Only performance-motivated upstream pull requests appear on the site. All content is generated from one hand-edited data file; there is no runtime API, no database, and no external CDN.

## Local development

Requires Node 20+ (tested on Node 26).

```bash
npm install
npm run dev       # local dev server
npm run build     # astro check && astro build, outputs dist/
npm run preview   # serve the built site locally
```

## Adding performance PRs

Edit [`src/data/contributions.ts`](src/data/contributions.ts). Each entry is one upstream performance PR:

```ts
{
  project: "simdutf",
  repo: "simdutf/simdutf",
  prNumber: 1158,
  title: "arm64: encode base64 lines without memmove",
  url: "https://github.com/simdutf/simdutf/pull/1158",
  win: "13.77 → 24.08 GB/s · +74.9%",
  delta: "+74.9%",
  maxLabel: "base64 encode with lines",
  reading: "13.77 → 24.08 GB/s",
  status: "merged", // "merged" | "open" | "closed"
  date: "2026-12-15",
  featured: true, // optional: selects one of the six highlight cards
}
```

- Entries render in the order listed; `featured` entries become the highlight cards in the same order.
- `project` is the short display label used for tabs and row metadata; `repo` is the full `owner/name` repository.
- `delta` and `reading` appear on the highlight card; `win` is the compact before → after · delta summary in the list.
- Project counts, merged/open/closed totals, repository counts, and project pages are all derived automatically.

## Project structure

```
public/                 favicon and self-hosted fonts (WOFF2 + OFL texts)
src/
  components/           Header, Hero, Highlights, ProjectTabs, ContribRow, Footer, InfinityMark
  data/contributions.ts curated performance PR entries (the only content file)
  layouts/Layout.astro  html head, meta tags, header, main slot, footer
  lib/contributions.ts  stats, project grouping, highlights, formatting helpers
  pages/
    index.astro         all PRs + highlights
    [project].astro     static per-project pages (e.g. /simdutf/)
  styles/global.css     theme tokens, layout, responsive and reduced-motion rules
astro.config.mjs        site URL, static output
```

## Deploy

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site with `npm ci` and `npm run build` and deploys `dist/` to GitHub Pages on pushes to `main` (or manually via **workflow_dispatch**).

1. `site` and `base` in [`astro.config.mjs`](astro.config.mjs) target GitHub Pages at `https://sleepingeight.github.io/perf-hunt/`. Change them if you host the site elsewhere.
2. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
3. Push to `main`.

## Fonts and licensing

Fraunces, Schibsted Grotesk and Spline Sans Mono are self-hosted under the SIL Open Font License. License texts live in [`public/fonts/`](public/fonts/).
