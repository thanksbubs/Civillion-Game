# Geotechnical: skeptical-PE review

Reviewed all 20 prompts and every answer for correctness, fit to the prompt, tier, aliases and notes.
Answers before: 697. After: 698 (0 cuts, 1 added by splitting a bad alias into its own answer). 4 retiers, 9 fixes.
Validator: 0 errors, 0 warnings. Sweep: 0 flagged.

- **FIX** `geo-retaining-wall-types` / "Combi-wall": removed alias "king pile wall"; in UK usage it also means a soldier pile (king post) wall, which is a separate answer.
- **RETIER** `geo-phase-relationships` / "Mass of water" 5→3: as basic as "Mass of solids" (tier 3); not a deep cut.
- **RETIER** `geo-lab-tests` / "California bearing ratio" 3→2: CBR is standard FE pavement/subgrade material; most students know it.
- **FIX** `geo-lab-tests` / "Atterberg limits": added aliases "liquid limit test", "plastic limit test", "Casagrande cup" (players naming the individual limit tests now score).
- **FIX** `geo-lab-tests` / "Unconfined compression test": added aliases "UCS", "UCS test", "unconfined compression".
- **RETIER** `geo-field-tests` / "Hollow stem auger" 4→3: the most common US drilling method; any working geotech knows it.
- **FIX** `geo-index-properties` / "Shrinkage ratio": note corrected; the ratio applies above the shrinkage limit, not "below the liquid limit".
- **FIX** `geo-consolidation` / "Preconsolidation pressure": added aliases "pc", "sigma c" (common textbook symbols p'c, σ'c).
- **FIX** `geo-lateral-earth-pressure` / prompt text: "theory, state or coefficient" → "theory, state, coefficient or term"; surcharge, hydrostatic and equivalent fluid pressure, tension crack depth and soil arching are valid lateral-pressure answers but not theories, states or coefficients.
- **FIX** `geo-bearing-capacity` / "Vesic": added alias "Vesic method" and a note (Vesić 1973 N gamma = 2(Nq + 1) tan phi).
- **RETIER** `geo-seepage-control` / "French drain" 4→2: widely known interceptor drain; not a deep cut.
- **FIX** `geo-tunneling-trenchless` / "Pipe umbrella": removed aliases "forepoling" and "spiling" (related but different pre-support: smaller bars/boards vs. a grouted pipe canopy).
- **FIX** `geo-tunneling-trenchless` / "Forepoling": added as its own tier 4 answer (aliases "spiling", "spiles", "forepoles") so the removed aliases still score correctly.

Checked and kept (no change): all USCS group and dual symbols against ASTM D2487 (5–12% fines duals; CL-ML, SC-SM, GC-GM for fines in the hatched zone; oven-dried LL < 0.75 organic criterion); ASTM designations in notes (D2487, D2488, D4253/D4254, D4829); slope stability methods (OMS/Fellenius, Bishop, Janbu, Spencer, Morgenstern-Price, Lowe-Karafiath, Corps of Engineers, Sarma, GLE); earth pressure names and dates (Jaky, Mononobe-Okabe, Seed-Whitman 1970, Mayne-Kulhawy, Steedman-Zeng 1990, Wood 1973, Bell 1915, Janssen 1895); bearing capacity names and dates (Prandtl, Reissner 1924, Meyerhof-Hanna 1978, Michalowski 1997); consolidation (Terzaghi 1925, Casagrande t50, Taylor t90, Barron 1948, Asaoka); Wakefield sheeting.

Sources checked:
- https://en.wikipedia.org/wiki/Unified_Soil_Classification_System
- https://en.wikipedia.org/wiki/Slope_stability_analysis
- Wakefield sheet piling: US patent 527,469 (patents.google.com/patent/US527469A) and Pile Buck sheet piling overview

## Verification pass
Verify-or-cut pass over the names, dates and ASTM designations the review kept from knowledge, plus a spot check of 10 tier-4/5 answers. No cuts.

- **FIX** `geo-bearing-capacity` / "Prandtl solution": note no longer says "1921"; sources date the punch solution to 1920 (Göttingen) with a 1921 ZAMM follow-up, so the note now says "about 1920".
- **FIX** `geo-consolidation` / "Terzaghi consolidation theory": note said "1925 theory"; Terzaghi first published it in 1923 and popularized it in *Erdbaumechanik* (1925). Note now says both.

Verified:
- "Jaky equation" (K0 = 1 − sin φ) and "Mayne-Kulhawy K0" (1982, K0–OCR): https://ascelibrary.com/doi/10.1061/AJGEB6.0001306
- "Seed-Whitman" (1970 simplification of M-O) and "Bell's equation" (1915, Rankine extended to cohesion): https://www.nrc.gov/docs/ML1115/ML11153A076.pdf, https://en.wikipedia.org/wiki/Lateral_earth_pressure
- "Steedman-Zeng" (Géotechnique 40(1), 1990; origin of the pseudo-dynamic method): https://www.arxiv.org/pdf/1501.04006
- "Wood's method" (Wood 1973, Caltech EERL 73-05, rigid non-yielding walls): https://thesis.library.caltech.edu/11816/
- "Janssen equation" (1895 silo pressure, wall friction and arching): https://arxiv.org/abs/cond-mat/0511618
- "Reissner" (1924 Nq) and "Michalowski" (1997 limit-analysis Nγ): https://pmc.ncbi.nlm.nih.gov/articles/PMC5011472
- "Meyerhof-Hanna" (1978, Can. Geotech. J., strong over weak layers): https://dalspace.library.dal.ca/items/9a61cf8c-9ed1-4664-90c6-f89743cfce4c
- "Vesic" (1973 JSMFD paper; Nγ = 2(Nq + 1) tan φ): https://ascelibrary.com/doi/10.1061/JSFEAQ.0001846
- "Barron radial consolidation" (1948 ASCE Trans.) and "Asaoka method" (1978, observational settlement prediction): https://www.cedd.gov.hk/filemanager/eng/content_100/p3a_c.pdf, https://www.jstage.jst.go.jp/article/sandf1995/36/3/36_3_31/_article
- "Simplified procedure" (Seed and Idriss 1971): https://www.ce.memphis.edu/7137/PDFs/Reference2/Youd%20ad%20Idriss.pdf
- ASTM designations: D2487 oven-dried LL < 0.75 (https://cdn.standards.iteh.ai/samples/62955/1a8894d343dd4aff8bac8a709a47cc0f/ASTM-D2487-06e1.pdf), D4829 expansion index (https://store.astm.org/d4829-21.html), D4253 vibratory table (https://store.astm.org/d4253-16.html)
- Spot check: "Greathead shield" (1869 Tower Subway; London tubes) and "Brunel shield" (Thames Tunnel, begun 1825, opened 1843): https://en.wikipedia.org/wiki/Tunnelling_shield
- Spot check: "Ishihara boundary curves" (1985): https://nap.nationalacademies.org/read/23474/chapter/9
- Spot check: "Cousins charts" (1978) and "Janbu charts" (1968): https://ascelibrary.com/doi/10.1061/AJGEB6.0000585
- Spot check: "Liquefaction severity number" (van Ballegooy et al., Christchurch): https://journals.sagepub.com/doi/full/10.1193/031813EQS070M
- Spot check: "Lowe-Karafiath" (side-force angle = average of ground and base slopes): https://www.eoas.ubc.ca/courses/eosc433/lecture-material/Krahn-2002HardyAddress.pdf
- Spot check: "Steady state of deformation" (Castro and Poulos): https://nehrpsearch.nist.gov/article/PB82-235508/XAB
- Spot check: "Franki pile" (pressure-injected footing, rammed dry-concrete base): https://en.wikipedia.org/wiki/Franki_piling_system
- Spot check: "Becker penetration test" (closed-end casing in gravels): https://research.engineering.ucdavis.edu/gpa/site-characterization/becker-drilling-penetration-testing

## Answer-gap pass, December 2026 (review)
Reviewed 284 added answers and 249 added aliases: 1 answer cut, 1 folded into an existing answer as aliases, 1 retiered, 1 alias cut, 2 notes corrected.
- geo-earthquake, "Volumetric strain": cut. A general mechanics quantity used inside seismic-settlement procedures, not a geotechnical earthquake term in its own right; too loose for an 86-answer prompt.
- geo-shear-strength, "Dilative behavior": removed as a separate answer; its name and aliases ("dilative", "dilatant behavior") are now aliases of the existing "Dilatancy" (same tier). Near-synonym of an existing answer.
- geo-rock-types, "Travertine": retiered 3 to 2. A familiar building and tile stone, as well known as obsidian or pumice.
- geo-bearing-capacity, "Nominal bearing resistance": cut alias "factored bearing resistance". Factored resistance is phi times nominal, a different quantity (the note already says so).
- geo-bearing-capacity, "De Beer shape factors": note softened to "Shape factors (1970) used in Vesic's bearing capacity equation." The old note said Hansen adopted them, which overstates the attribution.
- geo-ground-improvement, "Earthquake drains": note corrected. EQ drains are perforated geotextile-wrapped pipes of roughly 75 to 200 mm, not "large-diameter" drains.

## Obvious-answer pass review (2026-12-18)
- geo-consolidation, "Terzaghi consolidation theory": retiered 4 → 2 (moved down) and added alias "Terzaghi". Terzaghi's one-dimensional consolidation theory is the core of every undergraduate soils course, and "Terzaghi" is a natural answer, so 85 points was out of line. T1 is full (5), so T2.
- geo-uscs-symbols, dual symbols: added the ASTM D2487 group names as aliases (SW-SM "well graded sand with silt", SP-SM "poorly graded sand with silt", GW-GM, GP-GM, SW-SC, SP-SC, GW-GC, GP-GC likewise, SC-SM "silty clayey sand", GC-GM "silty clayey gravel"). Once group names became aliases of the single symbols, "poorly graded sand with silt" partial-matched SP and "well-graded gravel with clay" matched GW, which are wrong symbols.
- geo-slope-stability, "Toe circle": cut alias "toe". The toe of a slope is a different term, not a toe-circle failure.
- geo-slope-stability, "Slope circle": cut aliases "face failure" (a rock or MSE term, not Das's slope-circle mode) and "shallow slope circle" (not standard wording).
- geo-slope-stability, "Pore pressure ratio": cut aliases "pore water pressure" and "pore pressure". ru is a ratio (u/γh), not pore pressure itself. Added a new answer, "Pore water pressure" [T2] (alias "pore pressure"), because it is a valid slope-stability term in its own right.
- geo-ground-improvement, "Dynamic compaction": cut alias "deep compaction". It is a family that includes vibro compaction, so it does not name DDC. (The input still partial-matches Dynamic compaction at T1 through the alias "deep dynamic compaction". Tier impact is small.)
- Checked and kept: all other added aliases. USCS group names on single symbols match D2487 exactly (CL lean clay, CH fat clay, ML silt, MH elastic silt, SW/SP/GW/GP, SM/SC/GM/GC, CL-ML silty clay, Pt peat/highly organic soil). OL and OH are left without names because "organic clay/silt" applies to both. Also kept: new answers Optimum moisture content [T3, with Maximum dry unit weight], Unit weight [T2, index property], Oedometer test [T2], Toe circle [T3], Base circle [T4, "midpoint circle" correct per Das], Slope circle [T4] and Seismic waves [T2], and all 7 upward retiers, which were forced by the tier-1 cap of 5. The "steel pile"→H-pile, "roller"→smooth drum, "tamper"→hand tamper, "concrete retaining wall"→cantilever and "pipe lining"→CIPP generics map to the most common member, and the tier is no higher than the alternatives.

## New prompts review (2026-12-18)
Skeptical-PE pass on content/drafts/geotechnical.json. Every answer, tier and note read; 10-30 typical, misspelled and wrong inputs run per prompt through `content:try`. Final `content:drafts check --topic geotechnical`: 0 errors, 0 warnings, no SWEEP hits.

- geo-soil-types: 3 cuts, 1 retier, 1 added (plus aliases).
  - Cut "Cobbles" and "Boulders": these are particle-size classes outside the soil fraction (ASTM D2487 classifies only material under 3 in.), so they are not types of soil.
  - Cut "Fragipan": a pedological horizon, not a type of soil.
  - Retier "Gravel" T1→T0: it comes right after clay, sand and silt in a typical answer.
  - Added "Volcanic ash soil" [T3] and moved the alias "volcanic ash soil" off Andisol, so "volcanic ash" no longer earns a T5 USDA-order deep cut.
  - Aliases: "glacial drift"/"drift" on Glacial till. Removed "boulder clay" from Glacial till so that "boulders" no longer partial-matches till.
- geo-minerals: 0 cuts, 0 retiers, 1 added (Albite [T4], the sodium plagioclase end-member). Alias "calcium carbonate" added on Calcite. Wrong inputs checked: limestone, granite, basalt, marble, quartzite, obsidian, bauxite and bentonite (rocks or mineraloids) all score nothing.
- geo-pile-shaft-terms: 0 cuts, 0 retiers, 9 added.
  - "Driven pile" [T0]: before this, "driven pile" partial-matched Vibratory hammer.
  - Also added: Sheet pile [T2], Pile settlement [T2], Factor of safety [T2], Resistance factor [T3], Displacement pile [T3], Pile driving log [T3], Non-displacement pile [T4], t-z curves [T4].
  - Aliases: "steel pile" on H-pile; "pile capacity"/"bearing capacity" on Ultimate capacity; "drilled pile"/"drilled caisson" on Drilled shaft.
- geo-instrumentation: 0 cuts, 0 retiers, 1 added (Flow meter [T4], for seepage and relief-well flow). Aliases: "seismometer" on Seismograph; "SAA" on In-place inclinometer.
- geo-famous-ground-failures: 0 cuts, 0 retiers, 2 added: Shenzhen (Guangming) landslide, 2015 [T4], and Point Fermin / Sunken City, 1929 [T5]. All 81 dates, death tolls and mechanisms were checked; none needed a change. Wrong inputs (Tacoma Narrows, Hyatt Regency, Big Dig, Johnstown) score nothing.
- geo-boring-log-items: 0 cuts, 0 retiers, 1 added (Shear strength [T3]: Su from pocket penetrometer or Torvane). Alias "rock core" added on Core run. "density", "sample" and "core" stay vague on purpose because each is ambiguous.

## New prompts review, round 2 (2026-12-18)
Skeptical-PE pass on the 4 round-2 prompts in content/drafts/geotechnical.json. Every answer, tier and note read; 6-45 typical, misspelled and wrong inputs per prompt run through `content:try`. Final `content:drafts check --topic geotechnical`: 0 errors, 0 warnings, no SWEEP hits.

- geo-excavation-surprises: 0 cuts, 0 retiers, 0 added. Cut alias "nested boulders" on Glacial erratic (not standard wording).
- geo-built-underground: 0 cuts, 0 retiers, 5 added.
  - Added Underground power line [T2] and Underground utilities [T2]: "power lines" scored nothing and "utilities" partial-matched Vault.
  - Added Subsurface drain [T3] (French drain, drain tile, underdrain), Underground detention [T3] ("detention vault" was matching bank/utility Vault) and Dry well [T4] ("dry well" was matching Water well).
  - Aliases: "underground railway" on Subway (it was matching Tunnel); "hobbit house" on Earth-sheltered house.
- geo-pioneers: 6 cuts, 0 retiers, 2 added.
  - Cut textbook authors Das, Holtz, Coduto, Bowles, Craig and Kovacs: writing a widely used textbook does not make someone a pioneer, and no soil mechanics method or chart carries their names. Peck, Sowers, Mitchell, Lambe, Whitman and Taylor stay: they are pioneers or have named methods regardless of their books.
  - Added Hough [T5] (Hough method for settlement of footings on sand) and Goodman [T5] (rock mechanics, Goodman joint element).
- geo-report-contents: 0 cuts, 0 retiers, 3 added, 1 renamed.
  - Added SPT N-values [T2] (SPT, blow counts scored nothing), Shear strength parameters [T2] ("friction angle" was matching Coefficient of friction; cohesion scored nothing) and Permeability [T4] (hydraulic conductivity, for dewatering and infiltration).
  - Renamed "Seismic refraction" to "Geophysical survey" (its aliases already covered GPR and geophysics generally); "seismic refraction" kept as an alias.
  - Cut aliases "rock core recovery" and "rock mass classification" on Rock quality designation: core recovery and RMR/Q are different measures from RQD.

## Review: round 3 additions (2026-12-18)
Skeptical-PE pass on the 4 round-3 draft prompts in content/drafts/geotechnical.json and on every answer and alias added to existing prompts in content/topics/geotechnical.json (`git diff`). Checks after edits: `content:drafts check --topic geotechnical` 0 errors, `content:validate` 0 errors, `content:sweep` 0 flagged, sweep test green.

Counts: 4 draft prompts reviewed (4 kept, 0 cut); ~110 added answers/aliases on 24 existing prompts reviewed; 0 answers cut; 11 aliases cut; 0 retiers.

Existing prompts (added content only):
- geo-rock-types: cut alias "oolith" on Oolite (an oolith/ooid is the grain, not the rock).
- geo-lateral-earth-pressure: cut alias "lateral earth pressure" on Lateral earth pressure coefficient (echoes the prompt; would score for typing the prompt back).
- geo-slope-stability: cut alias "crown" on Crest of slope (the crown is landslide terminology for ground above the head scarp, not the slope crest).
- geo-built-underground: cut alias "power plant" on Underground power station and "lab" on Underground laboratory (bare generic words; most power plants and labs are not underground).
- Verified and kept: ASCE 7 Ss/S1, SDS/SD1 (= 2/3 SMS, SM1), Fa/Fv; Casagrande Q/R/S test names; USCS cobble 75-300 mm and boulder >300 mm limits; Bayou Corne (2012), Thredbo (1997), Xinmo (2017), Malin (2014); pioneer citations (Wellington ENR 1888, Reynolds dilatancy 1885, Smith 1960, Tokimatsu and Seed 1987, Olson and Stark, Bray and Sancio, Leps 1970, Lowe and Karafiath 1960).

Drafts:
- geo-landslide-triggers: kept. Cut alias "clay softening" on Clay swelling (different mechanism).
- geo-fill-materials: kept. Cut aliases "manufactured sand" and "mason sand" on Bedding sand (different products); cut "mine tailings" on Mine waste rock (tailings are fine processing residue, not waste rock).
- geo-projects-needing-geotech: kept. Cut "floodwall" on Levee and "revetment" on Seawall (different structures).
- geo-difficult-site-conditions: kept, no changes.

## Review: round 4 prompts (2026-12-18)
Skeptical-PE pass on the 6 round-4 draft prompts in content/drafts/geotechnical.json. Checks after edits: `content:drafts check --topic geotechnical` 0 errors, `content:sweep` 0 flagged.

Counts: 6 prompts reviewed, 6 kept, 0 cut, 0 reworded; 2 answers cut; 18 aliases cut; 2 retiers.

- geo-drill-rig-equipment: kept.
  - Cut alias "undisturbed sampler" on Shelby tube (piston, Pitcher and Denison samplers are undisturbed samplers too).
  - Cut aliases "shear vane" and "hand vane" on Torvane (the field vane and handheld vanes are different instruments).
  - Cut aliases "tremie pipe" and "grout tremie" on Bentonite grout pump (a tremie pipe is a separate piece of equipment).
  - Cut alias "double tube sampler" on Denison sampler (Pitcher is double-tube too).
  - Cut aliases "hammer energy measurement" and "energy calibration" on SPT Analyzer (activities, not equipment).
  - Retier Rope T3→T2 (rope and cathead is everyday SPT gear).
- geo-soil-description-words: kept. Overlaps geo-boring-log-items on many descriptor aliases but is under the 50% key-overlap limit and asks a different thing (the words, not the log fields).
  - Cut alias "relict structure" on Saprolitic (a feature of saprolite, not a synonym).
  - Cut alias "odor" on Organic odor (generic; petroleum odor is also an answer).
- geo-software: kept. Every program checked as real and either current or well known: Rocscience (Slide2/3, RS2 ex-Phase2, RS3, RSPile, Settle3, RocData, RocPlane, Swedge, Dips, Unwedge, RocFall, RocTopple), GeoStudio (SLOPE/W, SEEP/W, SIGMA/W, QUAKE/W, TEMP/W, CTRAN/W, AIR/W), Bentley (PLAXIS, gINT, OpenGround ex-Keynetix, Leapfrog via Seequent), Ensoft (LPILE, GROUP, SHAFT, APILE, PYWALL), Itasca (FLAC, FLAC3D, UDEC, 3DEC), Pile Dynamics (GRLWEAP, CAPWAP), GeoLogismiki (CPeT-IT, CLiq), CivilTech (LiquefyPro, AllPile, Shoring Suite), ADAMA (MSEW, ReSSA), FHWA (DRIVEN, SNAP-2), Oasys (Frew, Pdisp), Geosolve WALLAP, Golder GoldNail, FB-MultiPier, STABL family, UTEXAS, Optum G2, OpenSees, ZSoil, Midas GTS NX, DeepEX, DEEPSOIL, SHAKE family, UniSettle, Abaqus, GEO5. No cuts.
  - Cut alias "seep" on SEEP/W and "settle" on Settle3 (bare generic words).
  - Cut aliases "wave equation" and "wave equation program" on GRLWEAP (a method; other wave-equation programs exist).
- geo-slope-movement-signs: kept. Not a repeat: max overlap with any live prompt is 5 answers (ana-structural-distress-sign); geo-landslide-triggers and geo-slope-stability ask for causes and analysis terms, not field signs.
  - Cut Rockfall (a rapid failure type, not a sign of slow movement; fresh debris at the toe is already an answer).
  - Cut Rising piezometer levels (rising pore pressure is a precursor, not a sign that the slope is moving).
  - Retier Jackstrawed trees T4→T5 (keeps T5 non-empty; a true deep-cut term).
- geo-foundation-distress-signs: kept. No real overlap with geotechnical prompts (geo-settlement-causes asks for causes). It does share about 19 of 40 answers' keys with structural-analysis's ana-structural-distress-sign (sticking doors, sloping floors, stair-step cracks, drywall cracks, chimney separation ...), just under the 50% limit; the drafts check passes. Flagged to the maintainer, kept because the foundation-specific answers (bowing basement wall, horizontal wall crack, soil gap, pooling water, damp crawlspace, slab leak, sewer lateral) give it its own character.
  - Cut alias "cracked brick veneer" on Cracked stucco (different cladding; brick cracks already score under Stair-step cracks).
- geo-rock-mass-terms: kept.
  - Cut aliases "block size" and "block volume" on Volumetric joint count (Vb is a separate parameter).
  - Cut alias "residual friction angle of joints" on Basic friction angle (basic and residual friction angles differ).

## Review: round 5 prompts (2026-12-18)
Skeptical-PE pass on the 6 round-5 draft prompts in content/drafts/geotechnical.json. Checks after edits: `content:drafts check --topic geotechnical` 0 errors, `content:sweep` 0 flagged.

Counts: 6 prompts reviewed, 6 kept, 0 cut, 0 reworded; 0 answers cut; 10 aliases cut; 2 retiers; 3 notes fixed.

Overlap with the live bank (shared answer keys, by name or alias): geo-retaining-wall-failure-modes shares 14 of 43 with geo-settlement-causes (incidental: frost heave, piping, liquefaction ...) and is a different question from geo-retaining-wall-types, geo-lateral-earth-pressure and geo-bearing-capacity. geo-slope-stabilization shares 13 of 46 with hyd-streambank-stabilization, 11 with hyd-erosion-sediment-control and 11 with geo-ground-improvement; it is the only prompt on landslide repair (geo-slope-stability is analysis, geo-landslide-triggers is causes), so kept. geo-foundation-repair shares at most 5 with any prompt (geo-foundation-distress-signs asks for symptoms, geo-settlement-causes for causes). All well under the 50% limit.

Facts checked: Corps frost groups F1–F4 (F4 most frost-susceptible) could not be confirmed on an allowed source (Wikipedia's Frost heaving article cites CRREL but not the groups); kept, as it is long-standing USACE/FAA pavement practice, and flagged to the maintainer. ASTM D4718 (oversize-particle correction) could not be confirmed on an allowed source; the standard number was removed (alias and note), the answer kept. Siphon drains and electro-osmosis confirmed on Wikipedia's Landslide mitigation article.

- geo-retaining-wall-failure-modes: kept.
  - Cut alias "active pressure" on Excess lateral earth pressure (the active state is the normal design pressure, not a failure).
  - Cut alias "spalling" on Freeze-thaw damage (spalling also comes from rebar corrosion, its own answer).
- geo-compaction-test-failures: kept.
  - Cut aliases "undercompacted", "insufficient compaction", "not enough compaction" on Not enough passes (restate the failed test, not a reason).
  - Cut alias "ASTM D4718" on No oversize correction; note reworded without the standard number (unconfirmed, see above).
  - Fixed note on Overcompaction (over-rolling wet clay loses strength; it does not reliably "drop density").
- geo-frost-permafrost-terms: kept.
  - Cut alias "ground ice" on Excess ice (ground ice is all ice in the ground; excess ice is the part beyond pore volume).
- geo-slope-stabilization: kept.
  - Cut alias "vertical drains" on Dewatering wells (vertical drains are wick/sand drains for consolidation).
  - Retier Horizontal drains T1→T2 (hydraugers are a practitioner answer, not a sophomore's first thought).
  - Fixed note on Siphon drains (dropped the unconfirmed "developed in France"; describes how they work).
- geo-foundation-repair: kept.
  - Cut alias "piers" on Push piers (also helical and drilled piers).
  - Cut alias "grouting" on Compaction grouting (four grouting answers in the prompt).
- geo-buried-pipe-design: kept.
  - Retier Soil-structure interaction T5→T3 (a familiar general term, not a deep cut).

## Review: round 6 prompts (2026-12-19)
Skeptical-PE pass on the 6 round-6 draft prompts in content/drafts/geotechnical.json. Checks after edits: `content:drafts check --topic geotechnical` 0 errors, `content:sweep` 0 flagged.

Counts: 6 prompts reviewed, 6 kept, 0 cut, 0 reworded; 0 answers cut; 3 aliases cut; 1 retier.

- geo-compacted-fill-structures: kept. Breakwater, jetty, groin and riprap revetment read as "rock fill" structures, so they stay under the current text.
  - Cut alias "abutment" on Bridge approach embankment (an abutment is usually a concrete substructure, not the fill).
  - Retier Airfield fill T3→T2 ("runway" is a fairly common answer here).
- geo-why-deep-foundations: kept, no changes. V-zone note checked: NFIP requires new buildings in coastal high hazard areas to be elevated on pilings or columns.
- geo-tunnel-parts: kept, no changes.
- geo-ground-anchor-types: kept.
  - Cut alias "guy wire" on Guy anchor (the wire is not the anchor).
  - Cut alias "anchor rod" on Tie rod (AISC's term for column anchor bolts cast into concrete, a different thing).
- geo-drilled-shaft-problems: kept, no changes. Each problem checked as a real, correctly named drilled-shaft construction issue (caving/sloughing, groundwater inflow, obstructions, soft or dirty bottom, necking, voids and soil/slurry inclusions, slurry loss, cage uplift and racking, tremie seal loss, concrete contamination, stuck casing, casing-pull arching, filter cake, bleed channels, rock-socket smear, slurry sand content).
- geo-retaining-wall-parts: kept, no changes.
