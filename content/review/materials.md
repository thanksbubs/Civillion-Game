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
