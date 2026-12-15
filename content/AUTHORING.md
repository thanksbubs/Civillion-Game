# Writing Civillion content

Civillion is a "Name a ___" rarity game for civil engineers: students studying for the FE Civil exam, and practicing EITs, PEs and contractors. A player has 25 seconds to type **any** valid answer; rarer valid answers score more. The fun comes from the spread: every prompt needs answers almost everyone thinks of **and** deep cuts that make a PE grin.

**Accuracy is non-negotiable.** If you are not confident an answer is technically correct for the prompt, leave it out. A PE must be able to trust every answer.

## File format
One file per topic: `content/topics/<topic-id>.json`.

```json
{
  "topic": "geotechnical",
  "prompts": [
    {
      "id": "geo-retaining-wall-types",
      "topic": "geotechnical",
      "text": "Name a type of retaining wall",
      "difficulty": "fe",
      "fe": ["geotechnical"],
      "addedOn": "2026-12-15",
      "answers": [
        { "name": "Cantilever wall", "tier": 0, "aliases": ["cantilever retaining wall", "cantilevered wall"] },
        { "name": "Gabion wall", "tier": 2, "aliases": ["gabions", "gabion"] },
        { "name": "Soil nail wall", "tier": 3, "aliases": ["soil nailing", "soil-nailed wall"], "note": "Passive steel bars grouted into the cut face as excavation proceeds." }
      ]
    }
  ]
}
```

| Field | Rule |
| --- | --- |
| `id` | Kebab-case, topic prefix (`sta mom mat ana des geo flu hyd env tra sur cm eco eth cod mth his job`), unique, never reused. |
| `text` | Starts with "Name a", "Name an", "Name one", "Name any" or "Name something". ≤110 chars. Clear enough that a valid answer is unambiguous. |
| `difficulty` | `intro` (sophomore/junior coursework), `fe` (FE-exam level), `practitioner` (working engineers/contractors). Aim per topic: ~5 intro, ~9 FE, ~4 practitioner. |
| `fe` | NCEES FE Civil knowledge areas the prompt exercises: `math-stats ethics economics statics dynamics mechanics-of-materials materials fluid-mechanics surveying water-resources-environmental structural geotechnical transportation construction`. May be `[]` (e.g. history, jobsite slang). |
| `addedOn` | `2026-12-15` for launch content. |
| `answers` | ≥15 required; **target 25–40**. Every tier 0–5 must have at least one answer. |

### Tiers: ranked by OBSCURITY for the audience, not importance
| Tier | Name | Points | Rough share of a prompt's answers |
| --- | --- | --- | --- |
| 0 | Engineering Student | 10 | 1–3 answers: what nearly everyone types first |
| 1 | Overdesigned | 15 | 2–4: obvious to most engineers |
| 2 | Engineer in Training | 30 | 5–8: you took the class |
| 3 | Mid-Level Engineer | 60 | 6–9: real experience or careful study |
| 4 | Professional Engineer | 85 | 5–8: a deep cut |
| 5 | Principal Engineer | 100 | 4–8: true deep cuts, still correct and defensible |

Ask: "Out of 100 civil engineers and senior students given 25 seconds, how many would type this?" Tier 0 ≈ most of them; tier 5 ≈ one or two.

### Answers and aliases
- `name`: the display form, a short phrase a person would actually type (**1–5 words**, never a sentence). Proper capitalization.
- `aliases`: everything a player might type for the same answer: abbreviations and symbols (`LTB`, `w/c`, `Cc`, `φ`), spelled-out Greek (`phi`), US/UK spellings (`aluminum`/`aluminium`, `metre`), common misspellings, singular/plural if irregular, alternate names, with/without the category word ("Gabion" and "Gabion wall"). Aliases ≤6 words.
- Do **not** add an alias that is a vague single word (beam, load, stress, water, test, factor, ratio…) unless that word on its own unambiguously *is* the answer for this prompt (e.g. `"truss"` on "Truss bridge" in "Name a type of bridge"). The matcher never infers bare vague words; an alias is the only way.
- Don't repeat the same answer under two names: two answers in one prompt must never share a normalized name/alias (the validator fails on collisions).
- `note` (optional, ≤160 chars): a one-line explainer shown on the review screen. Add one for most tier 3–5 answers: players learn from it.
- No two prompts may share more than half their answers (validator: near-duplicate). Prefer distinct angles over overlapping lists.

### Accuracy and sources
- Anything tied to a code, standard, edition, exam spec or statistic must be checked against an official source: ncees.org, aisc.org, concrete.org (ACI), asce.org, osha.gov, transportation.org (AASHTO), plus en.wikipedia.org and skyscrapercenter.com (CTBUH) for structures and history. Current editions: ASCE 7-22, ACI 318-19 (check concrete.org for ACI 318-25 adoption status before citing it), AISC 360-22, AASHTO LRFD 10th edition, OSHA 29 CFR 1926 for construction.
- Prefer stable, textbook-level facts. Leave out anything contested, regional, outdated or brand-name-only (unless the brand name is the generic term engineers actually use, like "Sonotube").
- No school- or region-specific content (course numbers, local landmarks) and nothing copied from another game.

## How matching works (so your aliases help)
Inputs are lowercased, accent-stripped, Greek letters spelled out, punctuation dropped, plurals lightly stemmed. Then:
1. **Exact**: any name/alias.
2. **Core**: the name minus category words. Category words = generic words (test, method, equation, law, theory, number, coefficient…) **plus the prompt's own words**. So in "Name a type of retaining wall", "gabion" matches "Gabion wall" automatically.
3. **Typos**: scaled to length; no fuzzing across digits, roman numerals or "/".
4. **Partial**: a distinctive word of a multi-word name ("parshall" → "Parshall flume"). Lone vague words never partially match.

## Checks (run all three for your topic)
```bash
npx tsx scripts/validate-content.ts --topic <topic-id> --verbose
npx tsx scripts/sweep.ts --topic <topic-id>
npx vitest run tests/unit/content.test.ts
```
- Validator: 0 errors. Warnings about "redundant alias" are fine but tidy them; "N answers (target 25–40)" means add more.
- Sweep: 0 FLAGGED. A flag means a common word (e.g. "time", "game", "white") earns one of your answers by accident: fix the alias/name. If the hit is a genuinely correct answer (e.g. "moon" → "Moon bridge"), propose it for `content/sweep-allow.json` with a reason; don't edit the allow-list yourself unless you own it.

## Review log
After drafting, a separate skeptical-PE review checks every answer. Each topic's log lives in `content/review/<topic-id>.md` with one bullet per change:
```
- **CUT** `geo-retaining-wall-types` / "Bin wall": duplicate of "Crib wall" for this audience.
- **RETIER** `geo-retaining-wall-types` / "Gabion wall" 3→2: commonly taught in intro geotech.
- **FIX** `geo-retaining-wall-types` / "MSE wall": added aliases "reinforced earth", "mechanically stabilized earth".
```
