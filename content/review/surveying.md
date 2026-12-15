# Surveying: skeptical-PE review

Reviewed all 20 prompts and every answer for correctness, fit to the prompt, tier, aliases and notes.
Answers before: 692. After: 691. 1 cut, 2 retiers, 5 fixes.
Validator: 0 errors, 0 warnings. Sweep: 0 flagged.

- **FIX** `sur-instruments` / "Metal detector": renamed to "Magnetic locator" (the fluxgate instrument surveyors actually use for buried iron); aliases now "mag locator", "magnetometer", "metal detector"; note updated.
- **FIX** `sur-famous-surveyors` / "Joshua Fry": note no longer claims he taught George Washington surveying (not supported by sources); now cites the Fry-Jefferson map of Virginia.
- **FIX** `sur-famous-surveyors` / "Thomas Jefferson": note reworded to what is verifiable (son of surveyor Peter Jefferson; his 1784 land committee report led to the rectangular survey system).
- **CUT** `sur-plss` / "Closing jog": could not confirm "closing jog" or its alias "convergency offset" as BLM Manual terms from an authoritative source.
- **RETIER** `sur-datums` / "NATRF2022" 2→3: still in beta (NGS beta tools released Sept 2026); few students or EITs would type it.
- **RETIER** `sur-datums` / "NAPGD2022" 2→3: same reason.
- **FIX** `sur-traverse` / "Standard error of unit weight": replaced alias "reference variance" (its square, a different quantity) with "standard deviation of unit weight" and "reference standard deviation".
- **FIX** `sur-coordinate-systems` / "SPCS2022": removed redundant alias "SPCS 2022" (same key as the name; still matches).

Not changed, noted for the record: `sur-errors` / "Human error" keeps the alias spelled "personalerror". It normalizes to the same key as "personal error", so "personal error(s)" typed by a player matches exactly. Writing it with a space makes the sweep word "person" partially match "Human error". The display name is unaffected.

Checked and kept (no change): US survey foot = 1200/3937 m, deprecated after Dec 31, 2022 (NIST/NGS); Gunter's chain (66 ft, 100 links, 1620); link 7.92 in; Texas vara, league and labor; curvature and refraction 0.0206 M²; arc-to-chord (t-T, second-term) correction; Mason-Dixon 1763–1767; Washington (Culpeper County surveyor, 1749) and Lincoln (Sangamon County deputy surveyor); NATRF2022/NAPGD2022/PATRF2022/SPCS2022 described as planned (official adoption still pending as of late 2026); PLSS terms (existent, lost, obliterated corner; standard and closing corners; proportionate measurement).

Sources checked:
- https://www.nist.gov/pml/us-surveyfoot and Federal Register 84 FR 55562 (2019) / 85 FR 62698 (2020) on deprecating the US survey foot
- https://en.wikipedia.org/wiki/Joshua_Fry
- https://en.wikipedia.org/wiki/Thomas_Jefferson
- NGS NSRS modernization status: https://geodesy.noaa.gov/datums/newdatums/FAQNewDatums.shtml and Iowa DOT NATRF2022 beta notice (Oct 2026)
- NGS ESSA TR CGS36 and NOAA Manual NOS NGS 5 (arc-to-chord / second-term correction)
- BLM Manual of Surveying Instructions (2009): host not reachable from this session, so "Closing jog" was cut

## Curation (after review)
- **FIX** `sur-plss` / "Lot": display name restored to the real PLSS term "Government lot" (aliases govt lot, gov lot, lot); "government" allow-listed in `content/sweep-allow.json`.
- **FIX** `sur-instrument-parts` / "Telescope standards": display name restored to "Standards" (the term for a theodolite's uprights), aliases telescope standards, uprights.
