# Review log: materials

Skeptical-PE review of all 21 prompts in `content/topics/materials.json`. Answers went from 747 to 746: 7 cut, 6 added. Changes: 7 cuts, 2 retiers, 22 fixes (aliases, notes, renames and 6 added answers).
No prompt needs retiring. Every prompt keeps at least 28 answers and has at least one answer in every tier.

- **FIX** `mat-concrete-mix-ingredient` / "Crystalline admixture": renamed "Permeability-reducing admixture", because PRA/PRAH is the broader ACI 212.3R class and crystalline admixtures are one type within it. Kept "crystalline admixture" and "crystalline waterproofing" as aliases, added "PRAN", rewrote the note.
- **FIX** `mat-concrete-type` / "Ultra-high performance concrete": note now gives the ACI 239 threshold of 22 ksi (150 MPa) instead of "roughly 20 ksi".
- **FIX** `mat-concrete-type` / "High-performance concrete": added at tier 2 (alias "HPC"). It is a standard ACI term and distinct from high-strength concrete.
- **CUT** `mat-concrete-strength-factor` / "Testing machine stiffness": machine stiffness mainly changes post-peak behavior, not the measured peak strength, and the aliases ("eccentric loading") mixed in a different factor. Not confident enough to keep.
- **CUT** `mat-cement-type` / "Sorel cement": magnesium oxychloride cement is non-hydraulic (the old note itself said it is not water-resistant), so it does not fit "hydraulic cement".
- **CUT** `mat-cement-type` / "Magnesium phosphate cement": an acid-base cement that I could not verify as hydraulic.
- **FIX** `mat-concrete-test` / "Splitting tensile strength": added aliases "tensile strength", "splitting tensile test".
- **FIX** `mat-cement-compound` / "Monocarbonate": removed alias "hemicarbonate", which is a different AFm phase (it forms first, then converts to monocarbonate). Note clarified.
- **FIX** `mat-cement-compound` / "Tobermorite": removed alias "jennite", which is a different mineral. Note reworded.
- **FIX** `mat-cement-compound` / "Jennite": added at tier 5 as its own answer, with a note.
- **FIX** `mat-aggregate-property` / "Deleterious materials": removed alias "organic impurities", which pulled players away from the separate tier-4 "Organic impurities test".
- **FIX** `mat-aggregate-property` / "Aggregate crushing value": removed alias "ten percent fines", because the ten percent fines value (TFV) is a separate British test from ACV.
- **RETIER** `mat-physical-mechanical-property-wood` / "Specific gravity" 0→1: well known from NDS fastener tables, but fewer people say it first than moisture content or density.
- **FIX** `mat-physical-mechanical-property-wood` / "Creep": removed aliases "duration of load", "load duration" and "DOL" and rewrote the note. Creep (deformation) and load duration (strength) are different phenomena.
- **FIX** `mat-physical-mechanical-property-wood` / "Duration of load": added at tier 3 (aliases "load duration", "DOL") with a note on the NDS CD factor.
- **FIX** `mat-physical-mechanical-property-wood` / "Treatability": renamed "Permeability" (the physical property), kept "treatability" as an alias, rewrote the note. The id is unchanged and the "young" allow-list entry still applies.
- **FIX** `mat-engineered-wood-product` / "Medium-density overlay": removed aliases "high-density overlay" and "HDO" (a different product) and tightened the note.
- **FIX** `mat-engineered-wood-product` / "High-density overlay": added at tier 4 (alias "HDO") as its own answer.
- **RETIER** `mat-lumber-defect` / "Decay" 2→1: "rot" is one of the first defects anyone names.
- **CUT** `mat-wood-preservative` / "Fire-retardant treatment": fire retardants are not preservatives.
- **CUT** `mat-wood-preservative` / "Kiln drying": seasoning is not a preservative treatment.
- **CUT** `mat-wood-preservative` / "Heat treatment": the ISPM 15 phytosanitary heat treatment kills pests but gives no lasting decay protection.
- **CUT** `mat-wood-preservative` / "Linseed oil": a finish, not a preservative.
- **FIX** `mat-placing-finishing` / "Insulating blankets": removed alias "heated enclosure", which is a different cold-weather method.
- **FIX** `mat-placing-finishing` / "Vibrating screed": removed alias "roller screed", because a roller (tube) screed does not vibrate.
- **FIX** `mat-placing-finishing` / "Roller screed": added at tier 4 (alias "tube screed") as its own answer.
- **FIX** `mat-asphalt-test` / "Absolute viscosity": removed alias "kinematic viscosity", which is a different test (60 °C vacuum capillary versus 135 °C kinematic).
- **FIX** `mat-asphalt-test` / "Kinematic viscosity": added at tier 3 as its own answer.
- **FIX** `mat-ndt-method` / "Spectral analysis of surface waves": removed alias "MASW" (multichannel analysis of surface waves), which is a different method.
- **FIX** `mat-concrete-repair` / "Polymer overlay": removed alias "thin bonded overlay", which also describes bonded concrete overlays.
- **FIX** `mat-concrete-repair` / "Galvanic anodes": note reworded to "ring-anode (halo) corrosion around the repair".

Sources checked: en.wikipedia.org/wiki/Sorel_cement (non-hydraulic); en.wikipedia.org/wiki/Hydraulic_cement; ASTM C1866/C1866M (ground-glass pozzolan specification, store.astm.org listing); ACI 239R-18 preview on concrete.org (UHPC at least 22,000 psi / 150 MPa). Standard textbook facts were checked from knowledge and left as they were: ASTM C595 Type IL limestone 5–15%; C150/C1157 type designations; ACI 306 500 psi before freezing; DEF at about 158 °F; A1 at 727 °C; Superpave 1.16° gyration angle and 600 kPa.

## Verification pass
Verify-or-cut pass over the standard and textbook facts the review kept from knowledge, plus a spot check of 11 tier-4/5 answers. No cuts or fixes were needed.

Verified:
- `mat-cement-type` / "Type IL" (ASTM C595, more than 5% and up to 15% limestone): https://highways.dot.gov/sites/fhwa.dot.gov/files/FHWA-HRT-23-104.pdf
- C150/C595 designations and "Type GU", "Type HE", "Type MS", "Type HS", "Type MH", "Type LH" (ASTM C1157 performance types): https://www.concrete.org/frequentlyaskedquestions/faqid/672.aspx
- "Early-age freezing" (protect until about 500 psi, ACI 306): https://www.concrete.org/Portals/0/Files/PDF/Previews/306R-16_preview.pdf, https://www.nrmca.org/wp-content/uploads/2021/01/27pr.pdf
- "Delayed ettringite formation" (about 70 °C / 158 °F): https://en.wikipedia.org/wiki/Accelerated_curing
- "Lower critical temperature" (A1, 727 °C / 1341 °F): https://en.wikipedia.org/wiki/Austenite
- "Gyration angle" (1.16°) and "Ram pressure" (600 kPa), AASHTO T 312: https://www.in.gov/indot/div/mt/aashto/testmethods/aashto_t312.pdf
- "Permeability-reducing admixture" (ACI 212.3R PRAN/PRAH classes): https://www.concrete.org/Portals/0/Files/PDF/Previews/212.3R-10web.pdf
- Spot check: "Expansive cement" (ASTM C845 Type K): https://store.astm.org/c0845_c0845m-24.html
- Spot check: "Mortar cement" (ASTM C1329, flexural bond strength requirement): https://store.astm.org/c1329_c1329m-23.html
- Spot check: "Quenching and self-tempering" (ASTM A913 shapes): https://store.astm.org/a0913_a0913m-19.html
- Spot check: "Super Air Meter" (SAM number correlates with C457 spacing factor): https://www.fhwa.dot.gov/pavement/concrete/airmeter.cfm
- Spot check: "Pyrrhotite" (crumbling foundations, Connecticut and Quebec): https://www.gao.gov/assets/gao-20-649.pdf
- Spot check: "Accelerated low water corrosion" (microbial attack near low tide on steel piling): https://pmc.ncbi.nlm.nih.gov/articles/PMC7301844
- Spot check: "Kyanizing" (mercuric chloride), "Burnettizing" (zinc chloride), "Boucherie process" (sap displacement): https://cameo.mfa.org/wiki/Kyanize, https://inspectapedia.com/Environment/Wood-Preservation-History-Gauntt.pdf
- Spot check: "Pin knot" (not over 1/2 in.): https://spib.org/glossary
- Spot check: "Gel-space ratio" (Powers: strength ∝ x³): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8871264/

## Answer-gap pass, December 2026 (review)
130 added answers and 111 aliases added to existing answers reviewed: 0 answers cut, 0 retiered, 2 aliases cut, 2 notes corrected.

- `mat-concrete-strength-factor` / "Segregation": cut alias "honeycombing"; honeycombing is a symptom (mostly of poor consolidation), not segregation itself.
- `mat-cement-type` / "Rapid hardening hydraulic cement": cut alias "rapid set cement"; Rapid Set is a calcium sulfoaluminate cement brand, which is its own answer.
- `mat-placing-finishing` / "Shovel": note no longer attributes a specific preference to ACI 304; it now says rakes are avoided because they can segregate the mix.
- `mat-asphalt-test` / "Solubility test": note no longer says it is in "PG specs" (it is not in the AASHTO M 320 table; many agencies add it); now "percent soluble in trichloroethylene".

Checked from knowledge and kept: ASTM C618/C989/C1240, C805, C597, C138, C642, C1152/C1218, C469, C1609, C117, C1328, C1600, E84; AASHTO T 336, M 332, T 166, T 283, T 331; ACI 223 and 303; temper embrittlement range about 375–575 °C.

## Obvious-answer pass review (2026-12-18)
Skeptical-PE review of the 11 answers and 75 aliases added in the obvious-answer pass (no retiers in this topic).
- `mat-concrete-mix-ingredient` / "Pigment": cut alias "dye"; integral color is pigment (mostly iron oxides), dyes are topical surface treatments, not mix ingredients.
- `mat-concrete-mix-ingredient` / "Entrained air": cut alias "entrapped air" (accidental voids, not an ingredient anyone adds); note reworded to entrained air only. (The input still fuzzes to Entrained air via matcher typo tolerance; acceptable.)
- `mat-engineered-wood-product` / "Structural composite lumber": cut alias "engineered lumber"; it restates the prompt and is used loosely for all EWP (I-joists, glulam), so it should not earn T3.
- `mat-asphalt-mix-volumetrics` / "Mix bulk specific gravity": cut alias "specific gravity"; six answers are specific gravities (Gmb, Gmm, Gse, Gsb, Gsa, Gb), so the bare term should not pick Gmb.

Checked and kept: Blended cement (ASTM C595 Types IL, IS, IP, IT), Maturity method (ASTM C1074), Eutectic (4.3% C, ledeburite; also stops "eutectic" from fuzzing into Eutectoid), Hardening, Preheating and PWHT (welding thermal treatments alongside HAZ), waterborne and oil-borne preservative classes (AWPA), Polished and Pumped concrete, celite as the Törnebohm name of the ferrite phase, and all other new aliases; spot-checked with content:try.

## New prompts review (2026-12-18)
Skeptical-PE review of the 7 draft prompts in `content/drafts/materials.json`; spot-checked 10-50 typical, misspelled and wrong inputs per prompt with content:try.
- `mat-construction-metal-alloy`: 0 cuts / 0 retiers / 0 added; aliases "rebar", "reinforcing steel" on Steel.
- `mat-construction-polymer`: 0 cuts / 0 retiers / 0 added; "Polymeric MDI" note softened from "binds most OSB" (OSB uses pMDI and PF resins) to "a common binder for OSB". Known leniency: bare "glass" partial-matches Fiberglass through "glass fiber reinforced polymer"; kept that alias so the full name scores.
- `mat-composite-fiber-matrix`: 0 cuts / 0 retiers / 1 added (Bamboo T3, a natural fiber composite).
- `mat-recycled-byproduct`: 0 cuts / 0 retiers / 0 added; aliases "paper", "recycled paper" on Cellulose insulation.
- `mat-testing-lab-equipment`: 0 cuts / 0 retiers / 8 added (Tape measure T2 for slump, Stopwatch T3, Graduated cylinder T3, Hot plate T3 per C566, Wheelbarrow T3 per C172, Sand cone T3, Beaker T4, Flow cone T4 per C939); alias "forney" on Compression testing machine.
- `mat-glass-glazing-type`: 0 cuts / 0 retiers / 1 added (Single glazing T2); alias "opaque glass" on Spandrel glass.
- `mat-building-material-physical-property`: 0 cuts / 0 retiers / 0 added. Checked: vapor retarder classes (I ≤0.1, II ≤1.0, III ≤10 perm), 1.5 in./hr nominal char rate (NDS), E648 critical radiant flux. Bare "density" left unscored (not a thermal/moisture/fire/acoustic property as such).

## New prompts review, round 2 (2026-12-18)
Skeptical-PE review of the 4 round-2 draft prompts in `content/drafts/materials.json`; 10-26 typical, misspelled and wrong inputs per prompt spot-checked with content:try.
- `mat-made-of-concrete`: 0 cuts / 0 retiers / 1 added (Concrete high-rise T2: "skyscraper", "high-rise" scored nothing). Dropped redundant aliases "parking lots", "benches".
- `mat-made-of-steel-iron`: 0 cuts / 0 retiers / 0 added; alias "pan" on Cast iron skillet.
- `mat-material-enemy`: 0 cuts / 0 retiers / 0 added. Bare "rust"/"corrosion" stay vague (they are the damage the prompt names, not the cause).
- `mat-waterproofing-sealing`: 2 cuts / 0 retiers / 0 added.
  - Cut "Exterior paint": ordinary paint is a finish, not a waterproofing or sealing product; the valid case is covered by Elastomeric coating.
  - Cut "Linseed oil" (with "tung oil", "oil finish"): a wood finish with weak, short-lived water repellency; not something used to waterproof a building today; its real role (glazing putty) is under Window sealant.
  - Kept "Roof shingles" (T2): shingles are the roof's water-shedding covering; added a note saying so.
  - Building paper: cut alias "kraft paper" (plain kraft is not water-resistive; asphalt-saturated kraft stays). Kept "paper": the trade calls it that ("two layers of paper" under stucco), and the core matcher maps bare "paper" there anyway.

## Review: round 3 additions (2026-12-18)
Skeptical-PE review of the round-3 additions: 26 existing prompts with added answers/aliases (92 answers, 136 aliases kept) and the 4 draft prompts in `content/drafts/materials.json`. Counts: 30 prompts reviewed, 6 answers cut, 0 retiers, 1 answer added, 7 aliases cut, 1 draft answer renamed. All 4 drafts kept.
- `mat-concrete-mix-ingredient` / Pigment: cut alias "dye" again (cut in the obvious-answer pass: integral color is pigment, dyes are topical).
- `mat-cement-type` / Type IS: cut alias "slag cement". In ASTM/ACI usage slag cement is GGBFS (ASTM C989), a hydraulic cement on its own, not the blended Type IS. Added it as its own answer, Slag cement T3 (aliases GGBFS, ground granulated blast furnace slag).
- `mat-engineered-wood-product` / Structural composite lumber: cut aliases "engineered lumber" (cut in an earlier pass, used loosely for all EWP) and "engineered wood" (restates the prompt).
- `mat-wood-preservative`: cut Protective coating (paint, stain, sealer are finishes, not preservatives; the real case is already Water-repellent preservative). Cut Linseed oil (a finish, not a preservative; it can even feed mildew).
- `mat-testing-lab-equipment`: cut Computer (every office has one; too generic to be a materials-lab answer).
- `mat-waterproofing-sealing`: cut Thread seal tape, O-ring, Wax ring (plumbing joint seals, not products that waterproof or seal a building or structure).
- Draft `mat-made-of-wood`: cut alias "chopsticks" on Toothpick and "countertop" on Cutting board (different objects); renamed Guitar to Stringed instrument so violin, cello and fiddle are true aliases.
- Draft `mat-insulation-type`: cut alias "PIR board" on Polyurethane foam board (PIR is polyisocyanurate, i.e. Polyiso).

Checked and kept: Low-carbon, 3D-printed, hot/cold-weather (ACI 305/306), CO2-mineralized, self-sensing and HVFA concrete; Water-cement ratio on the concrete-test prompt (fresh-concrete water content by microwave, AASHTO T 318); Creep, Water infiltration, Tree roots, Structural cracking as deterioration causes; Hot rolling and Forging; Rust-preventive oil; wood Color (a listed physical property); Swirl finish; Cure and seal (ASTM C1315); Percent compaction (in-place density as % of Gmm); vacuum box, load test, drone, strain gauge and modal testing as NDT; Cold-formed steel; Geosynthetics, Rubber, Foam plastic, Resin; Nylon/natural fibers and MDF; Recycled carpet; Microwave oven (ASTM D4643) and Speedy moisture tester (ASTM D4944); Window film; Smoke toxicity; "flash point" on Ignition temperature (cf. ASTM D1929 flash-ignition temperature); the made-of-concrete, made-of-steel and material-enemy additions (Pantheon note correct: largest unreinforced concrete dome; Eiffel Tower puddled iron); Sump pump, Footing drain and Gutters (basement and envelope water control). Draft notes checked: Spruce Goose birch Duramold, eelgrass quilt insulation (Cabot's Quilt), Insulbrick. Known leniency kept: "styrofoam" on EPS (colloquial, though the Styrofoam brand is XPS).

## Review: round 4 prompts (2026-12-18)

Prompts reviewed 6, kept 6, cut 0, reworded 0. Answers cut 2. Aliases cut 8. Retiers 0.

- `mat-delivery-rejection-reason`: cut Too many drum revolutions (ASTM C09 removed the 300-revolution limit from C94 in 2013; producers may still set their own threshold). The 90-minute discharge limit on Load too old is confirmed.
- `mat-delivery-rejection-reason`: cut aliases "late", "late delivery", "arrived late" on Load too old (a late truck isn't necessarily an old load).
- `mat-cylinder-break-low-reason`: cut Late placement (an old load without added water doesn't reliably break low; retempering is already covered by Too much water).
- `mat-cylinder-break-low-reason`: cut alias "high slump" on Too much water (a superplasticized high-slump mix isn't a cause of low breaks); "unbonded caps" on Bad capping (a legitimate C1231 method, not a fault); "lime tank" on Dried out (the tank is the remedy, not the cause).
- `mat-asphalt-additive`: cut alias "quicklime" on Hydrated lime (CaO is a different product).
- `mat-hot-cold-weather-precaution`: cut alias "weather" on Check the forecast (the prompt's own word).

Checked and kept: C39 loading-rate band, C31 level-surface rule, will-call and pump primer ordering, Sasobit/Evotherm/zeolite WMA, REOB/VTAE, Elvaloy RET, TLA, Gilsonite, vented heaters and gradual cooldown (ACI 306), liquid nitrogen cooling, SCM benefits (DEF mitigation, ITZ, brighter slag concrete).

## Review: round 5 prompts (2026-12-18)

Prompts reviewed 6, kept 6, cut 0, reworded 2. Answers cut 34. Answers added 1 (split from an alias). Aliases cut or moved 11. Retiers 4.

- `mat-genericized-brand-name`: cut Weed Eater (a lawn tool, not a construction product); Bondo (genericized for auto body filler, not in construction); Typar (a Tyvek competitor nobody uses as the generic word); Phillips screw (an eponymous patented design, not a clearly genericized trademark); BX cable (could not confirm that BX started as a trade name).
- `mat-genericized-brand-name` / Porta Potti: cut aliases "porta john", "port a john" (Porta-John is a different brand).
- `mat-genericized-brand-name` notes: Spackle is now an abandoned Muralo trademark; Linoleum note no longer gives a decade (Wikipedia gives no ruling date); Styrofoam note now says "any polystyrene foam". Escalator (Otis registration until 1950) confirmed on Wikipedia.
- `mat-made-of-aluminum`: reworded to "Name something in construction or infrastructure that's commonly made of aluminum" so every answer has a construction angle. Cut the consumer, vehicle and aerospace answers: Soda can, Aluminum foil, Airplane, Boat, Bicycle frame, Car wheels, Patio furniture, Cookware, Baseball bat, Truck trailer, Car body panels, Engine block, Laptop case, Heat sink, Rail car, Wheelchair, Crutches, Tent poles, Satellite, Ship superstructure.
- `mat-made-of-aluminum`: cut Smithfield Street Bridge deck (the 1933 aluminum deck could not be confirmed on Wikipedia or the ASCE landmark page).
- `mat-made-of-aluminum`: Arvida Bridge note fixed. It was not the first all-aluminum bridge (the 1946 Massena, NY railroad bridge came first), so the note now says it is one of the first and still the longest. Renamed Washington Monument capstone to Washington Monument apex (the capstone is marble; the 100 oz aluminum tip sits on top), with "capstone" kept as an alias.
- `mat-made-of-aluminum`: split Screed out of Bull float. The aliases "screed", "straightedge" and "concrete screed" named a different tool, so they now belong to a new Screed answer (T2). Cut aliases "roof" (Aluminum roofing), "duct" (Dryer vent duct) and "boat ramp" (Boat dock; ramps are concrete). All three were too generic or named a different thing.
- `mat-made-of-aluminum` retiers (after the rewording): Siding T1→T0 and Gutters T1→T0 (the first things people say now), Road signs T2→T1, Aluminum roofing T3→T2.
- `mat-tree-wood-construction`: reworded to "Name a tree whose wood is used for framing, timber, panels, piles, poles, posts or decking". Cut the furniture, cabinet and millwork species, which have no structural or site use: Maple, Mahogany, Walnut, Cherry, Ash, Hickory, Alder, Sapele.
- `mat-sold-by-the-bag` / Paver base: moved aliases "paver sand", "leveling sand" and "bedding sand" to Sand (paver base is crushed stone; bedding sand is a separate bagged product).
- `mat-made-in-kiln-furnace` / Tempered glass: cut alias "safety glass" (laminated safety glass is not furnace-tempered).

Checked and kept: every asbestos product (EPA-listed items such as chalkboards, elevator brake shoes, cooling-tower fill, ebony arc chutes and Zonolite are correct); the kiln and furnace notes (silica fume from silicon-metal EAFs, Lustron porcelain enamel, mineral wool cupola); the bagged-product list. Overlap: the brand prompt shares 9 tool names with `job-hand-power-tool`, but it asks a different question (genericized trademarks), so it was kept. Aluminum overlaps `mat-made-of-steel-iron` only on common objects.

## Review: round 6 prompts (2026-12-19)

Prompts reviewed 6, kept 6, cut 0, reworded 0. Answers cut 1. Aliases cut 6. Retiers 2.

- `mat-lightweight-aggregate-fill`: cut alias "clay" from Expanded clay (raw clay is not a lightweight aggregate) and "slag" from Expanded slag (ordinary air-cooled slag is normal-weight).
- `mat-mined-raw-material`: retier Bauxite T0→T1 (not a first answer for civil players). Cut alias "bitumen" from Natural asphalt (most bitumen is refined from crude, not mined). Cut alias "rutile" from Ilmenite (a different titanium mineral); note reworded to match.
- `mat-fresh-concrete-description`: cut alias "nice" from Workable (a vague word, not a concrete description).
- `mat-formed-surface-defect`: cut Dusting (a defect of troweled slabs, not formed wall or column faces). Retier Efflorescence T4→T2 (widely known). Cut alias "map cracking" from Crazing (map cracking is the coarser pattern typical of ASR, a different defect).

Checked and kept: the ACI 347.3R surface-void note, ASTM A143 for galvanizing embrittlement, 475 C (885 F) embrittlement, blue brittleness, arc strikes, the ASTM C330/C331 natural and manufactured lightweight aggregates (pumice, scoria, tuff, cinders, expanded shale/clay/slate/slag, diatomite), barite heavyweight aggregate, Coquina at Castillo de San Marcos, and the brash-break, gribble and hourglass-pile wood notes.
