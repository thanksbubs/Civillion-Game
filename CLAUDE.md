# Civillion: project guide for Claude sessions

Civillion is a "Name a ___" rarity game for civil engineers (students studying for the FE Civil exam and practicing EITs/PEs/contractors). Seven prompts a round, 25 s each, one answer per prompt; rarer valid answers earn more points, and points grow a skyscraper (1 pt = 4 ft) past real milestones.
It must be accurate enough that a PE trusts it, approachable enough that a sophomore enjoys it.

## Commands
| Task | Command |
| --- | --- |
| Dev server | `npm run dev` (builds content first) |
| Unit tests (vitest) | `npm test` |
| E2E (Playwright, prebuilt app) | `npm run build && npm run e2e` |
| Validate content | `npm run content:validate` |
| Build content bundles | `npm run content:build` |
| Content report → `CONTENT_REPORT.md` | `npm run content:report` |
| Common-word sweep | `npm run content:sweep` |
| Try inputs against a prompt with the real matcher | `npm run content:try -- <prompt-id> "input" … [--file f] [--misses]` |
| What changed in the bank since a git ref (fails if an existing prompt, answer, tier or alias changed) | `npm run content:diff -- [ref] [--topic t]` |
| Check or merge new prompts in `content/drafts/` (validated as if merged: near-duplicates, sweep, tiers) | `npm run content:drafts -- check\|merge [--topic t]` |
| How often obvious inputs (lone words, word endings, typing slips) score the intended answer | `npm run content:recall` |
| Bundle-size budget (after build) | `npm run size` |
| Design-token lint (part of `npm run lint`) | `npm run lint:css` |
| Design screenshots → `screenshots/after/` (gitignored) | `npm run build && npm run shots` (`SHOTS_SET=name` for another folder) |
| Self-contained demo build → `dist-demo/` and the single file `dist-demo/civillion.html` (opens from disk or as an artifact) | `npm run build:demo` (relative paths, `MemoryRouter`, no service worker, no backend; `scripts/inline-demo.ts` inlines script, styles, fonts and every topic) |
| Everything CI runs | `npm run ci` |
| Local backend (Postgres + PostgREST + Deno functions, port 54321) | `npm run stack` (needs `DENO_BIN`, `POSTGREST_BIN`, Postgres 16 binaries) |
| Backend HTTP tests | `npm run test:stack` (same prerequisites; skipped if missing) |
| Online e2e against the local stack | `npm run e2e:backend` |
| Deploy Edge Functions | `npm run functions:deploy` (see `DEPLOY.md`) |

Playwright is pinned to the version preinstalled in the cloud container (`@playwright/test` 1.63.0); do not run `playwright install` locally there. Always pass `--trace off` (the `e2e` script does).

## Layout
- `src/engine/` – **pure TS, no DOM, no React, no fetch.** Matching, normalization, daily schedule, scoring, FE weighting, party reducer, share text, seeded RNG. Shared with Supabase Edge Functions (copied into `supabase/functions/_shared/engine` by `content:build`). Keep it dependency-free.
- `src/app/` – React UI (screens, components, hooks, stores). Every route except Home is lazy-loaded (`App.tsx`); keep heavy imports (supabase-js, party code) out of Home's import graph or `npm run size` fails. `index.html` holds a static copy of the header (and an early theme script) so first paint doesn't wait for JS; `tests/unit/app-shell.test.ts` keeps it in step with `Logo`/`App.tsx`. `src/styles/tokens.css` – the design tokens (direction "Topping out": dusk first, light = "first light"; Archivo + Atkinson Hyperlegible Next, self-hosted with size-adjusted fallbacks). It is the **only** stylesheet allowed raw colours, px, durations or easing curves; `scripts/lint-css.ts` enforces that, keeps font sizes, radii (3), shadows (2) and letter-spacing on their scales, and fails on any `var(--x)` that is never defined and on any token in `tokens.css` that nothing uses. `src/styles/global.css` – everything else, tokens only. Design record: `docs/style-tile/`, audit and outcome (with the open design list): `docs/redesign-audit.md`. Dark is the default theme (settings `theme: "dark"`; "system" = Match device). Shared UI parts live in `src/app/components/` (`Button`/`ButtonLink`, `Field`/`Input`, `Toggle`, `Seg`, `Tabs`, `Panel`, `ListRow`, `Readout`, `TierBadge` with its `RankMark` so tiers don't rely on colour alone, `Timer`, `Pips`, `Sheet` (native `<dialog>`), `Toast`/`useToast`); use them rather than new one-off markup. `/kit` (unlinked) shows every component and state and is axe-checked in e2e. `Scene.tsx` draws the city, the centred tower, the crane, landmark datum lines and birds from tokens (`--sky-*`, `--skyline-*`, `--datum*`, `--crane`, …); `useSceneLayout` is its camera. Play (`RoundScreen`) is a full-bleed stage: HUD on top, the question box centred over the dimmed scene (it docks under the HUD on short screens or with the keyboard open, via `useVisibleHeight`), then a reveal board beside the new top floor. Results and Home use the same scene; Stats, Settings, Account and Leaderboards open with `PageStage` (a short banner of the scene with the player's best tower). `index.html` paints a static skyline (`--boot-city`) on play routes before JS loads; its route regex must equal App's `playing` regex (app-shell test). Party draws one tower per player (`PartySkyline`; points ride on the answer intent); tension builds on that stage as answers pile up on a prompt and the turn clock runs down (a warm haze from the street, wind streaks, the active crane's hook swinging harder, the active tower shaking in the last 5 s), and each tower settles with a sway when floors land. Sounds (`lib/sound.ts`, synthesized, off by default): tier arpeggio, build clanks, milestone chime, topping-out bell, lost hard hat. Copy has no exclamation marks. Motion (Phase 6, `global.css` "scene motion"): new height rises a floor at a time with each new floor's lights flashing on, the crane trolley runs while floors rise, the box lifts away, points count up (`useTween(to, ms, from)`), the sky deepens per prompt (`Scene dusk`), after an answer the build takes longer for rarer tiers (`lib/buildTiming.ts`: ~1.5 s common → 3 s deep cut; the reveal's auto-advance waits for it): bare steel with bracing and welding sparks goes up first with a load slung under the hook, the curtain wall follows a few floors behind, then the tower settles with a damped sway (bigger for rarer answers); tier 3+ runs a band of light up the facade, tier 4+ runs a flag up the crane, tier 5 adds a light burst over the top; Results tops out (tower rises from the ground, crane leaves, spire goes on); ambient = blinking obstruction lights, drifting clouds, flickering skyline windows, birds over 300 ft. Durations are tokens (`--dur-build`, `--dur-blink`, `--dur-drift`, …). Every scene animation is switched off explicitly under reduced motion (the global rule alone would freeze infinite animations on their last frame); e2e checks nothing keeps running. `useRound.next` ignores a second call while the next prompt opens (auto-advance and a Next click can coincide). The scene also has street life: planes cross the sky (`.planes`, hidden under reduced motion), and `Traffic` in `Scene.tsx` drives a dump truck and a mixer along the street beside a digging excavator (parked under reduced motion); backdrop buildings get varied rooftops from `roof()`. Results shows an answer browser (`ReviewList`): a selectable list of the seven prompts with, beside it (wide) or under the picked one (narrow), a scrollable answer list with tier filters and a search box that also says how a typed answer would score; behind Results sits a fixed, faded city panorama (`CityPanorama.tsx`). Home's lower section (More ways to play) has a blueprint backdrop (`Blueprint.tsx`, lazy-loaded). Home reads prompt and topic counts from `lib/summary.ts` (`src/generated/content-summary.json`, written by `content:build`) so the prompt index stays out of Home's bundle.
- `content/topics/<topic>.json` – the answer bank, one file per topic. Source of truth. `content/review/<topic>.md` – review logs.
- `content/milestones.json` – tower milestones with heights and a source URL each.
- `scripts/` – validator, content build, report, sweep, old-bank import.
- `src/server/` – pure TS server logic (daily scoring session, judge guard/prompt/verdict parsing, stores). Shared with Edge Functions like the engine; unit-tested with an in-memory store.
- `supabase/` – SQL migrations (RLS on every table; leaderboards and groups are SQL functions) and Deno Edge Functions (`daily`, `judge`, `account`). `_shared/http.ts` is hand-written; the rest of `_shared/` is generated.
- `src/app/party/` – Hard Hat Party: `controller.ts` (runs the engine's party reducer for same-screen play, or an online room where the host's tab is authoritative; intents in, full state out; host takeover and reload-resume), transports (`realtimeTransport.ts` = Supabase Realtime broadcast + presence on `party:<CODE>`; `memoryTransport.ts` for unit tests), screens in `PartyGame.tsx`. Party prompts use the public practice bundles; matching happens in the answering player's browser.
- `scripts/local-stack/` – Docker-free local Supabase stand-in used by stack tests and online e2e (incl. `realtime.ts`, a Phoenix-protocol Realtime stand-in so the real supabase-js client runs in tests).
- `tests/unit/db/` – migrations + RLS tested on PGlite. `tests/stack/` – HTTP tests against the local stack.
- `tests/unit/` – vitest. `tests/e2e/` – Playwright.
- Generated, never edited or committed: `src/generated/`, `public/content/`, `supabase/functions/_shared/{engine,server,content.json}`.

## Game constants (single source: `src/engine/scoring.ts`)
Tiers (ranked by how OBSCURE an answer is for the target audience, not by importance):
| Tier | Name | Points | Share square |
| --- | --- | --- | --- |
| 0 | Engineering Student | 10 | ⬜ |
| 1 | Overdesigned | 15 | 🟨 |
| 2 | Engineer in Training | 30 | 🟩 |
| 3 | Mid-Level Engineer | 60 | 🟦 |
| 4 | Professional Engineer | 85 | 🟪 |
| 5 | Principal Engineer | 100 | 🟧 |
Miss = ⬛. 7 prompts/round, 25 s/prompt, 4 ft/pt. Party: 3 lives (hard hats, 1–5 selectable), 25 s turns (15/25/40), 7 s skippable interstitial; online answers get 600 ms network grace; a missing host is replaced after 4 s, a missing player dropped after 20 s.
Daily: rolls over at midnight **America/New_York**; number = days since `DAILY_EPOCH` + 1; no prompt repeats within 30 days; no two prompts from one topic in a day; difficulty mix 2 intro / 4 FE / 1 practitioner, ordered easy → hard.

## Content rules (non-negotiable)
- **Accuracy first.** If you are not confident an answer is technically correct for the prompt, leave it out. Facts tied to codes, editions, or exam specs must be checked against official sources (ncees.org, aisc.org, concrete.org, asce.org, osha.gov, transportation.org); milestone heights against CTBUH/skyscrapercenter.com.
- Every prompt: `id` (stable kebab slug with topic prefix, never reused), `topic`, `text` ("Name a …"), `difficulty` (`intro` | `fe` | `practitioner`), `fe` (FE knowledge areas, may be empty), `addedOn` (YYYY-MM-DD), `answers`.
- ≥15 answers per prompt, target 25–60 (broad prompts deserve more: every valid answer a player might type should be on the list); every tier 0–5 non-empty. Low tiers = what nearly everyone says; tier 5 = true deep cuts that make a PE grin.
- Answers are short phrases a person would type (1–5 words). `name` is the display form; `aliases` cover abbreviations, symbols, Greek spelled out, common misspellings, US/UK spellings, singular/plural, alternate names ("w/c" ↔ "water-cement ratio", "LTB" ↔ "lateral-torsional buckling"). Optional `note`: one line shown on the review screen.
- No two prompts so similar they share most answers (validator flags >50% key overlap).
- **Never delete a prompt** that may have appeared in a daily; set `"retiredOn": "YYYY-MM-DD"` instead (it stops being scheduled that day; past schedules stay reproducible). New prompts get `addedOn` = **tomorrow (America/New_York) or later**, and `retiredOn` likewise, so today's daily is never reshuffled mid-day. Never change an existing prompt's `id`, `topic`, `difficulty` or `addedOn` (they feed the schedule).
- Work-in-progress prompts live in `content/drafts/` (same format; not validated, not shipped).
- Where a bare generic word is a legitimate answer, add it as an explicit alias (e.g. `"truss"` on "Truss bridge"); the matcher will not infer it.
- After drafting a topic, run a skeptical-PE review pass (separate reviewer, sees only the file) and log every cut / retier with a reason in `content/review/<topic>.md`.
- No school-specific content (course numbers, local landmarks) and nothing that copies another game's name, text or art.

Topics (ids): `statics-dynamics`, `mechanics-of-materials`, `materials`, `structural-analysis`, `structural-design`, `geotechnical`, `fluids-hydraulics`, `hydrology-water-resources`, `environmental`, `transportation`, `surveying`, `construction-management`, `engineering-economics`, `ethics-practice`, `codes-standards`, `math-statistics`, `history-famous-structures`, `industry-jobsite`.

FE Civil knowledge areas (NCEES CBT spec effective July 2020, verified on ncees.org Dec 2026), question ranges used as weights (midpoints) in FE mode:
Mathematics and Statistics 8–12 · Ethics and Professional Practice 4–6 · Engineering Economics 5–8 · Statics 8–12 · Dynamics 4–6 · Mechanics of Materials 7–11 · Materials 5–8 · Fluid Mechanics 6–9 · Surveying 6–9 · Water Resources and Environmental Engineering 10–15 · Structural Engineering 10–15 · Geotechnical Engineering 10–15 · Transportation Engineering 9–14 · Construction Engineering 8–12.

## Matching rules (`src/engine/match.ts`, `src/engine/normalize.ts`)
Forgiving for real answers, strict against junk. Pure and heavily unit-tested.
1. **Normalize**: NFKC, lowercase; Greek letters → names (σ→sigma, Δ→delta, μ/µ→mu); strip accents; decimals joined (0.45 → 045); `%`→percent, `+`→plus, `&`→and, `#`→number, `°`→degree; `/` becomes its own token `sl` (so `b/t` never fuzzes into "bolt"); drop punctuation and stopwords (a, an, the, of, and, to; a lone stopword like "A" is kept, and "a" right after a label word such as type/class/grade/plan is a designator, so "Type A soil" keeps its A, and an "a" beside a slash is a symbol, so "P/A" ≠ "P/G"); light plural stemming (`ies`→`y`, `ches/shes/sses/xes`→drop `es`, trailing `s` except `ss/us/is`, words >3 chars).
2. **Exact**: the full normalized key of any name or alias.
3. **Core**: the key with category words removed. Category words = a small global list (test, method, equation, law, theory, principle, number, coefficient, …) **plus the prompt's own content words**. So in "Name a load type" "snow" → "Snow load"; in "Name an Atterberg limit…" "plastic" → "Plastic limit"; in "Name a kind of pressure" "gage" → "Gage pressure" but "pressure" alone earns nothing. A core key is kept only if exactly one answer produces it and no answer owns it as a full key. A **single-word core key is never a banned or vague word** (`BANNED_WORDS`, `VAGUE_WORDS`).
4. **Fuzzy** (typos) on whole keys: tolerance by length – 0 for ≤3, 1 for 4–7, 2 for 8–10, 3 for 11–14, 4 beyond. First letter must match; for keys ≤7 letters the second letter too (unless the typo is a swapped pair); **4–5 letter keys accept only a swapped pair** ("lvie"→"live", but "life"↛"live", "code"↛"core" — real-word collisions found by the sweep); 2+ edits need the same first two letters, unless the key has several words and each typed word is within one slip of its own ("cnstant percetage loss"). In multi-word keys each word must be the same word, another ending of it, or one slip away (a slip may hit a word's first letter: "sydney pera house"). **Never** across differing digits, roman numerals, single-letter designators or slashes (R-22 ≠ R-32, Type I ≠ Type II, Type A ≠ Type B), and never inside a formula or ratio (anything with a slash: "PL/EI" ↛ "PL/AE").
5. **Partial** (a single word left after the prompt's own words are dropped meets the lone-word rules, so "stop sign" ↛ "Stop ahead"; when an answer's core is one vague word, its full words are used, so "schedule of values" ↛ "Bid schedule"): typed words that are part of a name ("parshall" → "Parshall flume"), or a name plus extra words. Word-level matching is stricter than whole-key fuzzy (prefix only if typed ≥5 letters and ≥75% of the word; 1 edit for ≥6 letters, 2 for ≥10). Numbers must agree: if the input and an answer (name or aliases) both contain numbers, they must share one ("ACI 318-19" → ACI 318, "ACI 302" ↛ ACI 318). A **single typed word** partially matches only if it is ≥5 letters and not banned/vague. If an input touches 3+ answers, or is only category words, → `vague`.
6. Ties → the more common (lower-tier) answer, then authored order.
7. Results: `match` (via exact | core | fuzzy | partial) | `duplicate` | `vague` | `none` | `empty`. `none` may go to the optional LLM judge (Edge Function `judge`, off without `ANTHROPIC_API_KEY`; player input is untrusted data; verdicts cached; judge-approved answers cap at tier 2).
8. **Common-word sweep** (`npm run content:sweep`, `tests/unit/sweep.test.ts`): ~230 everyday and generic engineering words against every prompt. Hits where the word *is* an answer's name/alias are fine. Any other hit must be fixed (in content or matcher) or added to `content/sweep-allow.json` with a reason; stale allow-list entries fail the test.

Required tests stay green: every alias matches its own answer; no two answers in a prompt share a key; the ~200 common/generic word sweep stays near zero (report every hit); typo/abbreviation/vague spot checks; 365-day schedule determinism, validity, no repeats within 30 days, topic balance.

## Conventions
- TypeScript strict; no `any` in engine code. Prefer small pure functions; UI state in Zustand stores persisted to localStorage (`civillion:*` keys).
- Accessibility is a feature: keyboard-only play, labelled controls, `aria-live` for answer feedback, visible focus, WCAG AA contrast, 44 px targets, honor `prefers-reduced-motion`.
- Daily answers must never reach the client before the round is submitted (server-scored via the `daily` Edge Function; offline fallback is unranked). Known limit: public topic bundles (needed for offline practice) contain every answer, so the leaderboard is honor-based against deliberate lookup.
- Leaderboards show only signed-in (non-anonymous) players, plus the caller's own row. Results are written only by the service role inside `daily`.
- The judge model id comes from the `JUDGE_MODEL` secret; never hard-code a model id in the repo.
- Tests select elements by `data-testid` (and roles/labels), never by CSS class, so styling can change freely. E2E helper `useTheme(page, theme)` seeds the theme.
- UI changes: verify in Playwright at 1280 px and 390 px (light + dark) and look at the screenshots before calling it done.
- Commit after each green phase; never commit secrets (`.env*` is ignored; use `.env.example`).
