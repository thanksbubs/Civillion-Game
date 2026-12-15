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
