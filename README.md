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

Content: **820 prompts, 47,524 answers across 18 topics** (about 60 per prompt: broad prompts list every valid answer a player is likely to type), each topic and each later addition reviewed by a separate skeptical-PE pass (see `CONTENT_REPORT.md` and `content/review/`).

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
| `npm run build:demo` | Self-contained offline demo in `dist-demo/` (relative paths, in-memory routing, no service worker) for static hosts without SPA rewrites; no backend. Also writes `dist-demo/civillion.html`, one file with everything inline that opens straight from disk |
| `npm run size` | Bundle-size budget (initial JS ≤ 130 KB gz, CSS ≤ 15 KB, any lazy chunk ≤ 70 KB); run after `build` |
| `npm test` | Unit tests (Vitest): engine, matcher sweeps, schedule, server logic, migrations + RLS on PGlite, party controller |
| `npm run e2e` | Playwright against the built app (desktop + phone): rounds, offline practice, a11y (axe, light + dark), keyboard-only play, same-screen party |
| `npm run test:stack` | HTTP tests against the local backend |
| `npm run e2e:backend` | Playwright against the local backend: server-scored daily, accounts, leaderboards, groups, 3-player online party |
| `npm run content:validate` | Validate every topic file |
| `npm run content:build` | Build `public/content/*.json`, the prompt index and the Edge Function copies |
| `npm run content:report` | Regenerate `CONTENT_REPORT.md` |
| `npm run content:sweep` | Run ~230 common/generic words against every prompt and report accidental matches |
| `npm run content:try -- <id> "input" …` | Show how the real matcher scores inputs against one prompt (`--file` for a list, `--misses` for only the misses) |
| `npm run content:diff -- [ref]` | List answers and aliases added since a git ref; fails if an existing prompt, answer, tier or alias changed |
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
- At least 15 answers (target 25–60), every tier 0–5 used. Tiers rank how **obscure** an answer is, not how important.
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

## Design

Direction "Topping out": the game is played on a city construction site at dusk (dark, the default) or first light (light). The record of the redesign is in `docs/redesign-audit.md` (audit and outcome) and `docs/style-tile/` (direction and style tile).

- **One stage.** Play is a full-bleed scene: the question box sits in the middle over a dimmed skyline. When you answer, the box lifts away, the city comes up to full strength, your tower rises floor by floor beside landmark datum lines, and the reveal board appears next to the new top floor. Results and Home use the same scene.
- **The scene** (`src/app/components/Scene.tsx`) is one SVG drawn from tokens: a three-layer skyline with lit windows, a curtain-wall tower on a podium, a climbing tower crane, landmark datums and birds once you pass 300 ft. `useSceneLayout` is its camera.
- **Motion** has a job: floors go up a floor at a time as their lights come on, the crane trolley runs while they rise, points count up, the sky deepens with each prompt, and Results tops out (crane off, spire on). Ambient life is slow: drifting clouds, flickering skyline windows, blinking obstruction lights, wheeling birds. Reduced motion (system setting or Settings → Motion) stops all of it.
- **Tokens.** `src/styles/tokens.css` is the only place with raw colours, px, durations and easing curves: a 4 px spacing scale, 8 type sizes, 3 radii, 2 elevations, tier colours with contrast-checked inks. `npm run lint:css` enforces that, fails on undefined or unused tokens, and keeps sizes, radii, shadows and tracking on their scales.
- **Type.** Archivo (display, numerals with tabular figures) and Atkinson Hyperlegible Next (text), self-hosted with size-adjusted fallbacks so fonts don't shift the layout.
- **Components** live in `src/app/components/` (buttons, fields, toggles, segmented controls, tabs, panels, list rows, readouts, tier badges with a rank mark so tiers never rely on colour alone, timer, progress pips, sheets, toasts). `/kit` shows every component and state; it is unlinked and axe-checked in e2e.
- **Screenshots.** `npm run build && npm run shots` writes every key screen and state at 390 and 1280 px, light and dark, plus mid-build and topping-out frames, to `screenshots/after/` (gitignored).

## Performance and accessibility

- Initial JS is about 114 KB gzipped and initial CSS about 9 KB. Every screen except Home loads on demand, supabase-js (about 55 KB) loads only when needed, topic bundles load only for the topics a round uses, and `npm run size` enforces the budget in CI.
- A static header shell in `index.html` paints before the JavaScript arrives, and an inline script applies the saved theme before first paint.
- Lighthouse 13, mobile (simulated throttling), local production build, December 2026:

  | Page | Performance | Accessibility | Best practices | SEO | First paint | Largest paint |
  | --- | ---: | ---: | ---: | ---: | ---: | ---: |
  | Home | 99 | 100 | 100 | 100 | 0.8 s | 2.1 s |
  | Practice / Daily (play) | 97 | 100 | 100 | 100 | 0.8 s | 2.7 s |
  | Hard Hat Party | 97 | 100 | 100 | 100 | 0.8 s | 2.6 s |
  | Leaderboards, Stats, Settings, How to play, Account | 98 | 100 | 100 | 100 | 0.8 s | 2.3–2.5 s |

  Repeat visits are served from the service worker. With motion on, the idle play screen uses about 8 % of the main thread (2 % with reduced motion).
- WCAG 2.1 AA is checked with axe on every screen and state in light and dark at 390 and 1280 px: Home (first visit and returning), play (answering, wrong answer, every high tier's reveal), results (practice, daily, FE), Stats, Leaderboards, Account, How to play, Settings, 404, the same-screen party (setup, turn, lost hard hat, game over), the kit and its sheet. The online party, signed-in leaderboards and groups are axe-checked against the local backend (`npm run e2e:backend`). Keyboard-only play is covered by e2e tests (a solo round and a party). The app uses `aria-live` feedback, visible focus, 44 px targets and honours reduced motion; an e2e test checks that nothing keeps animating when it is on.

## Contributing with Claude Code

`CLAUDE.md` holds the conventions, content rules and the answer-matching rules, and is kept current for Claude sessions working on this repo.
