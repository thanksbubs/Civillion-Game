# Civillion redesign: Phase 1 audit

Date: 2026-12-17 · Commit audited: `25ce452` · No code was changed for this audit.

Before screenshots: `screenshots/before/` (148 files, gitignored). Names are `<nn>-<screen>-<width>-<theme>.png`, at 390 and 1280 px, light and dark. They cover:
- home, first visit and returning
- play: empty, typing, wrong answer, last 5 s, correct tier 5, correct tier 0, timeout
- results for practice, FE and daily
- stats, empty and populated
- how to play, settings, 404
- leaderboards: guest, populated, with a group
- account: guest and signed in
- states: loading, error (content blocked), offline
- party: setup, turn, lost hard hat, game over, online lobby (alone and with two players), join, guest waiting, room not found

The capture run had no failures. The only console errors are `ERR_INTERNET_DISCONNECTED`, from the deliberate offline shot.

## 1. Structure

| Layer | Where | Notes |
| --- | --- | --- |
| Game logic | `src/engine/` (pure TS) | Matching, scoring, schedule, FE weights, party reducer, share text. Unit-tested and shared with the server. **Untouched by the redesign.** |
| Server logic | `src/server/`, `supabase/` | Untouched. |
| Round state | `src/app/hooks/useRound.ts`, `src/app/lib/round.ts` | Round state machine (loading → playing → revealing → finished). Clean separation. |
| Party state | `src/app/party/controller.ts` | Clean separation; screens in `PartyGame.tsx`. |
| Screens | `src/app/routes/*.tsx`, `src/app/party/PartyGame.tsx` | 13 screens. Largest files: PartyGame 402 lines, Leaderboards 383, Party 364, Account 326. |
| Components | `src/app/components/` | Tower, Timer, Pips, TierBadge, TopicPicker, ReviewList, Seg, Icon. |
| Styling | `src/styles/global.css` (1,668 lines, one file) | Custom properties for colour (light/dark), plus two radii, one shadow, gap, tap and max width. Everything else is raw values. No CSS modules, no Tailwind. |
| Fonts | Barlow Condensed 600/700 (self-hosted) for display; `system-ui` for all body text; `ui-monospace` for numbers | |

Logic tangled into UI (small, worth moving):
- `RoundScreen.onFinish` assembles the `RoundRecord` (points, items) inside the component.
- The countdown formatter (`hms`) is duplicated in `Home.tsx` and `Results.tsx`.
- `Results.tsx` builds share text and the FE report inline.

## 2. "Vibecoded" tells

| # | Tell (from the BANNED list or your feedback) | Where |
| --- | --- | --- |
| 1 | **Everything is a rounded card with a soft shadow**, and cards nest inside cards: the reveal panel in the play card, the share preview in the results card, a card per review item inside the list. | `.card` (14 px radius, `--shadow`) on Home, Play, Results, Stats, Leaderboards, Account, every party screen |
| 2 | **Game and reward are separated.** The answer box sits in one card and the tower in another. On a phone the tower is below the fold for the whole round, so you never see it grow while playing. This is the core issue you raised. | `RoundScreen.tsx` (`.play-main` / `.play-tower`); shots `10`–`16` at 390 |
| 3 | **Default SaaS hero**: a tracked-caps eyebrow, a three-line headline with one word in a different colour, a subheadline, then a CTA block. | `Home.tsx` `.hero`; shot `01` |
| 4 | **Tracked-caps micro labels everywhere** ("PRACTICE", "YOUR TOWER", "RAREST STILL OUT THERE", "SAID SO FAR (2)"), with 10 different letter-spacing values. | `.kicker`, used on nearly every screen |
| 5 | **Pills everywhere**: topic tag, difficulty tag, tier pills, the "You" pill, WEAK/STRONG pills, topic chips with check marks, answers rendered as chips in the review. | `.tag`, `.tier`, `.chip`, `.review-answers li`; shots `14`, `17`, `18`, `61` |
| 6 | **An icon next to every heading** (book, mortarboard, hard hat on the three mode cards; an icon on every nav item). | `Home.tsx` `.mode-head` |
| 7 | **The tower reads as clip art**: a flat rectangle with a repeating window pattern, a vertical-gradient sky, a stick crane, nothing around it. At 0 ft it is an empty gradient box with "0 ft" floating in it. No world, no weather, no scale cues besides dashed lines. | `Tower.tsx`; shots `10`, `14`, `17` |
| 8 | **No life in the scene.** The only motion is a bounce (`pop` with overshoot), a shake, a timer pulse and a tower tween. Nothing ambient: no clouds, birds, workers or light. You asked for exactly this. | `global.css` `@keyframes pop/shake/pulse/rise` |
| 9 | **Generic upbeat copy with exclamation marks**: "Not on our list. Keep trying!", "Your turn!", "Shared!", "Result copied. Paste it anywhere!", "…is out!", "…last engineer standing!". | `PartyGame.tsx`, `Results.tsx`, `useRound.ts` |
| 10 | **Decorative theme props**: a blueprint graph-paper background over every page, and a hazard-stripe bar on the daily card. Both are on-theme but are applied as wallpaper rather than meaning anything. | `body` background; `.hazard` |
| 11 | **System font for all body text**, so half the typographic identity is the OS default. | `--font-body: system-ui…` |
| 12 | **Flat hierarchy on data screens.** Stats is 18 identical bar rows plus 14 more; Results shows a 44-answer chip cloud per prompt. Nothing leads the eye. | shots `17`, `21` |

None of these were found: purple/indigo gradients, gradient text, glassmorphism (the blurred header was removed in Phase 5), emoji used as UI icons (✓ appears in text in milestone labels and chips), stock images or fake stats.

## 3. Inconsistency counts (`global.css`)

| Property | Distinct values | Comment |
| --- | ---: | --- |
| font-size | **32** | 18 rem steps from 0.75 to 2 rem, 9 different `clamp()`s and 4 px values (10.5, 11.5, 15, 16 px). No scale. |
| letter-spacing | 10 | 0 to 0.3 em |
| line-height | 6 | |
| font-weight | 5 | 400/500/600/700/800 |
| spacing (margin, padding, gap) | **21** | 6, 10 and 8 px dominate. Off-scale values: 1, 2, 3, 5, 10, 14, 18, 26 and 28 px, and 0.4/0.8 em. |
| border-radius | **10** | 999, 14, 12, 10, 9, 8, 6, 5, 4 and 0 px |
| box-shadow | 1 token | fine |
| colours | 52 custom properties; **1 raw hex outside the tokens** | Colour discipline is already good. |
| raw `px` occurrences | 284 | |
| inline `style={{}}` | 4 | dynamic widths and heights only, which is legitimate |
| `@keyframes` | 4 | pop (bouncy overshoot), shake, pulse, rise |

## 4. UX problems

**Play (most important)**
- On a phone the tower is never visible during a round (point 2 above). The payoff only appears on the results screen.
- Correct answers replace the input with a large beige reveal box. The +points and tier compete with a "Next prompt" button. Nothing happens in the world when you score.
- The timer is a thin bar with a number; the last 5 s turn red. It has no presence.
- Tier 0 and a miss look nearly the same: a grey pill in a beige box.
- With the keyboard open (390 px wide, roughly 500 px visible), the prompt, timer and input fit. The reward does not.

**Home**
- The SaaS hero eats the first screen on a phone. The daily CTA sits at roughly 60% of the screen height, and Practice is below the fold.
- The 18 topic chips on Home make Practice the visually heaviest block, though the daily is the main action.

**Results**
- The big number is good. Below it, the share preview, three buttons and a tower card stack up before the review.
- The review is a chip cloud of 30–44 answers per prompt, grouped by tier, with notes wrapped inside chips. It's hard to scan, and it lists alphabetically within a tier.

**Stats**
- 32 near-identical bar rows with no summary of where you're strong or weak.

**Party**
- The online seat grid wraps names letter by letter at 390 px ("Ad / a", "Be / a"), shot `67`. **This is a real bug.**
- The lost-hard-hat screen and game over are long lists of pills.

**States**
- Loading is a small card reading "Pouring the foundation…" on an otherwise empty page, shot `50`. It's not shaped like the content, so the layout jumps when the round appears.
- The 404, room-not-found and error screens are plain centred cards.

**Accessibility (current)**
- axe reports 0 violations on every screen in light and dark (e2e).
- Contrast tokens are documented (AA), and keyboard-only play is tested.
- Gaps: the timer's visual urgency is colour-only, and the review relies on tier colour plus tier headings (fine). Focus rings are the default blue outline.

**Performance (current)**
- Lighthouse mobile: performance 95–99, accessibility 100, best practices 100, CLS 0.
- Initial JS is 109 KB gzipped, under a 130 KB budget.
- Fonts have no size-adjusted fallbacks; CLS is 0 today only because the header shell holds the layout.

## 5. Code problems

- `global.css` is one 1,668-line file, organised by screen. The same patterns (card, kicker, spread, tag) are re-tuned per screen with raw values.
- Dead CSS: `.card-head`, `.grid-2` and `.site-footer` are never used. The other 25 "unreferenced" classes (`.tier-0`…`.tier-5`, `.pip-t*`, `.fe-v-*`, `.shake-*`, `.reveal-t*`) are built dynamically and are in use.
- The `hms` formatter is duplicated; `RoundRecord` assembly lives in a component (see §1).
- **The e2e tests select by CSS class** (`.reveal`, `.reveal .btn`, `.said-list`, `.seat`, `.turn-banner`, `.review-item`, `.lb-table`, `.room-code`, `.hero-title`). A redesign that renames classes would break them without any real regression. Before restyling, these should move to roles, labels and `data-testid` hooks.
- No visual regression check exists. The before set above is the baseline; I'd keep the capture script as `scripts/screens.ts` so every phase produces a matching after set.

## 6. Ranked: the 10 changes that would most improve how professional it looks

1. **One stage, not two cards.** Make the play screen a single full-bleed scene: the building and its world behind, the prompt, timer and answer bank in the middle on a translucent layer. When you answer, the bank clears, the building goes up, and the bank returns for the next prompt. *(Your direction.)*
2. **Redraw the tower as the signature visual**: real structural logic (core, floor plates, curtain wall, setbacks), a site with a crane and hoist, a skyline that falls away as you rise, and altitude bands (street, rooftops, clouds, birds, aircraft) that make height *felt*. It must stay readable at 390 px with the keyboard open.
3. **Ambient motion that means something**: clouds drifting, birds once you pass about 300 ft, a crane trolley moving while you type, window lights at dusk in dark mode. All of it turns off under reduced motion.
4. **Kill the card stack app-wide.** Use full-width bands, hairline rules and an explicit grid. At most one elevated surface per screen (a modal or the answer bank).
5. **A real type system**: one display face with character, one readable text face, tabular figures for scores and timers, and a 7-step scale (down from 32 sizes).
6. **Replace the SaaS hero**: Home opens on today's skyline (your tower so far, or a site waiting to be built) with the daily as the obvious action, plus practice, FE and party as plain rows.
7. **Rebuild the review as a ranked list, not a chip cloud.** Your answer is pinned. Answers are sorted rarest first with tier and note on one line each, collapsed to the top 10 with "show all".
8. **Tokens and scales**: 4 px spacing, 3 radii, 2 elevations, 2 easings. A lint rule then bans raw hex and px outside the token file.
9. **Copy pass**: dry, confident, no exclamation marks, buttons that say what they do ("Next prompt", "Copy result").
10. **States designed, not defaulted**: a loading skeleton shaped like the stage, plus designed 404, empty-stats, offline and room-not-found screens. Fix the party seat wrap bug at the same time.

## 7. Separate track (needs your approval; not part of the visual pass)

From your answers:
- **Missing answers.** Valid answers are often not on the list. Proposal: audit every prompt for recall gaps (targeting 40+ answers on broad prompts), add aliases, and use the next item to find real gaps.
- **"This should count" report button** on a rejected answer. It needs a small table plus an Edge Function, with a review queue like `judge_cache`.
- **Too textbook / too niche prompts.** Proposal: rewrite or retire the weakest 10–15%, judged on how many answers a working engineer could name in 25 s.

## 8. Originality note

Your direction (bank in the middle over the scene; answer → the bank clears → the building rises; ambient life) is a layout and interaction idea, which is fine to use. The redesign must not borrow Krillion's look. That means no ocean or creature motifs and nothing resembling its art or palette. Civillion's world is a city construction site rising into the sky.

## 9. Outcome (Phases 3–7, December 2026)

| Audit item | Where it stands |
| --- | --- |
| 1. Rounded cards everywhere, cards in cards | Play, Results and Home are full-bleed scenes with one elevated surface (the question box or the reveal board). Review is a ranked list, not cards. Settings, Account, Stats and the party still use one panel per screen (see the list below). |
| 2. Game and reward separated | Fixed. One stage: the box sits over the dimmed scene and the tower rises behind it on every screen size, including with the keyboard open. |
| 3. SaaS hero | Replaced by today's site: the daily over the skyline, then plain mode rows. |
| 4. Tracked-caps labels | Gone. One tracking token for the few small labels that remain. |
| 5. Pills everywhere | Topic and difficulty are plain text; tier badges keep a rank mark so tiers don't rely on colour. |
| 6. Icon on every heading | Removed from headings; icons stay in the nav and buttons only. |
| 7. Clip-art tower | Redrawn: curtain wall on a podium, exposed steel at the top, climbing crane, three-layer skyline, landmark datums, crown and spire when topped out. |
| 8. No life in the scene | Floors rise one at a time with lights flashing on, crane trolley runs, points count up, the sky deepens per prompt, Results tops out; ambient clouds, windows, beacons and birds. All off under reduced motion. |
| 9. Exclamation marks | None left in the copy. |
| 10. Blueprint wallpaper and hazard stripe | Removed. |
| 11. System font for body text | Atkinson Hyperlegible Next for text, Archivo for display and numerals, self-hosted with metric-matched fallbacks. |
| 12. Flat hierarchy on data screens | Results leads with the height, then the review ranked rarest first. Stats sorts topics by average points and marks FE areas Strong or Weak, but it is still three stacked panels of bar rows (see below). |
| §3 inconsistency counts | Font sizes 32 → 8, radii 10 → 3, shadows → 2, letter-spacing → 1 token; 0 raw px, colours or durations outside `tokens.css`, enforced by `npm run lint:css` (which also fails on undefined and unused tokens). |
| §4 party seat wrap bug | Fixed. |
| §5 tests selecting by class | Moved to roles, labels and `data-testid`. |
| §5 dead CSS | Removed, along with 16 unused tokens and an unused engine barrel file. |

Bugs found along the way and fixed: a Next click landing together with the reveal's auto-advance could skip a prompt (`useRound.next` now ignores the second call); the lost-life sound was written but never played; `robots.txt` was missing, so crawlers got the app shell.

Final checks (Phase 7): axe WCAG 2.1 AA 0 violations on every screen and state in both themes at 390 and 1280 px; axe best-practice rules 0; Lighthouse mobile performance 97–99, accessibility, best practices and SEO 100 on every route; initial JS 113.7 KB of a 130 KB budget.

### What a picky designer would still change

1. **Home on a phone**: the scene band is short (about 350 px) and the daily panel covers most of it, so the site barely reads. The tower should own the top half, with the daily as a slimmer strip.
2. **Settings, Account and Stats** are still a heading over one or more panels; Stats has no summary of where to study next, and its Reset link sits oddly indented under Recent rounds. They work and pass every check, but they don't belong to the world yet (a site-office feel: drawings, a title block, a revision table).
3. **Party is a single tall panel** with no scene. The interstitial and game over could use the same stage and tower as solo play, one tower per player.
4. **Very tall towers** (about 1,500 ft and up) shrink the curtain wall into horizontal stripes. It needs setbacks and a coarser bay rhythm at small scales.
5. **During the Results topping-out** the crane jib briefly crosses a landmark label.
6. **Two counting rhythms**: the HUD height steps a floor (13 ft) at a time while the board's points count smoothly.
7. **Light mode is quieter**: no stars, no deepening sky and no window flicker by design, so first light has less life than dusk. A low sun and long shadows would give it its own motion.
8. **Tier badges** meet AA but not AAA contrast (orange and yellow especially).
9. **Largest paint on play is 2.7 s** on simulated mobile, because the prompt waits for JavaScript and the topic bundle. A static stage skeleton in `index.html` would bring it under 2 s.
10. **The display-name field** in Settings is an empty box with no hint of where the name shows up until you read the label closely.
