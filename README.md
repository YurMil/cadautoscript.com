# CAD AutoScript

[![Docusaurus](https://img.shields.io/badge/Docusaurus-3.10-green?logo=docusaurus)](https://docusaurus.io/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-Proprietary%20(source--available)-red)](LICENSE)

Engineering documentation portal and browser-based utilities for mechanical design, fabrication, QA workflows, and CAD automation. All tools run client-side in Chromium with WebGL 2 and WebAssembly.

**Live site:** [cadautoscript.com](https://cadautoscript.com)

---

## Table of Contents

- [Quick Start](#quick-start)
- [Utilities Catalog](#utilities-catalog)
- [Mini Games](#mini-games)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Scripts](#scripts)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Serve production build locally
npm run serve
```

---

## Utilities Catalog

### CAD / Geometry Tools

| Utility | Description | Tech |
|---------|-------------|------|
| **Pipe Cutter Visualizer** | Preview saddle intersections, adjust offsets, export DXF templates for CNC plasma/waterjet | WebGL |
| **Cylindrical Shell Rolling** | Calculate roll spacing, bending allowance, developed lengths (EN 13445 / ASME VIII) | Calc |
| **Sheet-Metal Bending Sandbox** | Simulate K-factors, reliefs, bend deductions before CAM | Canvas |
| **Tube Sheet Generator** | Lay out tube sheet hole patterns, export DXF or STEP | Canvas + WASM |
| **WebDXF Editor** | Trim geometry, annotate lengths, resave DXF files in browser | Canvas |
| **WebSTEP Viewer** | Inspect STEP assemblies, isolate parts, measure geometry | WebGL + WASM |

### Instrumentation Configurators

| Utility | Description | Tech |
|---------|-------------|------|
| **Magnetic Level Gauge Configurator** | Configure connections, dimensions, export PDF datasheet (DIN/EN + ASME/ANSI) | React + SVG |
| **Bourdon Gauge Configurator** | Configure pressure gauges with ranges, connections, accessories (EN 837-1/2) | React + SVG |
| **Industrial Thermometer Configurator** | Configure bimetal thermometers: ranges, stems, thermowells (EN 13190) | React + SVG |

### Pressure Vessel Engineering

| Utility | Description | Tech |
|---------|-------------|------|
| **Blind Flange Calculator** | Auto-select PN class, calculate EN 13445-3 thickness with weight estimates | React + Calc |
| **Dished End Calculator** | Size DIN 28011/28013 heads, preview dimensions, add nozzle callouts | SVG + Calc |

### PDF & Document Tools

| Utility | Description | Tech |
|---------|-------------|------|
| **PDF Master** | Reorder, rotate, merge PDF pages locally | PDF toolkit |
| **PDF Batch Signer** | Stamp signatures across multiple PDFs with one placement | PDF-lib + JSZip |
| **PDF Number Extractor** | Extract QA serials, BOM IDs with WASM-powered parsing | WASM |
| **PDF BOM Extractor** | Extract BOM tables from CAD PDFs into CSV | React + PDF.js |

### QR & Traceability

| Utility | Description | Tech |
|---------|-------------|------|
| **QR Master** | Scan QR/barcodes, generate Wi-Fi/link codes, manage history | Camera + QR |
| **3D QR Nameplate Generator** | Model serialized equipment tags with QR codes in 3D | WebGL + QR |

### Reference & Data Tools

| Utility | Description | Tech |
|---------|-------------|------|
| **Interactive Thread Atlas** | Filter ISO, UNC, UNF series; reference drill diameters | Data |
| **Engineering Prompt Catalog** | Browse and export prompt templates for I&C/mechanical workflows | HTML + Chart.js |
| **React Table Editor** | Import, edit, validate CSV/XLSX data in browser | React + XLSX |

### File & Productivity Tools

| Utility | Description | Tech |
|---------|-------------|------|
| **Batch File Renamer** | Bulk rename with find/replace, prefixes, numbering, ZIP export | React |
| **Folder Structure Builder** | Design folder trees, export bash/PowerShell scripts | React + JSZip |
| **Business Calendar Generator** | Generate yearly calendars with holidays, export PDF/PNG | React + PDF |
| **Whisper Transcriber** | Transcribe audio/video or microphone input to text and subtitles, fully on-device | Transformers.js + WASM/WebGPU |

---

## Mini Games

Interactive browser games with engineering themes:

| Game | Description | Tech |
|------|-------------|------|
| **Engineering Blueprint NCR** | Minesweeper-style grid with CAD QA stakes | HTML5 |
| **Flanges Memory Matrix** | Memory game with flange tile patterns | Phaser |
| **Pressure Vessel Tycoon** | Factorio-inspired factory builder for pressure vessels | Phaser + React |
| **Railroad Bottle Smash** | Physics sandbox with glass destruction | Three.js + cannon-es |
| **Eco Sort: Atmospheric** | First-person recycling sorting game | Three.js + Rapier |

---

## Project Structure

```
cadautoscript.com/
├── docs/                        # MDX documentation
│   ├── intro.md                 # Site overview
│   ├── guides/                  # Deployment, npm, package.json guides
│   └── utilities/               # Per-utility documentation pages
├── blog/                        # Technical blog posts (MDX)
├── src/
│   ├── components/              # React components
│   │   ├── Auth/                # Authentication UI
│   │   ├── MiniGames/           # Game components
│   │   ├── Utilities/           # Utility page wrappers
│   │   └── HomepageFeatures/    # Landing page sections
│   ├── contexts/                # React contexts (auth modal)
│   ├── css/                     # Global styles
│   ├── data/                    # Utility & game metadata
│   │   ├── utilities.ts         # Utility catalog definitions
│   │   └── miniGames.ts         # Game catalog definitions
│   ├── features/                # Feature-specific modules
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # External service clients (Supabase)
│   ├── pages/                   # Docusaurus pages
│   │   ├── index.tsx            # Landing page
│   │   ├── utilities/           # Utility page routes
│   │   └── mini-games/          # Game page routes
│   ├── theme/                   # Docusaurus theme overrides
│   └── utils/                   # Helper functions
├── static/
│   ├── utilities/               # Shared utility shell assets (CSS/JS)
│   ├── utility-apps/            # Standalone embedded utility builds
│   ├── mini-games/              # Game static assets
│   ├── img/                     # Images and icons
│   └── vendor/                  # Third-party libraries
├── build/                       # Production output (generated)
├── scripts/                     # Build scripts
│   ├── sitemap-sections.js      # Post-build sitemap generator
│   └── sync-webstep-viewer-embed.js
├── docusaurus.config.ts         # Docusaurus configuration
├── sidebars.ts                  # Documentation sidebar structure
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── vercel.json                  # Optional Vercel-compatible settings
```

---

## Localization

UI strings live in `src/i18n/locales/*.ts` (6 locales: `en`, `ru`, `ua`, `de`,
`es`, `et`). **Rule: never hardcode user-facing strings in components** — add a
key to all six dictionaries and render it with `t('section.key')` from
`useI18n()`.

### How completeness is enforced

`en.ts` exports the `TranslationDict` type, and every other locale is declared
against it (`export const de: TranslationDict = {...}`). A key missing from any
locale is therefore a **type error**: `npm run typecheck` fails locally, and CI
(`.github/workflows/ci.yml`) runs the same check on every PR and push to
`main`, so an incomplete translation cannot be merged.

### Adding or changing a string

1. Add the key and English text to `src/i18n/locales/en.ts` — this updates
   `TranslationDict`, and typecheck now lists every locale still missing it.
2. Add the translated value to the same path in `ru.ts`, `ua.ts`, `de.ts`,
   `es.ts`, and `et.ts`.
3. Render it with `t('section.key')`; placeholders use `{name}` syntax and are
   passed as the second argument: `t('utility.unlockCopy', {name: title})`.
4. Run `npm run typecheck` before pushing.

### Docusaurus-native surfaces

The navbar, footer, docs sidebar, and other theme-owned UI are translated via
JSON in `i18n/<locale>/**.json` instead (regenerate stubs with
`npm run write-translations`). Markdown/MDX content (docs, blog) is localized
by mirroring files under `i18n/<locale>/docusaurus-plugin-content-*/`.

## Technology Stack

### Core Framework

| Technology | Version | Purpose |
|------------|---------|---------|
| [Docusaurus](https://docusaurus.io/) | 3.10.x | Static site generator with MDX support |
| [React](https://react.dev/) | 19.2.1 | UI component library |
| [TypeScript](https://www.typescriptlang.org/) | 5.6 | Type-safe JavaScript |

### Styling

| Technology | Purpose |
|------------|---------|
| [Tailwind CSS](https://tailwindcss.com/) 4.x | Utility-first CSS framework |
| CSS Modules | Scoped component styles |
| [Framer Motion](https://www.framer.com/motion/) | Animation library |

### 3D Graphics & CAD

| Technology | Purpose |
|------------|---------|
| [Three.js](https://threejs.org/) | WebGL 3D rendering |
| [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | React renderer for Three.js |
| [@react-three/drei](https://github.com/pmndrs/drei) | Three.js helpers and abstractions |
| [ReplicAD](https://replicad.xyz/) + OpenCascade.js | CAD kernel for STEP/geometry |

### Physics & Games

| Technology | Purpose |
|------------|---------|
| [Rapier](https://rapier.rs/) (WASM) | Physics engine for 3D games |
| cannon-es | Alternative physics engine |
| Phaser | 2D game framework |

### Document Processing

| Technology | Purpose |
|------------|---------|
| [PDF-lib](https://pdf-lib.js.org/) | PDF creation and modification |
| [PDF.js](https://mozilla.github.io/pdf.js/) | PDF parsing and rendering |
| [jsPDF](https://github.com/parallax/jsPDF) | PDF generation |
| [JSZip](https://stuk.github.io/jszip/) | ZIP file handling |
| [SheetJS (XLSX)](https://sheetjs.com/) | Excel file processing |

### Editor & Code

| Technology | Purpose |
|------------|---------|
| [Monaco Editor](https://microsoft.github.io/monaco-editor/) | VS Code editor component |

### Backend & Analytics

| Technology | Purpose |
|------------|---------|
| [Supabase](https://supabase.com/) | Authentication and database |
| [Vercel Analytics](https://vercel.com/analytics) | Performance monitoring |
| [Vercel Speed Insights](https://vercel.com/docs/speed-insights) | Core Web Vitals tracking |

### State Management

| Technology | Purpose |
|------------|---------|
| [Zustand](https://github.com/pmndrs/zustand) | Lightweight state management |

### Markdown & Content

| Technology | Purpose |
|------------|---------|
| MDX | Markdown with JSX components |
| remark/rehype plugins | Markdown processing |
| Prism | Syntax highlighting |

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server with hot reload |
| `npm run build` | Build production static site to `build/` |
| `npm run serve` | Serve production build locally |
| `npm run clear` | Clear Docusaurus cache |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run lint` | Run ESLint over src, api and scripts |
| `npm run sitemap:sections` | Generate sectioned sitemaps |
| `npm run sync:heat-input-master` | Build and republish the Heat Input Master artifact |
| `npm run sync:webstep-viewer` | Sync WebSTEP viewer embed |
| `npm run sync:whisper-transcriber` | Build and republish the Whisper Transcriber artifact |

---

## Deployment

The site is deployed on [Vercel](https://vercel.com/): every push to `main` triggers a production deployment, and pull requests get preview deployments. CI (`.github/workflows/ci.yml`) runs typecheck, lint and a full build on every PR.

### Manual Deployment

```bash
# Build production bundle
npm run build

# Deploy build/ directory to your hosting platform
```

### Environment Variables

Create `.env.local` for local development:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
AUTH_REDIRECT_URL=http://localhost:3000/auth/callback
```

---

## Contributing

> This is a proprietary, source-available project — see [License](#license).
> By opening a pull request you agree to the contribution terms in
> [LICENSE](LICENSE) (Section 6): you keep your copyright, and you grant the
> owner the right to use and relicense the contribution, including commercially.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m 'Add my feature'`
4. Push to branch: `git push origin feature/my-feature`
5. Open a Pull Request

### Adding a New Utility

Before the steps below, decide *where the code should live* — a standalone
micro-app, an in-repo React component, or (never for new tools) a legacy HTML
page. [`dev-plans/utility-development-workflow.md`](dev-plans/utility-development-workflow.md)
explains the three shapes, when each applies, and why scratch copies of shipped
tools must be deleted rather than kept.

For what a utility must satisfy before it ships — engine tests, published
validation cases, manual checklists for DXF/STEP/PDF handling, and platform
expectations — see the
[Testing and QA strategy](https://cadautoscript.com/docs/guides/testing-and-qa)
([source](docs/guides/testing-and-qa.md)).

1. Add utility metadata to `src/data/utilities.ts`
2. Add the slug and shell config to `src/data/utilityShellPages.tsx`
3. Create page route in `src/pages/utilities/`
4. Add documentation in `docs/utilities/` plus the five `i18n/<locale>/…/utilities/` mirrors, and list it in `sidebars.ts` and `utilities/overview.mdx`
5. Add the catalog name/description to all six `src/i18n/locales/*.ts` dictionaries
6. Place standalone build assets in `static/utility-apps/<slug>/` if needed

### Embedded apps built in their own repository

Utilities too heavy to live in the Docusaurus bundle are built elsewhere and
published here as static artifacts. The Whisper Transcriber is the reference
implementation of that pipeline:

1. Merging application code to `main` in
   [`YurMil/ws-speech-text`](https://github.com/YurMil/ws-speech-text) builds the
   bundle, tests and audits it, and attaches a checksummed archive to a GitHub
   release. (Documentation-only merges there do not release.)
2. That workflow sends a `whisper-transcriber-release` `repository_dispatch` here
   (secret `SITE_DISPATCH_TOKEN`, set in the source repository).
3. `.github/workflows/sync-whisper-transcriber.yml` downloads the archive,
   refuses it unless the SHA-256 matches, republishes
   `static/utility-apps/whisper-transcriber/` via
   `scripts/sync-whisper-transcriber.mjs`, runs typecheck/lint/build, and opens
   a pull request on the rolling `chore/whisper-transcriber-sync` branch —
   updated in place, so successive releases never queue up as separate pull
   requests.

Nothing is deployed without review, and this repository never builds the app or
downloads model weights. The same script publishes from a local checkout during
development (`npm run sync:whisper-transcriber`).

**Repository setting this depends on:** _Settings → Actions → General → Workflow
permissions_ must have **"Allow GitHub Actions to create and approve pull
requests"** enabled, or the sync publishes the branch and then cannot open the
request for it. Optionally add a `SYNC_PR_TOKEN` secret holding a PAT that can
open pull requests — requests opened by the default token do not trigger
`on: pull_request` workflows, so they arrive showing no checks even though the
sync job ran typecheck, lint and the full build before pushing.

### Device capabilities

Device capabilities (camera, microphone) are delegated **per utility** through the
`iframeAllow` field of `UtilityPageConfig`, paired with a path-scoped
`Permissions-Policy` rule in `vercel.json`. Never widen the global policy: the
site default stays `microphone=()`, and only the routes of the utility that
needs a device relax it. See `whisper-transcriber` for the reference wiring.

---

## License

**This project is proprietary and source-available. It is not open source.**
Copyright (c) 2026 Yurii Milienin. All rights reserved. The full terms are in
[LICENSE](LICENSE); in short:

- **Allowed:** reading the code here, and using the tools on
  [cadautoscript.com](https://cadautoscript.com).
- **Not allowed without written permission:** copying, redistributing, hosting
  or modifying the code or content, and competing products built from them.
- **Engines are binary-only.** The compiled applications under
  `static/utility-apps/` — in particular the WebAssembly CAD parsing and
  rendering engines of WebSTEP Viewer — may not be downloaded, extracted,
  embedded, hot-linked or reverse engineered. Their source is not in this
  repository.
- **No AI training or automated reuse.** The code, content and binaries may not
  be used to train or ground machine-learning models, and may not be copied or
  reimplemented by crawlers, coding assistants or autonomous agents. Rights are
  reserved for text and data mining (EU Directive 2019/790, Art. 4); the site
  states this in `robots.txt`, `/.well-known/tdmrep.json` and its response
  headers.
- **Third-party software keeps its own license.** Open CASCADE Technology is
  used under LGPL 2.1 with the Open CASCADE exception; notices ship with the
  applications that distribute it (for example
  [`THIRD_PARTY_NOTICES.txt`](static/utility-apps/webstep-viewer/THIRD_PARTY_NOTICES.txt)).

Commercial licensing, embedding and OEM use of the engines are available by
separate agreement — see Section 7 of [LICENSE](LICENSE).
