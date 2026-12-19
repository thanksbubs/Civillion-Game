# Review log: fluids-hydraulics

Skeptical-PE review of all 20 prompts (643 answers before, 645 after: 2 cut, 4 added by splitting conflated aliases or fixing a junk match). Every answer was checked for correctness, fit to the prompt, tier, aliases and notes; facts tied to named people, dates, standards and roughness tables were checked against the sources below.
No prompt needed rewording; `flu-gvf-profiles` stays at 17 answers because it already lists every standard profile (M1–M3, S1–S3, C1, C3, H2, H3, A2, A3) and all five slope classes.

- **FIX** `flu-pressure-units` / "Technical atmosphere": removed alias "at" (common English word; would let junk input score tier 4).
- **FIX** `flu-pressure-measuring-devices` / "Ionization gauge": note rewritten (ion gauges cover high vacuum too, not only UHV).
- **FIX** `flu-pipe-materials` / "Steel": added alias "carbon steel" (common name).
- **FIX** `flu-pipe-materials` / "Drawn tubing": note rewritten (many textbook tables list glass/plastic as perfectly smooth, so "the smoothest entry" needed the source named).
- **FIX** `flu-dimensionless-numbers` / "Rouse number": note rewritten (definition includes the von Kármán constant).
- **RETIER** `flu-pressure-head-kinds` / "Water hammer pressure" 5→3: "water hammer" is a tier-0 idea and partially matches this answer; not a deep cut.
- **CUT** `flu-pressure-head-kinds` / "Partial pressure": a gas-mixture/thermodynamics concept, not a pressure or head used in fluid mechanics practice.
- **RETIER** `flu-flow-classifications` / "Subcritical" 3→2: core open-channel classification taught in every CE hydraulics course.
- **RETIER** `flu-flow-classifications` / "Supercritical" 3→2: core open-channel classification taught in every CE hydraulics course.
- **RETIER** `flu-named-equations` / "Manning's equation" 3→2: one of the first equations a civil engineer names; FE staple.
- **RETIER** `flu-named-equations` / "Colebrook equation" 4→3: FE-handbook staple behind the Moody chart; not a deep cut.
- **FIX** `flu-minor-loss-fittings` / "Coupling": removed alias "union" (a union is a different fitting).
- **FIX** `flu-minor-loss-fittings` / "Union": added at tier 4 (split out of the "Coupling" aliases as its own answer).
- **CUT** `flu-pipe-network-methods` / "Minor loss coefficient": a coefficient, not an equation, method or tool; the method is already covered by "Equivalent length method".
- **FIX** `flu-pipe-network-methods` / "WaterGEMS": removed alias "WaterCAD" (a separate Bentley product).
- **FIX** `flu-pipe-network-methods` / "WaterCAD": added at tier 4 (split from "WaterGEMS" aliases; different product).
- **FIX** `flu-pump-system-terms` / "Lead-lag": removed alias "duty-standby" (duty-standby, with one pump held in reserve, is a different arrangement from lead-lag sequencing).
- **FIX** `flu-pump-system-terms` / "Duty-standby": added at tier 4 (split from "Lead-lag" aliases as its own answer).
- **FIX** `flu-pump-system-terms` / "NPSH margin": note rewritten (the "1.1 to 1.5" range could not be verified; Hydraulic Institute minimums vary by application).
- **RETIER** `flu-weir-types` / "Duckbill weir" 3→4: rarely taught or seen; less common than labyrinth or Crump weirs.
- **RETIER** `flu-hydraulic-structures` / "Fuse plug" 5→4: standard emergency-spillway feature; aligned with its tier in hyd-spillways-outlets.
- **RETIER** `flu-pumps-turbines` / "Water wheel" 4→3: familiar to almost everyone; not a deep cut.
- **FIX** `flu-pioneers` / "Gardner Williams": added at tier 4 (Hazen's co-author was missing, and bare "williams" was fuzz-matching "William Froude").

## Sources checked
- en.wikipedia.org: Hydraulic jump (Bélanger equation; undular jump at Fr 1.0–1.7), Hardy Cross method (1936; balancing heads vs balancing flows), Pieze (1 pz = 1 kPa, MTS system), Rouse number (w_s / κu*).
- usbr.gov Water Measurement Manual, ch. 7 (Cipolletti 1H:4V side slopes; Thomson 90° V-notch history).
- Hydraulic Institute roughness data credited to Moody (1944) (drawn tubing 0.000005 ft; asphalted cast iron 0.0004 ft; riveted steel; wood stave).
- ANSI/HI 9.6.1 table of contents (NPSH margin defined as NPSHA minus NPSHR; minimums vary by application).

## Verification pass
Spot check of 10 tier-4/5 answers (eponyms and dates first); the review log lists no other items kept without a source. No cuts. The existing validator warning (`flu-gvf-profiles` has 17 answers, below the 25 target) predates this pass.

- **FIX** `flu-pioneers` / "Kolmogorov": note no longer calls his 1941 work the theory of "the turbulent energy cascade" (the cascade idea is Richardson's, 1920s); it now describes K41 as the theory of small-scale turbulence (-5/3 spectrum, Kolmogorov microscales).

Verified:
- Spot check: "Buckingham" (pi theorem, 1914): https://en.wikipedia.org/wiki/Buckingham_%CF%80_theorem
- Spot check: "Shields" (incipient motion, 1936): https://en.wikipedia.org/wiki/Shields_formula
- Spot check: "Joukowsky" (water hammer, 1898): https://en.wikipedia.org/wiki/Water_hammer
- Spot check: "Ven Te Chow" (Open-Channel Hydraulics, 1959): https://en.wikipedia.org/wiki/Ven_Te_Chow
- Spot check: "Hans Albert Einstein" (sediment transport; son of Albert Einstein): https://en.wikipedia.org/wiki/Hans_Albert_Einstein
- Spot check: "Kolmogorov" (1941 paper; note fixed above): https://en.wikipedia.org/wiki/Energy_cascade
- Spot check: "Bakhmeteff" (early varied-flow theory, 1912): https://e-space.mmu.ac.uk/35013
- Spot check: "Orangeburg pipe" (bituminized wood-fiber pipe, used to the 1970s): https://en.wikipedia.org/wiki/Orangeburg_pipe
- Spot check: "Method of balancing flows" (Cross, Illinois Bulletin 286, 1936): https://ideals.illinois.edu/items/4876/bitstreams/19082/data.pdf
- Spot check: "Global gradient algorithm" (Todini and Pilati, used by EPANET): https://epanet22.readthedocs.io/en/latest/12_analysis_algorithms.html

## Answer-gap pass, December 2026 (review)
Reviewed 466 added answers and 135 added aliases: 8 answers cut, 1 folded into an existing answer as aliases, 0 retiered, 2 aliases cut, 2 notes corrected.
- flu-pressure-units, "Millipascal": cut. A prefix padding of the pascal with no use in practice (unlike micropascal in acoustics or megabar in shock physics).
- flu-pressure-measuring-devices, "Bourdon gauge": cut alias "dial gauge". In much of the world a dial gauge is a displacement dial indicator; "dial pressure gauge" stays.
- flu-pioneers, "Lighthill", "Batchelor", "Castelli": cut. On a 91-answer prompt these are aeroacoustics/academic theorists and an obscure 17th-century figure that no civil player would type; the remaining T5 list keeps the hydraulics deep cuts (Allievi, Bidone, Kutter, Gauckler, Meyer-Peter, Lacey and others).
- flu-pioneers, "Herschel": note corrected to "Developed and named the Venturi meter; first tested in 1886, patented 1888." (Wikipedia, Clemens Herschel). The old note said 1887.
- flu-pioneers, "Allievi": note changed from "Developed the theory of water hammer" to "Published a fundamental theory of water hammer in 1902." Joukowsky (1898) also has a claim, so the old wording overstated it.
- flu-dimensionless-numbers, "Biot number", "Fourier number", "Jakob number": cut. Conduction in solids and boiling heat transfer, not fluid mechanics.
- flu-dimensionless-numbers, "Aspect ratio": cut. A generic geometric ratio, too loose to count as a dimensionless number of fluid mechanics.
- flu-hydraulic-structures, "Diversion tunnel": cut alias "tunnel". A bare "tunnel" is not a flow-control structure.
- flu-pumps-turbines, "Radial flow pump": removed as a separate answer; "radial flow pump" and "radial pump" are now aliases of the existing "Centrifugal pump". A radial-flow pump is a centrifugal pump.

## Obvious-answer pass review (2026-12-18)
- flu-pipe-network-methods, "Hydraulic network model": cut alias "water model". It is too vague to name a pipe-network model.
- Checked and kept: Hydraulic network model [T2] is a legitimate tool for this prompt, and "hydraulic model" is what practitioners say. Siphon spillway [T3] fits the flow-control-structure prompt. Bare "siphon" → Siphon spillway is right because an inverted siphon is not a true siphon, and "inverted siphon" still scores its own answer. All other added aliases (pressure units, gauges, pump terms, culvert barrels, flow phenomena) checked as correct. All 13 upward retiers were forced by the tier caps (T0 ≤ 4, T1 ≤ 5) and kept.

## New prompts review (2026-12-18)
Skeptical-PE pass on content/drafts/fluids-hydraulics.json. Every answer, tier and note read; 10-30 inputs run per prompt through `content:try`. Final `content:drafts check --topic fluids-hydraulics`: 0 errors, 0 warnings, no SWEEP hits.

- flu-valve-types: 0 cuts, 0 retiers, 3 added: Throttle valve [T3], Motorized valve [T3] (MOV, actuated valve) and Heart valve [T4] (aortic, mitral and so on: a literal valve type). An alias "stop valve" on Isolation valve was tried and then dropped, because it made the bare word "stop" score (SWEEP). Known leak: "gas valve" fuzzes to Gate valve [T0]. That is a matcher limit, and the cost is low.
- flu-fluids: 0 cuts, 0 retiers, 2 added: Sweat [T3] and Plasma [T4] (ionized gas, treated as a fluid in MHD). Aliases "groundwater" and "fresh water" added on Water. "glass" and "ice" correctly score nothing.
- flu-hydrostatics-buoyancy: 0 cuts, 3 retiers, 3 added.
  - Retier KB, KG and Reserve buoyancy T3→T4: these are naval-architecture terms that are obscure for civil engineers. Before this, T4 held only 3 answers.
  - Added Barometer [T3], Piezometer [T3] and Vacuum pressure [T3].
  - Aliases: "float"/"floating" on Floating body ("floating" was vague); "eureka" on Archimedes' principle; "hydrostatic head" on Pressure head.
- flu-pump-station-parts: 0 cuts, 0 retiers, 4 added.
  - Pump [T0]: "pump" was vague, yet the pumps are the main part of a pump station.
  - Also added Elbow [T2], Gasket/O-ring [T3] and Transfer switch/ATS [T3].
  - Aliases: "pressure tank" on Surge tank (before this it fuzzed to Pressure gauge); "electrical panel" on Control panel.
- flu-named-flow-effects: 0 cuts, 0 retiers, 1 added (Torricelli's law [T2], efflux flow V = √(2gh)). Reynolds number, Doppler, Pascal, Froude, Manning and Chezy correctly score nothing. Known leak: "navier stokes" partial-matches Stokes flow [T2].
- flu-coastal-engineering: 0 cuts, 0 retiers, 9 added.
  - High tide [T2] and Low tide [T2].
  - Tidal current [T3]: before this, "tidal current" partial-matched Tsunami through "tidal wave".
  - Coastal flooding [T3]: before this, it partial-matched Flood tide.
  - Wave amplitude [T2]: before this, "amplitude" went to Airy wave theory.
  - Also added Accretion [T2], Wave crest [T2], Wave trough [T2], Undertow [T3] and Salt marsh [T3].
  - Alias "levee" added on Sea dike.

## New prompts review, round 2 (2026-12-18)
Skeptical-PE pass on the 4 round-2 prompts in content/drafts/fluids-hydraulics.json. Every answer, tier and note read; 30-45 typical, misspelled and wrong inputs per prompt run through `content:try`. Final `content:drafts check --topic fluids-hydraulics`: 0 errors, 0 warnings, no SWEEP hits.

- flu-flow-volume-units: 4 cuts, 0 retiers, 6 added.
  - Cut Cup, Teaspoon and Tablespoon: kitchen measures, off-discipline for a water-volume prompt. (Quart, pint and fluid ounce stay as standard US customary liquid units.)
  - Cut Sydharb: a jokey regional unit whose quoted size varies by source; not something a PE would recognise as a unit. Olympic swimming pool stays (widely used informal volume in water reporting).
  - Added Gallons per second [T3], Liters per day [T3], Kiloliter [T3], Million cubic meters [T3] (MCM, standard for reservoir storage outside the US), Cubic feet per day [T4], Hectare-meter [T5].
  - Known matcher limitation: "feet per second" (a velocity) partial-matches Cubic feet per second. Not fixable in content without matcher changes; left as is.
- flu-uses-a-pump: 1 cut, 0 retiers, 7 added.
  - Cut Mosquito: insect mouthpart muscles are not a pump in any engineering sense; off-discipline.
  - Added Water tower [T2], Heat pump [T2] ("heat pump" was fuzzy-matching Artificial heart), Refrigeration system [T3] (compressor pumps refrigerant), Hydraulic jack [T3] (was matching Hydraulic excavator), Pond [T3], Breast pump [T3], Insulin pump [T4].
  - Aliases: "sewer", "sewage", "force main" on Lift station ("sewer" was matching Grinder pump station at T4); "radiator" on Car engine.
- flu-pipe-joints: 0 cuts, 0 retiers, 0 added. Aliases: "rubber boot" on Flexible coupling, "hose clamp" on Hose barb, "pipe dope"/"thread sealant" on Threaded joint.
- flu-pump-problems: 0 cuts, 0 retiers, 1 added (Poor maintenance [T2]). Aliases: "seal", "leak", "leaking pump" on Seal failure (were vague); "noise"/"noisy" on Vibration; "too small"/"pump too small"/"pump too big" on Wrong pump size; "high head" on Higher system head.

## Review: round 3 additions (2026-12-18)
Skeptical-PE pass on the 4 round-3 draft prompts in content/drafts/fluids-hydraulics.json and on every answer and alias added to existing prompts in content/topics/fluids-hydraulics.json (`git diff`). Checks after edits: `content:drafts check --topic fluids-hydraulics` 0 errors, `content:validate` 0 errors, `content:sweep` 0 flagged, sweep test green.

Counts: 4 draft prompts reviewed (4 kept, 1 reworded, 0 cut); ~200 added answers/aliases on 27 existing prompts reviewed; 1 answer cut; 21 aliases cut; 0 retiers.

Existing prompts (added content only):
- flu-weir-types: cut J-hook vane [T5]: a stream-restoration rock vane, not a weir.
- flu-pioneers: cut alias "Jain" on Swamee (Akalank Jain is a different person).
- flu-dimensionless-numbers: cut alias "Ma number" on Marangoni number ("Ma" is the Mach number's symbol and alias).
- flu-pressure-head-kinds: cut "pressure rating" on Design pressure (a component rating is not the system design pressure).
- flu-open-channel-terms: cut "channel width" on Bottom width (ambiguous with Top width).
- flu-pipe-network-methods: cut "Innovyze" on InfoWorks WS Pro (vendor name; it also makes InfoWater, a separate answer).
- flu-pump-system-terms: cut "redundancy" on Firm capacity (related concept, not the same term).
- flu-valve-types: cut "fire hydrant" on Hydrant valve (a hydrant is not a valve type).
- flu-named-flow-effects: cut "Kolmogorov cascade" on Kolmogorov microscale (the energy cascade is a different idea).
- flu-coastal-engineering: cut "loading dock" on Dock (a building feature, not coastal).
- flu-uses-a-pump: cut "perfume" on Spray bottle (too generic; "perfume bottle" and "atomizer" kept).
- Verified and kept: water surface profile labels (M1-3, S1-3, C1, C3, H2, H3, A2, A3; no H1/A1/C2 offered), Cipolletti 1886, Castelli 1628, Kennedy regime theory 1895, Kirschmer trash-rack losses, the 8 added dimensionless numbers.

Drafts:
- flu-home-plumbing-parts: kept. Cut "ABS pipe"/"ABS" on PVC pipe (different plastic), "union" on Coupling (different fitting), "grinder pump" on Sewage ejector pump (different pump), "reverse osmosis system"/"RO system" on Water filter.
- flu-things-that-float: kept, reworded to "Name something that floats in water, natural or engineered" so buoyancy answers from engineering (HDPE pipe, float-in caissons, floating bridges, concrete canoe, EPS) are invited; it tests density/buoyancy, an FE fluids topic. Cut "soap"/"bar of soap" on Ivory soap (most soap sinks).
- flu-hydraulic-machines: kept. Cut "car" on Car brakes (too generic), "pile hammer" on Hydraulic hammer (collides with Pile driver; many pile hammers are diesel or air), "floodgate" on Gate hoist (the gate, not the hoist).
- flu-lab-experiments: kept, no changes.

## Review: round 4 prompts (2026-12-18)
Skeptical-PE pass on the 6 round-4 draft prompts in content/drafts/fluids-hydraulics.json. Checks after edits: `content:drafts check --topic fluids-hydraulics` 0 errors, `content:sweep` 0 flagged.

Counts: 6 prompts reviewed, 6 kept, 0 cut, 1 reworded; 9 answers cut; 15 aliases cut; 2 retiers.

Standard numbers (drafter wrote them from memory): confirmed on en.wikipedia.org and kept: AWWA C151 (Ductile iron pipe article), ASTM C76 and ASTM D3034 (Pipe (fluid conveyance) article lists C76 concrete pipe and D3033/3034 PVC pipe), NFPA 13 (Fire sprinkler system, NFPA articles), NFPA 14 (Standpipe article), NFPA 20 and NFPA 25 (Fire pump article), NFPA 291 and its AA/A/B/C hydrant colour classes (Fire hydrant article), NFPA 24 (the Fire hydrant article cites the NFPA 24 committee report on hydrant colour). AWWA C900 was already checked in the codes-standards review. AWWA C200, C303, C906 and IFC Appendix B could not be confirmed from an allowed source (awwa.org, nfpa.org, iccsafe.org are not reachable here; Wikipedia does not mention them) and were cut per the content rule; they are believed correct (C200 steel water pipe, C303 bar-wrapped steel-cylinder concrete pressure pipe, C906 PE pressure pipe, IFC Appendix B fire-flow requirements) and can be re-added once checked against the publisher.

- flu-pipe-break-causes: kept, reworded "a water pipe" → "a water or sewer pipe" (Hydrogen sulfide/crown corrosion and much of the root-intrusion answer are sewer causes; every answer fits the new text).
  - Cut alias "hot soil" on Corrosive soil (slang, not standard).
  - Cut aliases "dielectric corrosion" (not a term; dielectric fittings prevent galvanic corrosion) and "electrolysis" (historically meant stray-current corrosion, which is its own answer) on Galvanic corrosion.
- flu-kitchen-fluid-effects: kept.
  - Cut alias "air lock" on Glugging (an airlock is a different blockage).
  - Cut alias "Worthington jet" on Splash crown (the rebound jet is a different feature from the crown).
  - Cut alias "mixing" on Diffusion (generic; stirring is advection).
- flu-pipe-order-specs: kept.
  - Cut AWWA C200, AWWA C303, AWWA C906 (unconfirmed standard numbers, see above).
  - Cut Price (a buyer asks for a price, doesn't specify it).
  - Cut aliases "spec" and "specification" on Governing standard (echo the prompt's "specify").
  - Retier Cell classification T4→T5 (keeps T5 non-empty after the AWWA cuts; PE4710 / cell class is a true deep cut).
- flu-hydropower-parts: kept.
  - Cut Tailwater (a water level, not a part of the plant).
  - Cut alias "pipe" on Penstock (generic).
  - Cut aliases "pump" (generic) and "motor-generator" (the generator side, a different part) on Pump-turbine.
  - Cut alias "saddle supports" on Penstock anchor block (saddles are different supports).
- flu-fire-flow-terms: kept.
  - Cut IFC Appendix B (unconfirmed, see above).
  - Retier Gate valve T3→T2 (the everyday main and hydrant valve).
- flu-water-forces-on-structures: kept.
  - Cut Vessel impact, Berthing load and Mooring load (forces from vessels, not from the water).
  - Cut aliases "friction" and "fluid friction" on Bed shear stress (generic).
  - Cut alias "lateral pressure" on Hydrostatic pressure (also earth pressure).

## Review: round 5 prompts (2026-12-18)
Skeptical-PE pass on the 6 round-5 draft prompts in content/drafts/fluids-hydraulics.json. Checks after edits: `content:drafts check --topic fluids-hydraulics` 0 errors, `content:sweep` 0 flagged.

Counts: 6 prompts reviewed, 5 kept, 1 cut, 0 reworded; 6 answers cut; 4 aliases cut; 1 retier; 2 notes fixed.

Facts checked: Toms 1948 polymer drag reduction (Wikipedia, Toms effect); Giffard injector (Wikipedia, Injector: invented early 1850s, patented in France 1858). AWWA C651 (tablet, continuous-feed and slug methods), C600 and C605 went out with the cut prompt.

- flu-pipeline-acceptance-tests: CUT. Near-duplicate of the codes-standards draft cod-pipe-acceptance-test ("Name a test, check or step before a new water main or sewer line goes into service"): almost the same text and 27 of 38 answers shared by name or alias (the validator compares answer names only, so it slipped under the 50% check). It also shares 21 answers with the construction-management draft cm-water-sewer-pipe-install-step. Narrowing would have left a thin, mostly duplicated list. If the codes-standards review cuts its version instead, this prompt can come back from the round-5 draft.
- flu-water-hammer-control: kept.
  - Retier Surge anticipator valve T1→T2 (a pump-station specialty valve).
  - Fixed note on Closure longer than 2L/a ("well below" overstated; the rise stays below Joukowsky because the relief wave returns before closure ends).
- flu-low-water-pressure-causes: kept.
- flu-bernoulli-venturi-things: kept. Cut every answer whose Bernoulli/Venturi explanation is disputed or wrong:
  - Cut Ball in air jet (held by flow curvature / Coanda effect; the Bernoulli story is a known misconception).
  - Cut Train slipstream (the pull is air dragged along by the train's boundary layer and the pressure pulse, not Bernoulli).
  - Cut Wind between tall buildings (wind-engineering studies show the "Venturi effect" in building passages is largely absent; flow diverts around the pair).
  - Cut Umbrella flipping (mostly stagnation pressure under the canopy, not Bernoulli suction).
  - Cut Chimney draft (draft is mainly the stack effect; wind suction at the top is secondary).
  - Cut Venturi mask (despite the name, air is entrained by jet shear mixing, not by a Venturi pressure drop).
  - Kept Airplane wing (the pressure difference Bernoulli describes is real; the note already says flow turning is part of the full story), and the airfoil family (helicopter rotor, wind turbine blade, sail, Frisbee).
  - Cut aliases "race car" and "race car wing" on Ground effect car (a rear wing is an inverted airfoil, not the venturi floor; "race car" is vague).
  - Cut alias "flume" on Venturi flume (generic).
  - Cut alias "injector" on Giffard injector (generic; the prompt has two other injectors). Note now says "patented 1858" (Giffard invented it in 1852).
- flu-reduce-head-loss: kept.
- flu-nozzle-jet-uses: kept.
- Coordinator note: the codes-standards twin (cod-pipe-acceptance-test) is also cut; the question is still largely covered by cm-water-sewer-pipe-install-step (testing and disinfection steps), so neither version ships.

## Review: round 6 prompts (2026-12-19)
Skeptical-PE pass on the 6 round-6 draft prompts in content/drafts/fluids-hydraulics.json. Checks after edits: `content:drafts check --topic fluids-hydraulics` 0 errors, `content:sweep` 0 flagged.

Counts: 6 prompts reviewed, 6 kept, 0 cut, 0 reworded; 1 answer cut; 3 aliases cut; 0 retiers.

- flu-water-main-leak-finding: kept, no changes.
- flu-fire-hydrant-parts: kept. Cut alias "curb box" on Valve box (a curb box serves a customer service-line curb stop, not the hydrant valve).
- flu-navigation-lock-parts: kept. Cut alias "lock" on Lock chamber (the prompt's own word).
- flu-water-tower-parts: kept. Cut alias "container" on Tank (generic).
- flu-pipe-corrosion-coatings: kept. Coatings checked against water/sewer use: cement-mortar lining (AWWA C104/C205), polyethylene encasement (C105), liquid epoxy and coal-tar epoxy (C210), FBE (C213), tape (C209/C214), heat-shrink sleeves (C216), petrolatum/wax tape (C217), polyurethane (C222), mortar coating (C205), coal tar enamel (C203), extruded polyolefin/3LPE (C215), asphaltic shop coat on ductile iron, arc-sprayed zinc on ductile iron, ceramic epoxy and glass lining for ductile-iron sewer pipe, PVC/HDPE embedded liners for concrete sewer pipe, calcium aluminate mortar for sewer H2S attack.
  - Cut Three-layer polypropylene (a high-temperature oil and gas pipeline coating; no confirmed water or sewer use).
  - Kept Rubber lining (used on seawater intake and desalination piping) and Concrete encasement (concrete/mortar keeps steel passive); flagged as the least certain of the kept answers.
- flu-construction-pumped-fluids: kept, no changes.
