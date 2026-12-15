# Review log: environmental

Skeptical-PE review of all 20 prompts in `content/topics/environmental.json`.
Answers: 732 before, 731 after (2 cuts, 1 addition). No retiers were needed; tiering was sound throughout. No prompt needs retiring.
`validate-content.ts --topic environmental`: 0 errors, 0 warnings. `sweep.ts --topic environmental`: FLAGGED 0.

- **FIX** `env-drinking-water-treatment-process` / "Enhanced coagulation": removed alias "enhanced softening" (a separate Stage 1 D/DBPR TOC-removal technique, not the same process).
- **FIX** `env-water-quality-parameter` / "UV254": removed aliases "SUVA" and "specific UV absorbance" (a derived parameter, UV254/DOC, not UV254 itself).
- **FIX** `env-water-quality-parameter` / "Specific UV absorbance": added as tier 5 (alias "SUVA") so the term removed above still scores, with a note.
- **FIX** `env-air-pollutant` / "Carbon dioxide": added a neutral note (Massachusetts v. EPA, 2007, held GHGs are CAA air pollutants), with no claim about the current endangerment finding.
- **CUT** `env-wastewater-treatment-process` / "Septic tank": an onsite system, not a liquid-stream unit at a municipal plant as the prompt asks.
- **FIX** `env-wastewater-treatment-process` / "Post-aeration": removed alias "step aeration cascade" (odd alias, too close to "step aeration", which belongs to Step feed).
- **FIX** `env-wastewater-treatment-process` / "Biological aerated filter": removed alias "biologically active filter" (that is the drinking-water biofiltration term, a different thing).
- **FIX** `env-wastewater-treatment-process` / "Deep shaft aeration": note no longer claims a specific depth ("often 100 m or more"). It now says only that the shaft is very deep and its hydrostatic pressure boosts oxygen transfer.
- **FIX** `env-treatment-chemical` / "Orthophosphate": removed alias "corrosion inhibitor" (generic; polyphosphates and silicates in this prompt are also corrosion inhibitors).
- **FIX** `env-environmental-law-regulation` / prompt text: "Name a US environmental law, regulation or permit program" → "Name a US environmental law, regulation, permit, or required plan or study". The existing answers EIS, EA, SWPPP and SPCC plan are documents, not laws or programs. The id, difficulty and addedOn are unchanged.
- **FIX** `env-environmental-law-regulation` / "Lead and Copper Rule": note reworded to "revisions issued in 2021 (LCRR) and 2024 (LCRI)", which is true whatever happens to those revisions later.
- **FIX** `env-environmental-law-regulation` / "Prevention of Significant Deterioration": renamed to "New Source Review" (aliases NSR, Prevention of Significant Deterioration, PSD, PSD permit). The old answer had NSR as an alias, but NSR is the umbrella program that includes PSD. The note now explains PSD versus nonattainment NSR.
- **FIX** `env-pathogen-indicator` / "Bacteroides": removed alias "microbial source tracking" (a method, not an organism).
- **FIX** `env-bod-do-sag-term` / "Mixing equation": removed alias "mixing zone" (a regulatory dilution area, not the flow-weighted mixing equation).
- **CUT** `env-stormwater-pollutant` / "Construction site sediment": same pollutant as tier-0 "Sediment"; it let a player score tier 3 for a restated tier-0 answer.
- **FIX** `env-activated-sludge-problem` / "Gordonia amarae": note now says "Formerly Nocardia amarae" so players see how it relates to "Nocardia foaming".

Checked and kept, with no change: the regulatory dates (SWTR 1989, OPA 1990, EPCRA/SARA 1986, HSWA 1984, LT2ESWTR and GWR 2006, RTCR 2013, MPRSA 1972, PPA 1990, Water Quality Act 1987, Rivers and Harbors Act 1899). Also kept: the Part 503 PFRP pasteurization (70 °C, 30 min), the Subtitle D 30-year post-closure care and 6-in. daily cover, the BOD GGA check (198 mg/L), the alkalinity endpoints (pH 8.3 and 4.5), 1 gpg = 17.1 mg/L, and 1 °dH = 10 mg/L as CaO. "theta" stays as the alias for the temperature correction coefficient, the standard symbol for it in Metcalf & Eddy.

Allow-list proposal: none. "HELP model" was tried as a new alias on "Hydrologic Evaluation of Landfill Performance" but fell to core key "help" (a common word) and was dropped. Players can still type "EPA HELP model".

Sources checked:
- en.wikipedia.org/wiki/Massachusetts_v._Environmental_Protection_Agency (2007 holding that GHGs are air pollutants).
- Standard references, from professional knowledge: Metcalf & Eddy *Wastewater Engineering*, Davis & Cornwell *Introduction to Environmental Engineering*, 40 CFR 141, 258 and 503. These were not re-fetched; no item rests on them alone in a way the review could not confirm.
