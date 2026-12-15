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
| Everything CI runs | `npm run ci` |

Playwright is pinned to the version preinstalled in the cloud container (`@playwright/test` 1.63.0); do not run `playwright install` locally there. Always pass `--trace off` (the `e2e` script does).

## Layout
- `src/engine/` – **pure TS, no DOM, no React, no fetch.** Matching, normalization, daily schedule, scoring, FE weighting, party reducer, share text, seeded RNG. Shared with Supabase Edge Functions (copied into `supabase/functions/_shared/engine` by `content:build`). Keep it dependency-free.
- `src/app/` – React UI (screens, components, hooks, stores). `src/styles/` – CSS (custom properties, light/dark).
- `content/topics/<topic>.json` – the answer bank, one file per topic. Source of truth. `content/review/<topic>.md` – review logs.
- `content/milestones.json` – tower milestones with heights and a source URL each.
- `scripts/` – validator, content build, report, sweep, old-bank import.
- `supabase/` – SQL migrations (RLS on every table) and Deno Edge Functions (`daily`, `judge`).
- `tests/unit/` – vitest. `tests/e2e/` – Playwright.
- Generated, never edited or committed: `src/generated/`, `public/content/`, `supabase/functions/_shared/engine/`.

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
Miss = ⬛. 7 prompts/round, 25 s/prompt, 4 ft/pt. Party: 3 lives (hard hats), 7 s skippable interstitial.
Daily: rolls over at midnight **America/New_York**; number = days since `DAILY_EPOCH` + 1; no prompt repeats within 30 days; no two prompts from one topic in a day; difficulty mix 2 intro / 4 FE / 1 practitioner, ordered easy → hard.

## Content rules (non-negotiable)
- **Accuracy first.** If you are not confident an answer is technically correct for the prompt, leave it out. Facts tied to codes, editions, or exam specs must be checked against official sources (ncees.org, aisc.org, concrete.org, asce.org, osha.gov, transportation.org); milestone heights against CTBUH/skyscrapercenter.com.
- Every prompt: `id` (stable kebab slug with topic prefix, never reused), `topic`, `text` ("Name a …"), `difficulty` (`intro` | `fe` | `practitioner`), `fe` (FE knowledge areas, may be empty), `addedOn` (YYYY-MM-DD), `answers`.
- ≥15 answers per prompt, target 25–40; every tier 0–5 non-empty. Low tiers = what nearly everyone says; tier 5 = true deep cuts that make a PE grin.
- Answers are short phrases a person would type (1–5 words). `name` is the display form; `aliases` cover abbreviations, symbols, Greek spelled out, common misspellings, US/UK spellings, singular/plural, alternate names ("w/c" ↔ "water-cement ratio", "LTB" ↔ "lateral-torsional buckling"). Optional `note`: one line shown on the review screen.
- No two prompts so similar they share most answers (validator flags >50% key overlap).
- **Never delete a prompt** that may have appeared in a daily; set `"retired": true` instead (keeps past schedules reproducible). New prompts get `addedOn` = the day they are added.
- After drafting a topic, run a skeptical-PE review pass (separate reviewer, sees only the file) and log every cut / retier with a reason in `content/review/<topic>.md`.
- No school-specific content (course numbers, local landmarks) and nothing that copies another game's name, text or art.

Topics (ids): `statics-dynamics`, `mechanics-of-materials`, `materials`, `structural-analysis`, `structural-design`, `geotechnical`, `fluids-hydraulics`, `hydrology-water-resources`, `environmental`, `transportation`, `surveying`, `construction-management`, `engineering-economics`, `ethics-practice`, `codes-standards`, `math-statistics`, `history-famous-structures`, `industry-jobsite`.

FE Civil knowledge areas (NCEES CBT spec effective July 2020, verified on ncees.org Dec 2026), question ranges used as weights (midpoints) in FE mode:
Mathematics and Statistics 8–12 · Ethics and Professional Practice 4–6 · Engineering Economics 5–8 · Statics 8–12 · Dynamics 4–6 · Mechanics of Materials 7–11 · Materials 5–8 · Fluid Mechanics 6–9 · Surveying 6–9 · Water Resources and Environmental Engineering 10–15 · Structural Engineering 10–15 · Geotechnical Engineering 10–15 · Transportation Engineering 9–14 · Construction Engineering 8–12.

## Matching rules (`src/engine/match.ts`)
Forgiving for real answers, strict against junk. Pure and heavily unit-tested.
1. **Normalize**: lowercase; strip accents; Greek letters → names (σ→sigma, Δ→delta, μ→mu); `%`→percent, `+`→plus, `&`→and; `/` becomes its own token `sl` (so `b/t` never fuzzes into "bolt"); drop punctuation and stopwords (a, an, the, of, and, to); light plural stemming (trailing `s`, not `ss`, words >3 chars).
2. **Exact**: full normalized key of any alias.
3. **Core**: key with generic category words removed (test, method, load, equation, law, theory, system, number, …) so "snow" → "Snow load", "Atterberg" → "Atterberg limits". A core key is only kept if exactly one answer owns it and no answer has it as a full key. **Never** a core key that is a single banned vague word (factor, ratio, power, energy, stress, point, line, value, boom, car, stiffness, asphalt, …; list in `normalize.ts`).
4. **Fuzzy** (typos): edit tolerance by length – 0 for ≤3 letters, 1 for 4–7, 2 for 8–10, 3 for 11–14; first letter must match; **never** fuzz across differing digits or roman numerals (R-22 ≠ R-32, Type I ≠ Type II).
5. **Partial**: "venturi" earns "Venturi flume". If an input partially matches 3+ different answers → `vague`.
6. Ties → the more common (lower-tier) answer.
7. Results: `match` | `duplicate` (already used this round/party) | `vague` | `none`. `none` may go to the optional LLM judge (Edge Function `judge`, off without `ANTHROPIC_API_KEY`; player input is untrusted data; verdicts cached; judge-approved answers cap at tier 2).

Required tests stay green: every alias matches its own answer; no two answers in a prompt share a key; the ~200 common/generic word sweep stays near zero (report every hit); typo/abbreviation/vague spot checks; 365-day schedule determinism, validity, no repeats within 30 days, topic balance.

## Conventions
- TypeScript strict; no `any` in engine code. Prefer small pure functions; UI state in Zustand stores persisted to localStorage (`civillion:*` keys).
- Accessibility is a feature: keyboard-only play, labelled controls, `aria-live` for answer feedback, visible focus, WCAG AA contrast, 44 px targets, honor `prefers-reduced-motion`.
- Daily answers must never reach the client before the round is submitted (server-scored via the `daily` Edge Function; offline fallback is unranked).
- UI changes: verify in Playwright at 1280 px and 390 px (light + dark) and look at the screenshots before calling it done.
- Commit after each green phase; never commit secrets (`.env*` is ignored; use `.env.example`).
