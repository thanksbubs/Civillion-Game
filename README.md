# Civillion

**Name the rarest right answer.** A daily "Name a ___" challenge for civil engineers: students studying for the FE Civil exam, and practicing EITs, PEs and contractors who want a five-minute daily game.

Seven prompts, 25 seconds each, one answer per prompt. Any valid answer scores, and rarer answers score more:

| Engineering Student | Overdesigned | Engineer in Training | Mid-Level Engineer | Professional Engineer | Principal Engineer |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 15 | 30 | 60 | 85 | 100 |

Every point adds 4 ft to your tower, which climbs past real landmarks (heights checked against CTBUH).

**Modes**
- **Daily**: numbered, the same seven prompts for everyone, one scored attempt, server-scored. Daily, all-time and streak leaderboards, plus private groups with a join code.
- **Practice**: pick topics (remembered); works offline.
- **FE Exam**: prompts drawn by the NCEES FE Civil knowledge-area weights, with a weak-areas report.
- **Hard Hat Party**: last engineer standing. Same-screen pass-the-device, or online with a 4-letter room code.

Play as a guest; sign in (email link, password or Google) to keep streaks across devices and appear on leaderboards. Share your result as spoiler-free emoji squares.

Content: **361 prompts, 12,794 answers across 18 topics**, each topic reviewed by a skeptical-PE pass (see `CONTENT_REPORT.md` and `content/review/`).

## Quick start

Needs Node 20+.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:5173. Without Supabase variables the app runs fully on its own: practice, FE mode and same-screen party work; the daily plays locally and is marked unranked; accounts, leaderboards and online party rooms are hidden or explain that they need the server.

To run against a backend, copy `.env.example` to `.env.local` and fill it in (see [Environment variables](#environment-variables)), or run the local backend described under [Testing](#testing).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Build content, start the Vite dev server |
| `npm run build` | Build content, typecheck, production build into `dist/` |
| `npm run preview` | Serve `dist/` on port 4173 |
| `npm run build:demo` | Self-contained offline demo in `dist-demo/` (relative paths, in-memory routing, no service worker) for static hosts without SPA rewrites; no backend |
| `npm run size` | Bundle-size budget (initial JS ≤ 130 KB gz, CSS ≤ 15 KB, any lazy chunk ≤ 70 KB); run after `build` |
| `npm test` | Unit tests (Vitest): engine, matcher sweeps, schedule, server logic, migrations + RLS on PGlite, party controller |
| `npm run e2e` | Playwright against the built app (desktop + phone): rounds, offline practice, a11y (axe, light + dark), keyboard-only play, same-screen party |
| `npm run test:stack` | HTTP tests against the local backend |
| `npm run e2e:backend` | Playwright against the local backend: server-scored daily, accounts, leaderboards, groups, 3-player online party |
| `npm run content:validate` | Validate every topic file |
| `npm run content:build` | Build `public/content/*.json`, the prompt index and the Edge Function copies |
| `npm run content:report` | Regenerate `CONTENT_REPORT.md` |
| `npm run content:sweep` | Run ~230 common/generic words against every prompt and report accidental matches |
| `npm run stack` | Start the local backend on port 54321 |
| `npm run functions:deploy` | Deploy the Edge Functions (see `DEPLOY.md`) |
| `npm run ci` | Everything CI runs, in order |

## Environment variables

**Web app** (`.env.local`, or Vercel → Settings → Environment Variables). All of these are public; they ship in the browser bundle.

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL. Blank = offline build. |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/publishable key. |
| `VITE_DAILY_EPOCH` | Date of Daily #1 (YYYY-MM-DD, America/New_York). Must match `DAILY_EPOCH`. Never change after launch. |
| `VITE_SITE_URL` | Canonical URL for share text. Defaults to the page origin. |

**Edge Function secrets** (`supabase secrets set`, template in `supabase/secrets.example.env`): `DAILY_EPOCH`, `ALLOWED_ORIGINS`, and optionally `ANTHROPIC_API_KEY` + `JUDGE_MODEL` for the AI judge (off when the key is blank), `JUDGE_PER_USER_DAILY`, `JUDGE_GLOBAL_DAILY`, `CIVILLION_SERVICE_KEY`. Secrets never go in the repo; `.env*` files are gitignored.

## Deploying

Step-by-step Supabase + Vercel instructions, including Auth setup (anonymous sign-ins, email link, password, Google), secrets, function deploy and a five-minute smoke test: **[DEPLOY.md](DEPLOY.md)**.

## Architecture

```
src/engine/      Pure TypeScript game logic: normalize, match, schedule, scoring, FE weights,
                 party reducer, share text. No DOM, no fetch; shared with the Edge Functions.
src/server/      Pure server logic (daily scoring session, judge guard/prompt/verdict), unit-tested
                 with an in-memory store; shared with the Edge Functions.
src/app/         React 19 UI. Routes are code-split; Zustand stores persisted to localStorage.
src/app/party/   Hard Hat Party controller + transports (Supabase Realtime, in-memory for tests).
content/         Source of truth for prompts: topics/<topic>.json, review logs, milestones.
scripts/         Validator, content build/report/sweep, size budget, local backend stand-in.
supabase/        SQL migration (RLS on every table; leaderboards and groups as SQL functions)
                 and Deno Edge Functions: daily, judge, account.
tests/           unit/ (Vitest), stack/ (HTTP), e2e/ (Playwright).
```

**Daily.** The schedule is a pure function of the date and the prompt index: no prompt repeats within 30 days, no two prompts share a topic in one day, and the difficulty mix is 2 intro / 4 FE / 1 practitioner, ordered easy → hard. The browser only ever sees the prompt text. The `daily` function holds the answers, checks each guess against a server-side clock, and reveals answers once the round is submitted. If the backend can't be reached, the daily falls back to local matching and is marked unranked.

**Matching.** Forgiving for real answers (aliases, abbreviations, typos, plurals, Greek letters) and strict against junk (no fuzzy matches across digits or designators, banned/vague single words, "too vague" for inputs touching 3+ answers). Full rules in `CLAUDE.md`.

**Party online.** Each room is a Supabase Realtime channel (`party:<CODE>`, broadcast + presence). The host's tab runs the reducer and broadcasts full state; other players send intents. If the host leaves, the next player takes over after 4 s. A reload resumes the game.

**Offline.** A Workbox service worker precaches the app and every topic bundle, so practice, FE mode and same-screen party work with no network after the first visit.

## Content authoring

Prompts live in `content/topics/<topic>.json`:

```json
{
  "id": "geo-foundation-types",
  "topic": "geotechnical",
  "text": "Name a type of foundation",
  "difficulty": "intro",
  "fe": ["geotechnical"],
  "addedOn": "2026-12-15",
  "answers": [
    { "name": "Spread footing", "tier": 0, "aliases": ["footing", "isolated footing", "pad footing"] }
  ]
}
```

The short version (full guide: `content/AUTHORING.md`; rules: `CLAUDE.md`):
- Accuracy first: leave out anything you can't stand behind. Check code- and exam-tied facts against the official source.
- At least 15 answers (target 25–40), every tier 0–5 used. Tiers rank how **obscure** an answer is, not how important.
- Aliases cover abbreviations, symbols, spellings and alternate names.
- New prompts get `addedOn` of tomorrow (America/New_York) or later. Never delete or re-id a prompt that may have run in a daily; set `retiredOn` instead.
- Run `npm run content:validate` and `npm run content:sweep`, log the review in `content/review/<topic>.md`, then `npm run content:report`.

## Testing

Unit tests and offline e2e need nothing extra:

```bash
npm test
```

```bash
npm run build && npm run e2e
```

Playwright is pinned to `@playwright/test` 1.63.0; in a fresh environment run `npx playwright install chromium` once.

The backend suites run a Docker-free stand-in for Supabase (`scripts/local-stack/`): real Postgres 16 with the migration, PostgREST, the Edge Functions under Deno, an auth shim and a Realtime (Phoenix protocol) stand-in, so the real `supabase-js` client runs unmodified. Point it at the binaries:

```bash
export DENO_BIN=$(which deno) POSTGREST_BIN=$(which postgrest) PATH=/usr/lib/postgresql/16/bin:$PATH
```

```bash
npm run test:stack && npm run e2e:backend
```

Without those binaries the stack tests skip themselves.

## Performance and accessibility

- Initial JS is about 109 KB gzipped. Every screen except Home loads on demand, supabase-js (about 55 KB) loads only when needed, topic bundles load only for the topics a round uses, and `npm run size` enforces the budget in CI.
- A static header shell in `index.html` paints before the JavaScript arrives, and an inline script applies the saved theme before first paint.
- Lighthouse, mobile, local production build:

  | Page | Throttling | Performance | First paint | Largest paint |
  | --- | --- | ---: | ---: | ---: |
  | Home | simulated | 99 | 0.8 s | 2.0 s |
  | Home | DevTools | 98 | 1.4 s | 2.2 s |
  | Practice and party | DevTools | 95 | 1.4 s | 2.8 s |

  Accessibility and best-practices scores are 100. Repeat visits are served from the service worker.
- WCAG 2.1 AA is checked with axe on every screen in light and dark. Keyboard-only play is covered by e2e tests (a solo round and a party). The app uses `aria-live` feedback, visible focus, 44 px targets and honors `prefers-reduced-motion`.

## Contributing with Claude Code

`CLAUDE.md` holds the conventions, content rules and the answer-matching rules, and is kept current for Claude sessions working on this repo.
