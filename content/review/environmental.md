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

## Verification pass
Verify-or-cut pass over the regulatory dates and numeric facts the review kept from professional knowledge, plus a spot check of 11 tier-4/5 eponyms. No cuts or fixes were needed.

Verified:
- "Surface Water Treatment Rule" (June 29, 1989, 54 FR 27486): https://www.govinfo.gov/content/pkg/FR-1994-07-29/html/94-17650.htm
- "Oil Pollution Act" (1990, after Exxon Valdez): https://en.wikipedia.org/wiki/Oil_Pollution_Act_of_1990
- "EPCRA" (1986, creates TRI, SARA Title III) and "SARA" (1986): https://en.wikipedia.org/wiki/Emergency_Planning_and_Community_Right-to-Know_Act
- "HSWA" (Nov 8, 1984; land disposal restrictions; Subtitle I USTs): https://epa.gov/hw/historical-information-about-hazardous-waste-land-disposal-restrictions-ldr-program
- "LT2ESWTR" (Jan 5, 2006; Cryptosporidium): https://www.federalregister.gov/documents/2006/01/05/06-4/national-primary-drinking-water-regulations-long-term-2-enhanced-surface-water-treatment-rule
- "Ground Water Rule" (Nov 8, 2006; fecal contamination): https://www.federalregister.gov/documents/2006/11/08/06-8763/national-primary-drinking-water-regulations-ground-water-rule
- "Revised Total Coliform Rule" (Feb 13, 2013; E. coli MCL): https://www.govinfo.gov/content/pkg/FR-2013-02-13/html/2012-31205.htm
- "Ocean Dumping Act" (MPRSA, 1972): https://en.wikipedia.org/wiki/Marine_Protection,_Research,_and_Sanctuaries_Act_of_1972
- "Pollution Prevention Act" (1990, national pollution-prevention policy): https://en.wikipedia.org/wiki/Pollution_Prevention_Act_of_1990
- "Water Quality Act of 1987" (NPDES stormwater; CWSRF): https://en.wikipedia.org/wiki/Water_Quality_Act_of_1987
- "Rivers and Harbors Act" (1899; permits for work in navigable waters; Refuse Act): https://en.wikipedia.org/wiki/Rivers_and_Harbors_Act_of_1899
- "Pasteurization" (70 °C for 30 min, Part 503 Appendix B PFRP): https://www.law.cornell.edu/cfr/text/40/appendix-B_to_part_503
- "Post-closure care" (30 years, 40 CFR 258.61) and "Alternative daily cover" (6 in. earthen cover, 258.21): https://www.law.cornell.edu/cfr/text/40/258.61, https://www.ecfr.gov/current/title-40/chapter-I/subchapter-I/part-258/subpart-C/section-258.21
- "Glucose-glutamic acid check" (198 ± 30.5 mg/L, SM 5210B): https://www.tn.gov/content/dam/tn/environment/water/ftc/wwt-info/tdec_ftc_bod-5210-b_2016.pdf
- "Phenolphthalein alkalinity" (pH 8.3) and "Methyl orange alkalinity" (about pH 4.5): https://www.whitman.edu/chemistry/edusolns_software/AlkalinityBackground.pdf
- "Grains per gallon" (17.1 mg/L as CaCO3) and "German degrees of hardness" (10 mg/L CaO): https://en.wikipedia.org/wiki/Hard_water
- "Temperature correction" (theta about 1.047 for k1): https://www.engineering.iastate.edu/~tge/ce326/BOD-DO-SAG-CE326.pdf
- Spot check: "Kraus process" (digester supernatant fed to return sludge for nutrient-deficient waste): https://www.tpomag.com/online_exclusives/2024/07/treatment-plant-operator-exam-study-guide-answers-24-7-24
- Spot check: "Wuhrmann process" (post-anoxic, endogenous carbon) and "Ludzack-Ettinger" (pre-anoxic, no internal recycle; Barnard added it in 1973): https://repository.lib.ncsu.edu/server/api/core/bitstreams/0af847a9-1f81-4b5e-8c1c-b1b8a4ce96e4/content, https://intechopen.com/chapters/65973
- Spot check: "Westbank process" (BC plant; influent/fermentate split between anaerobic and anoxic zones): https://www.epa.gov/system/files/documents/2022-08/Innovative%20Nutrient%20Removal%20Technologies%20Report.pdf
- Spot check: "VIP process" (Virginia Initiative Plant, HRSD) and "Johannesburg process" (nitrate kept out of the anaerobic zone): https://www.waterandwastewater.com/hampton-roads-sanitation-district-virginia-initiative-plant-norfolk/, https://open.uct.ac.za/server/api/core/bitstreams/aeb8740f-39c0-46c8-81c3-2dcd6c150ec0/content
- Spot check: "Churchill equation", "Owens-Gibbs equation" (shallow streams), "O'Connor-Dobbins equation": https://xon.sdsu.edu/onlineoxygenation.php
- Spot check: "Fujimoto method" (graphical k and L0 method, Fujimoto 1961): https://www.inderscience.com/filter.php?aid=60443
- Spot check: "Ryznar stability index" (2pHs − pH) and "Puckorius scaling index" (uses equilibrium pH): https://metricgate.com/docs/ryznar-stability-index/
- Spot check: "Aggressive index" (AWWA C400 criterion for asbestos-cement pipe): https://nap.nationalacademies.org/read/325/chapter/4

## Answer-gap pass, December 2026 (review)

Reviewed 349 added answers and 195 added aliases: 8 answers cut (2 of them folded into aliases of existing answers), 0 retiered, 8 aliases cut.

- env-drinking-water-treatment-process, "Residuals handling": cut. Sludge handling is a plant process, but it doesn't treat drinking water, so it's off-prompt.
- env-water-chemistry-hardness, "Precipitative softening": folded into "Lime-soda softening" as aliases ("precipitative softening", "precipitation softening"). It duplicates that answer under another name. Dropped its vague aliases "chemical precipitation" and "precipitation".
- env-landfill-solid-waste, "Subgrade", "Slope stability", "Moisture content", "Gas blower", "Baler": cut as padding on an 88-answer prompt. The first three are generic geotechnical terms, not landfill terms. The last two are minor equipment no player would type.
- env-stormwater-pollutant, "Ammonia": folded into "Nitrogen" as aliases ("ammonia", "NH3"). It duplicated "Nitrogen", whose aliases already cover nitrate.
- env-stormwater-pollutant, "Bacteria" aliases "viruses", "virus": cut. A virus is not a bacterium.
- env-pathogen-indicator, "Norovirus" alias "calicivirus": cut. Calicivirus is the family, and the newly added "Sapovirus" is also a calicivirus.
- env-bod-do-sag-term, "Dilution water blank" alias "seed blank": cut. In Standard Methods 5210 B the seed control and the dilution water blank are separate checks.
- env-membrane-process-term, "Feed pressure" aliases "feed", "feed water": cut. Feed water is not feed pressure, and bare "feed" is too vague.
- env-membrane-process-term, "Pressurized membrane" aliases "pressure-driven", "pressure-driven membrane": cut. "Pressure-driven" classifies MF/UF/NF/RO by driving force. That is a different idea from the pressurized (vessel) configuration this answer means.

## Obvious-answer pass review (2026-12-18)

Reviewed 18 added answers, 100 added aliases and 5 retiers (all 1 → 2). 0 answers cut, 0 retiers, 12 alias changes (5 added to fix the open questions, 7 cut).

- env-treatment-chemical, bare "coagulant" scored Polymer (partial on its alias "coagulant aid"). "Coagulant" names a class (alum, ferric, PACl, polymers), not one chemical. Added aliases "aluminum coagulant" (Alum) and "ferric coagulant" (Ferric chloride), in line with the existing "aluminum salts"/"iron salts", so bare "coagulant" is now vague. "coagulant aid" stays on Polymer.
- env-remediation-technology, bare "ex situ" scored Bioremediation (via "ex situ bioremediation"). Ex situ is a category, not a technology. Kept "ex situ bioremediation" (removing it made that valid input miss) and added "ex situ thermal desorption" (Thermal desorption) and "ex situ soil washing" (Soil washing), both ex situ in the EPA FRTR matrix, so bare "ex situ" is now vague.
- env-pathogen-indicator, bare "bacteria" scored Total coliforms (via "coliform bacteria"). Added "fecal coliform bacteria" to Fecal coliforms, so bare "bacteria" now touches three answers and is vague.
- env-remediation-technology, "In situ thermal treatment" alias "ISTH": cut. Not a standard acronym (ISTT, ISTR, ISTD are).
- env-wastewater-treatment-process, "Trickling filter" alias "biofilter": cut. In US practice a biofilter is usually an odor-control unit or a biological aerated filter, not a trickling filter. "biological filter" (UK name) and "biotower" stay.
- env-wastewater-treatment-process, "Tertiary filtration" alias "filters": cut. It made bare "filter" (otherwise vague across five filter answers) score a tier-3 answer.
- env-activated-sludge-parameter, "Maximum specific growth rate" alias "specific growth rate": cut. The specific growth rate (mu) is not its maximum (mu max).
- env-environmental-law-regulation, "Section 404 permit" alias "individual permit": cut. NPDES and Title V also issue individual permits.
- env-environmental-law-regulation, "Title V permit" alias "air permit": cut. PSD/NSR construction permits and state minor-source permits are air permits too. (Bare "air permit" still reaches Title V by partial match on "air operating permit"; accepted as the most common meaning.)
- env-water-chemistry-hardness, "mg/L as CaCO3" alias "ppm": cut. ppm is a concentration unit, not the "as CaCO3" convention; "ppm as CaCO3" stays.
- Checked and kept: all other added answers and aliases (water main pipe materials, corp stop, sed/MF/UF/screens/KMnO4 pre-oxidation, T&O control, arsenic and nitrate removal, conventional treatment, the new water quality parameters, relief sewer, drop structure, secondary treatment, nutrient-removal and membrane aliases, aldehydes as ozonation DBPs, NPDES "402", Section 401 "401", RCRA Subtitles C/D, NWP/Corps permit, BOD k-terms, dilution water, softening aliases, landfill gas collection), and the 5 retiers (Smoke, Soda ash, Hard water, Compaction, Reuse; tier-1 caps forced them). Spot-checked with content:try.

## New prompts review (2026-12-18)
- env-dont-flush-down-drain: 0 cuts / 0 retiers / 1 added. Added Bones (T3, garbage-disposal staple). Aliases: napkins, paper napkins on Paper towels. Bare "paper" still scores Paper towels via partial (intended; owner allow-lists at merge). Adding "paper" as an explicit alias was tried and reverted: it made "toilet paper" (fine to flush) score via partial.
- env-environmental-disaster: 0 cuts / 0 retiers / 1 added. Added Gulf of Mexico dead zone (T3). Alias: "bp" on Deepwater Horizon.
- env-air-pollution-control: 0 cuts / 0 retiers / 0 added. Aliases: absorber, absorption tower/column, gas absorption on Packed tower ("absorber" had fuzzed to the carbon adsorber); condensation on Condenser; lime scrubber on FGD.
- env-site-contaminant: 0 cuts / 0 retiers / 1 added. Added Ethylene dibromide / EDB (T5, leaded-gasoline lead scavenger found at old UST sites).
- env-sampling-lab-method: 1 cut / 1 retier / 6 added. Cut Chain of custody (it's a form, not a device, sample type or analysis method). Retier: COD digestion renamed COD test, moved T3 to T2 with COD and chemical oxygen demand added as aliases ("COD" scored nothing before). Added BOD test (T0; "BOD" scored nothing), pH test strips (T2), Solids analysis/TSS (T2), Coliform test (T2), Monitoring well (T2), DPD method (T3). Alias: "pH" on pH meter.
- env-eis-resource-section: 0 cuts / 0 retiers / 0 added. Aliases: section 106 (Cultural resources), section 404 and WOTUS (Wetlands), ESA, Endangered Species Act and section 7 (Endangered species), fish, fisheries, biology and biological (Wildlife), safety (Public health and safety).

## New prompts review, round 2 (2026-12-18)
- env-renewable-energy: 0 cuts / 0 retiers / 0 added. Spot checks (solar, wind, hydro, fission, wind mill, batteries, tidal stream, biofuels) all score; coal, natural gas, oil, LNG, electric car correctly score nothing.
- env-greenhouse-gas-climate-term: 0 cuts / 0 retiers / 1 added. Added Carbon monoxide (T4, indirect greenhouse gas per IPCC/EPA inventory). Before this, "carbon monoxide" fuzzed to Carbon dioxide at T0. Known leniency: a bare "nitrogen" scores Nitrogen trifluoride (T4) via partial; no clean content fix.
- env-reactor-kinetics-term: 0 cuts / 0 retiers / 2 added. The prompt already counts trickling filters, RBCs and digesters as reactor types, so added Activated sludge reactor (T2, aliases: activated sludge, aeration tank/basin, oxidation ditch) and Lagoon (T3, stabilization/oxidation pond). Alias: chemostat on CMFR.
- env-concentration-loading-unit: 5 cuts / 0 retiers / 5 added. Reworded the prompt to "…concentration, flow, loading or water quality" so NTU, color, odor, conductivity and pH units fit. Cut dBA (sound level, not concentration/flow/loading), mrem/yr (dose), Microns (length), Acre-feet (volume, not flow), mg-min/L CT (concentration x time, a disinfection dose). Renamed Becquerel to Bq/L (activity concentration). Added m3/d (T2; "m3/d" had partial-matched kg/m3·d at T4), gpm/ft2 (T2, filter loading rate), L/min (T3), lb/ft2/day (T4, clarifier solids loading), m3/m2·d (T4, SI overflow rate). Aliases: lbs per day, pounds/day on lb/day; cfm, cubic feet per minute on scfm. Tiers checked: kg/m3·d and lb BOD/1000 ft3/day stay T4 (volumetric organic loading in SI and US units; designers know them, students and most generalists don't, and they are hard to type in 25 s).

## Review: round 3 additions (2026-12-18)

Reviewed 4 new draft prompts (env-pollution-source, env-recyclable-material, env-water-conservation, env-carbon-footprint-reduction; all kept) and the additions to 14 existing prompts (11 added answers, ~45 added aliases). 1 answer cut, 0 retiers, 18 aliases cut, 1 answer split out, 2 sweep allow-list entries replaced by explicit aliases.

Existing prompts (content/topics/environmental.json):
- env-air-pollution-control, "Tall stack": cut. Stack height is dispersion, not control; CAA section 123 bars crediting stack height above GEP as an emission limitation. A PE would mark it wrong.
- env-drinking-water-treatment-process, "Clearwell storage" alias "contact time": cut. Contact time (CT) is a disinfection parameter, not the clearwell.
- env-dont-flush-down-drain, "Household hazardous waste" aliases "Drano", "drain cleaner": cut. Drain cleaner is made to be poured down a drain. "bleach" and "cleaning products" stay (on EPA HHW lists).
- env-environmental-disaster, "Amazon deforestation" alias "Amazon rainforest": cut. A place, not a disaster.
- env-sampling-lab-method, "Kemmerer bottle" aliases "water sampler", "water sampling bottle": cut. Generic; the Van Dorn sampler on the same prompt is also a water sampling bottle.
- env-greenhouse-gas-climate-term, "Glacier retreat" aliases "Arctic sea ice loss", "sea ice loss": cut. Sea ice is frozen seawater, not glacial ice. "polar ice caps" and "ice caps" stay.
- env-greenhouse-gas-climate-term, "Greenhouse gas emissions" aliases "greenhouse gas", "greenhouse gases", "GHG", "GHGs": cut. They repeat the prompt's own category ("Name a greenhouse gas") and would score a non-answer. "emissions", "carbon emissions", "GHG emissions", "CO2 emissions" stay.
- Checked and kept: Looped main, Rechlorination station, Pathogens, Vehicle exhaust (EPA treats vehicle and diesel exhaust as air pollutants), Biological pollutants (EPA indoor-air category), Ozone hole, Acid rain, Amazon deforestation, Renewable energy, and the other added aliases (water line, tower, pressure regulator, oxygen, water hardness, salt, sulfur, parasites, clay, ocean plastic, fuel, dams, energy storage, climate change).

Drafts (content/drafts/environmental.json):
- env-pollution-source, "Leaking underground storage tanks" alias "tanks": cut (too generic).
- env-pollution-source, "Agricultural burning" aliases "prescribed burns", "controlled burns": cut. Prescribed burns are forest and range management, not agriculture.
- env-water-conservation, "Shower instead of bath" alias "bath": cut. "bath" alone names the opposite of the answer.
- env-carbon-footprint-reduction, "Smart thermostat": aliases "thermostat", "lower the thermostat", "adjust thermostat" were a behaviour, not the device. Split into a new answer "Adjust the thermostat" (T1; thermostat, lower/turn down the thermostat, turn down the heat).
- Sweep allow-list: "paper|env-pollution-source" and "public|env-carbon-footprint-reduction" were stale (drafts are not in the live sweep, so the sweep test failed). Replaced by explicit aliases "paper" (Paper mills) and "public" (Public transit), which give the same result.
- Fit: env-carbon-footprint-reduction is lifestyle-heavy but on-topic for environmental engineering and carries engineering deep cuts (low-carbon concrete, mass timber, LDAR), so it is kept.

## Review: round 4 prompts (2026-12-18)

Reviewed 6 draft prompts: 6 kept, 0 cut, 0 reworded. 1 answer cut, 0 retiers, 5 aliases cut, 1 alias replaced, 2 notes fixed.

- env-site-assessment-term, "Phase II ESA": cut. It is the prompt's own words ("phase 2" would score); its one distinct alias, subsurface investigation, is covered by Soil borings / Direct push.
- env-site-assessment-term, "ASTM E1527" alias "astm standard": cut (too generic).
- env-site-assessment-term, "Vapor encroachment screening" alias "vapor intrusion": cut. Vapor intrusion is the migration process; vapor encroachment screening (ASTM E2600) is the screen for it.
- env-site-assessment-term, "User questionnaire" alias "user": cut (too generic). "user responsibilities" (E1527 Section 6) stays.
- env-site-assessment-term, "Specialized knowledge" alias "actual knowledge": cut (a different term).
- env-site-assessment-term, "ASTM E1903" note: fixed. E1903 has been a standard practice (not a guide) since 2011; current edition E1903-19.
- env-hazardous-waste-term, "Bevill exclusion" note: fixed to list all its wastes (mining and mineral processing, fossil-fuel combustion, cement kiln dust), not just mining.
- env-fish-kill-cause, "Rotenone" alias "antimycin": cut (a different piscicide).
- env-boil-water-advisory-reason, "Open tank hatch" alias "tank vent screen" replaced by "missing vent screen" (the screen itself is not the cause).
- Verified (flagged as written from memory): RCRA ignitability = liquid flash point < 60 °C (140 °F), 40 CFR 261.21; corrosivity = aqueous pH ≤ 2 or ≥ 12.5, 261.22 (both checked on Wikipedia, which cites the CFR). LQG 90-day / SQG 180-day accumulation limits (40 CFR 262.17 / 262.16) are correct. E1527-21 terms CREC, HREC, approximate minimum search distance (AMSD), the 180-day / one-year viability of a Phase I report, and User's Responsibilities (Section 6) are all E1527 terms; kept. D-code ranges (D001–D043), VSQG replacing CESQG and episodic generation (2016 Generator Improvements Rule), Subpart P pharmaceuticals, and the 2024 CERCLA designation of PFOA/PFOS checked and kept.
- env-community-noise-source and env-septic-system-part: no changes.

## Review: round 5 prompts (2026-12-18)

Reviewed 6 draft prompts: 6 kept, 0 cut, 0 reworded. 1 answer cut, 3 retiers, 6 aliases cut, 1 note added.

- env-environmental-pioneer-figure, "Louis Pasteur": cut. Germ theory and pasteurization made him a microbiology pioneer, not an environmental figure. Robert Koch stays, with a note on his water link (cholera germ 1884; Altona's sand filters in the 1892 Hamburg epidemic).
- env-environmental-pioneer-figure, "Theodore Roosevelt" alias "tr": cut (two letters, too generic). "John Snow" alias "jon snow": cut (the fictional character, a different person).
- env-environmental-pioneer-figure: checked every person on en.wikipedia.org or from standard references. All real and tied to the field. Checked notes: Leal and Fuller's Boonton Reservoir chlorination for Jersey City (1908), Wolman and Enslow (1919), Hering Medal (ASCE), Nixon (NEPA Jan 1 1970; EPA reorganization plan 1970), Denis Hayes (first Earth Day coordinator), Lady Bird Johnson (Highway Beautification Act 1965), Streeter-Phelps Ohio River study (1925). Kept Thomas Midgley (leaded gasoline and CFCs make him a central figure in environmental history, even though he harmed the environment).
- env-tap-water-tastes-off: checked that each cause changes the look, smell or taste of the water. All do (methane through fizzing or cloudiness, chloramine through a chlorinous taste, the anode rod through H2S in hot water). "Smelly sink drain" is kept because utilities list it as the usual cause of a "water smells" complaint. No changes.
- env-treatment-plant-worker-hazard, "Sulfuric acid" alias "acid": cut (too generic; the list has several acids). "Hot surfaces" alias "burns": cut (also means Chemical burns).
- env-pollution-bioindicator: retiers. Benthic macroinvertebrates T1 to T0 (the standard first answer from environmental students). Stoneflies T0 to T1 and Caddisflies T0 to T1 (mayflies are the household name; the other EPT orders are less familiar). "Oysters" alias "mussel watch": cut (a NOAA program that mostly samples mussels, not an organism).
- env-methane-source, "Human flatulence" alias "people": cut (vague).
- env-contaminant-fate-transport: no changes. It shares about 8 groundwater terms with hyd-groundwater-wells (seepage velocity, retardation factor and others), well under the near-duplicate line and framed around contaminants.
- Overlap check: env-tap-water-tastes-off vs env-water-quality-parameter and env-boil-water-advisory-reason, env-treatment-plant-worker-hazard vs job-jobsite-hazard, and env-methane-source vs env-pollution-source and env-greenhouse-gas-climate-term. Each shares some answers but asks a different question. None feels like a repeat.

## Review: round 6 prompts (2026-12-19)

Reviewed 6 draft prompts: 6 kept, 0 cut, 0 reworded. 0 answers cut, 0 retiers, 1 answer added (split out), 6 aliases moved or cut.

- env-construction-dust-control, "Polymer dust palliative": moved the generic aliases "dust suppressant", "chemical dust suppressant", "dust palliative" and "palliative" off it (they name the whole class, which also covers calcium chloride, lignin sulfonate and brine, not polymers in particular) to a new answer "Chemical dust suppressant" (T2; also "chemical palliative").
- env-wwtp-permit-exceedance, "Whole effluent toxicity failure": cut alias "wet". Bare "wet" reads as wet weather, which would have scored a T4 for the T0 "Heavy rain" idea. "wet test" and "whole effluent toxicity" still score.
- env-construction-wildlife-protection, "Turbidity curtain": cut alias "floating boom" (an oil-spill containment boom is a different device).
- Checked and kept: low-alkalinity note (nitrification consumes alkalinity), trichloramine note (indoor pool air), cross bore note, activated sludge diffusion, iron sponge (H2S removal from digester gas), bipolar ionization (marketed and used for odor control at plants), P-trap (keeps sewer gas out of a building), pigging (removes slime layer that makes sulfide).
- env-sewer-odor-control, env-indoor-air-quality, env-sewer-overflow-cause: no changes.
