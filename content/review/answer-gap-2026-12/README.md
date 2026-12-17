# Answer-gap pass, December 2026: drafter notes

Players reported that too many valid answers scored nothing. In this pass every prompt was re-drafted for recall:
for each prompt the drafter typed a long list of things players would plausibly enter, ran them through the real matcher
(`npm run content:try`), and added the missing valid answers and aliases. One file per topic lists what was added
and why, what was left out on purpose, and which facts were checked and where.

A separate skeptical-PE reviewer then checked only the additions (via `npm run content:diff`), without these notes.
Their cuts, retiers and fixes are logged in `content/review/<topic>.md` under "Answer-gap pass, December 2026 (review)",
followed by the owner follow-ups.

Result: 12,794 → 19,167 answers across the same 361 prompts. No prompt's id, topic, text, difficulty, FE areas or
addedOn changed.
