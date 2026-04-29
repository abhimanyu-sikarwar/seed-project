# seed-project — monorepo

**seed-project** is an AI rounds companion for doctors who work from handwritten case sheets. Two modules share the same scanner: **Case Review** (the daily-rounds hero — turns a photographed progress note into a teacher-style formulation with gaps and a management plan) and **Discharge Summary** (the day the patient goes home — sectioned draft and signed PDF).

Pilot: gastroenterology DM at SGPGI Lucknow.

## Monorepo layout

```
seed-project/
├── apps/
│   ├── wireframe/          # @seed-project/wireframe — Next.js 16 wireframe board (routes / + /sitemap)
│   │   └── app/
│   │       ├── (board)/    # board + sitemap routes
│   │       ├── screens-data.ts   # registry — imports screens from @seed-project/ui
│   │       ├── globals.css       # tailwind v4 @theme + @source directives
│   │       └── layout.tsx        # font loading
│   └── landing/            # @seed-project/landing — Next.js 16 marketing site at example.com
│       └── app/
│           ├── components/sections/   # Hero · Origin · HowItWorks · Styles · Privacy · Pilot · Waitlist · Footer · Nav
│           ├── globals.css            # same tailwind v4 setup; @source points at @seed-project/ui
│           └── page.tsx               # composes all 8 sections
├── packages/
│   └── ui/                 # @seed-project/ui — shared visual primitives + 30 wireframe screens
│       └── src/
│           ├── Card.tsx · Pill.tsx · TabletFrame.tsx        # primitives
│           ├── Nav.tsx · Footer.tsx                         # board chrome
│           ├── ScreensGrid.tsx                              # board layout (takes screens prop)
│           ├── screens/                                     # 30 screen components
│           ├── index.ts                                     # barrel — root exports
│           └── screens/index.ts                             # barrel — `@seed-project/ui/screens`
├── blog/                   # long-form posts
├── docs/                   # handoff docs (design tokens, component library, clinical sign-off…)
├── marketing/              # GTM playbook + agency briefs
├── images/                 # case-sheet source photographs (anonymised)
├── idea.md                 # product concept + decisions
├── plan.md                 # build plan
├── turbo.json              # turbo pipeline
└── package.json            # npm workspaces root
```

Turbo orchestrates builds across workspaces. New apps (mobile, marketing site, API) drop into `apps/`; new shared code (schemas, config, more ui slices) into `packages/`. Both picked up automatically by the workspace globs.

### `@seed-project/ui` exports

```ts
// Primitives + chrome + layout
import { Card, Pill, TabletFrame, Nav, Footer, ScreensGrid } from "@seed-project/ui";
import type { ScreenEntry } from "@seed-project/ui";

// Screen components (subpath — keeps the primitives bundle slim for non-board consumers)
import { HomeHubScreen, FormulationScreen, /* … */ } from "@seed-project/ui/screens";
```

Tailwind v4 sees the package via an `@source "../../../packages/ui/src/**/*.{ts,tsx}"` directive in `apps/wireframe/app/globals.css` — so utility classes used inside the package compile into the consuming app's CSS.

## Run

From the monorepo root:

```bash
npm install        # installs deps across all workspaces, hoists where possible
npm run dev        # turbo starts every workspace that has a dev script
```

| Workspace | Port | URL | Routes |
|---|---|---|---|
| `@seed-project/wireframe` | 3000 | http://localhost:3000 | `/` board · `/sitemap` |
| `@seed-project/landing` | 3001 | http://localhost:3001 | `/` marketing site |

Target one workspace directly:

```bash
npm run dev --workspace=@seed-project/landing
# or
cd apps/landing && npm run dev
```

## Root scripts

| Script | What it does |
|---|---|
| `npm run dev` | `turbo run dev` across all apps |
| `npm run build` | `turbo run build` across all apps |
| `npm run lint` | `turbo run lint` across all apps |
| `npm run deploy:prod` | Build wireframe and start under PM2 with the bundled `ecosystem.config.js` |

## Screens

### Case Review · daily rounds hero (8)

| # | Screen | Stage | Purpose |
|---|---|---|---|
| 00 | Today · Home | Hub | Morning view — today's tagged beds, primary "Refine a case" action, active teaching style |
| CR·A | Teaching Style | Case Review | Pick the voice (Prof. Pramod Garg / SGPGI GEM / GI Onc / neutral SR) |
| CR·1 | History reconstructed | Case Review · 1/5 | HPI table + pain-evolution timeline (Type A → Type B) |
| CR·2 | Examination | Case Review · 2/5 | GPE + per-abdomen + systemic + "what wasn't examined" gaps |
| CR·3 | Investigations read-out | Case Review · 3/5 | Bloods with per-row flags + interpretations; normal amylase trap card |
| CR·4 | Formulation + gaps | Case Review · 4/5 | Working dx + 4-line justification + ranked differential; ask-on-rounds vs order-today |
| CR·5 | Refined dx + plan | Case Review · 5/5 | One-paragraph presentation + principle-based axes |
| CR·Q | Ward questions | Case Review · Q&A | Chat-style ward Q&A tied to open case (EDPAC · ERCP-PEP) |

### Discharge Summary · end-of-admission (22)

| # | Screen | Stage | Purpose |
|---|---|---|---|
| 01 | Onboarding | Entry | Phone-OTP + NMC + DPDP consent |
| 02 | Camera Capture | Capture | In-app camera with corner-align guides |
| 03 | Multi-photo Upload | Capture | Review + re-capture before extraction |
| 04 | AI Processing | Extraction | Live vision-extraction progress |
| 05 | Demographics | Review · 1/8 | Patient + admission metadata |
| 06 | Diagnosis | Review · 2/8 | Primary + secondary + ICD-10 suggestions |
| 07 | Hospital Course | Review · 3/8 | Day-wise timeline |
| 08 | Investigations | Review · 4/8 | Labs trend + imaging + endoscopy |
| 09 | Procedures | Review · 5/8 | UGIE/EVL, paracentesis cards |
| 10 | Discharge Medications | Review · 6/8 | Tabular meds + counselling |
| 11 | Follow-up | Review · 7/8 | 2w / 6w / 3mo visit schedule |
| 12 | Red Flags + Instructions | Review · 8/8 | Return triggers + patient instructions |
| 13 | Bullet ↔ Prose toggle | State | Per-section format switch |
| 14 | Edit Mode | State | Inline bullet editing with autosave |
| 15 | Template Picker | Settings | Gastro / Generic / Hepatology / ICU |
| 16 | PDF Preview | Export | Rendered A4 with SGPGI letterhead |
| 17 | Export & Share | Export | PDF/DOCX · WhatsApp · AirDrop · Email |
| 18 | Recent Drafts | Library | Status-tagged list, retention policy |
| 19 | Settings | Settings | Profile, signature, letterhead, language, privacy |
| 20 | Error · Poor photo | Error | Blur diagnosis + re-capture tips |
| 21 | Error · Extraction failed | Error | Timeout with retry + manual-entry fallback |
| 22 | Subscription | Trial | Solo / Clinic plans with Razorpay |

## Handoff docs (`/docs`)

- `sitemap-and-flow.md` — Mermaid sitemap + per-module flow diagrams · hub tile → destination map
- `design-tokens.md` — Figma ↔ Tailwind parity · governance rules
- `component-library.md` — primitives → composites → screens · RN port plan
- `clinical-signoff.md` — gastroenterology field register · every assertion sourced
- `usability-test.md` — SGPGI pilot protocol · tasks, SUS, safety gates
- `investor-deck.md` — 10-slide narrative · pre-seed ask · unit economics

## Root docs

- [`idea.md`](./idea.md) — product concept, target user, decisions
- [`plan.md`](./plan.md) — wireframe + production build plan, tech stack

## Design system

- **Palette:** paper `#F5F1EA`, ink `#0F3B3A`, teal-700, mint, coral (flag), sage
- **Fonts:** Cabinet Grotesk variable (display + body), JetBrains Mono (labels)
- **Device:** 480 × 730 tablet frame on the board (true target 744 × 1133 iPad Mini portrait)

## Blog

- [`blog/doctors-day-with-seed-project.md`](./blog/doctors-day-with-seed-project.md) — a gastro DM's morning round using the Case Review flow · Ankit, 25 M, 13-year chronic pancreatitis.

## Go-to-market

- [`marketing/gtm-playbook.md`](./marketing/gtm-playbook.md) — positioning · monetisation · commitment ladder · channel map · voice + content cadence · **60-day day-by-day playbook** (Apr 23 → Jun 22) with a next-48-hour action list.

## Stack

- **Monorepo:** Turborepo 2 · npm workspaces · Node 24
- **Wireframe (`apps/wireframe`):** Next.js 16 (Turbopack) · React 19 · Tailwind CSS **v4** (`@theme` + `@source`) · TypeScript 6 · Cabinet Grotesk + JetBrains Mono
- **Shared UI (`packages/ui`):** React 19 · TypeScript 6 · Tailwind utility classes (compiled by consumer)
- Inherits the design DNA of `/Users/abhi/Desktop/ozempic/wireframe` (GLP-Saathi).
