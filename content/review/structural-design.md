# Review log: structural-design

Skeptical-PE review of all 20 prompts (every answer, alias and note), December 2026.
Answers: 696 before, 685 after (12 cut, 1 added); 1 retier, 13 fixes. No prompt text, id, difficulty or addedOn changed; every prompt keeps ≥27 answers and all tiers 0–5 filled.

- **FIX** `des-type-bridge` / "Moon bridge": removed alias "camelback bridge": "camelback" normally means the camelback (Parker-type) truss bridge, so it over-credited a truss answer at tier 4.
- **RETIER** `des-steel-shape-section-type` / "I-beam" 1→0: the generic name is the single most common thing anyone types for a steel shape.
- **FIX** `des-steel-shape-section-type` / "Sheet pile section": note no longer says sheet piles are hot-rolled only; many US Z sections are cold-formed.
- **CUT** `des-masonry-unit-bond-pattern` / "Frog": a recess in a brick, not a masonry unit, bond pattern or brick position.
- **FIX** `des-type-weld-symbol-process` / "Back weld": removed alias "backing weld": in AWS A3.0 a backing weld is a different weld (made before the groove weld); note clarified.
- **CUT** `des-concrete-slab-floor-system` / "Precast hollow core with topping": duplicates "Hollow core plank" plus "Topping slab" already in the list.
- **FIX** `des-concrete-slab-floor-system` / "Steel joist with concrete deck": removed alias "joist slab system", which reads as the one-way concrete joist slab (a different answer).
- **CUT** `des-term-aci-beam-flexure` / "Kent-Park model": a confined-concrete model for columns and seismic analysis, not a term from ACI flexural design of beams.
- **CUT** `des-term-aci-beam-flexure` / "Mander model": a confined-concrete model, not a term from ACI flexural design of beams.
- **FIX** `des-term-aci-beam-flexure` / "Effective moment of inertia": removed alias "Branson equation": ACI 318-19 and later compute Ie with a Bischoff-type expression, so Branson is no longer the ACI term.
- **FIX** `des-rc-column-design-concept` / "Crossties": removed alias "135-degree hooks" (a hook geometry, not a crosstie).
- **FIX** `des-rc-column-design-concept` / "Minimum eccentricity": note corrected: the concept is still in ACI 318 via M2,min, not only in older codes.
- **FIX** `des-limit-state-steel-tension-member` / "Slenderness limit": added note: AISC D1 gives L/r ≤ 300 only as a recommendation.
- **FIX** `des-limit-state-steel-tension-member` / "Hydrogen embrittlement": note corrected: the galvanizing ban on A490-grade bolts comes from ASTM F3125/RCSC, not AISC 360.
- **FIX** `des-prestressed-precast-term` / "Ducts": removed alias "sheathing": sheathing is the plastic jacket of unbonded monostrand, a different component from a duct.
- **CUT** `des-term-aci-beam-shear` / "Modified compression field theory": basis of the AASHTO LRFD general shear method, not a term from ACI shear design.
- **CUT** `des-term-aci-beam-shear` / "Kani's valley": research background, not a term from ACI shear design.
- **CUT** `des-term-aci-beam-shear` / "Half phi Vc rule": the minimum-stirrup trigger for nonprestressed beams changed in ACI 318-19 (no longer 0.5φVc), so the answer is edition-dependent and its note out of date.
- **FIX** `des-term-aci-beam-shear` / "Torsion": removed alias "closed stirrups" (a detailing requirement, not torsion itself).
- **CUT** `des-lateral-system-steel` / "Tuned mass damper": a motion-control device, not a lateral force-resisting system.
- **CUT** `des-lateral-system-steel` / "Base isolation": an isolation system that reduces demand; ASCE 7 treats it separately from seismic force-resisting systems.
- **CUT** `des-lateral-system-steel` / "Supplemental damping": a damping system added to a frame, not itself a lateral force-resisting system.
- **CUT** `des-lumber-grade-stamp` / "Pressure treated": preservative treatment is shown on a separate treatment tag or quality mark, not as a lumber grade, size category or grade-stamp marking.
- **CUT** `des-masonry-design-term` / "Empirical design": removed from TMS 402 in the 2022 edition; the prompt names TMS 402/602.
- **FIX** `des-masonry-design-term` / "Grout lift": removed alias "grout pour": TMS 602 defines pour and lift separately; added "Grout pour" (tier 4) as its own answer.
- **FIX** `des-lumber-grade-stamp` / "No. 1 and Better": note corrected: it is its own grade with tighter limits, not a mix of No. 1 and Select Structural.

## Sources checked
Verified on official sites:
- concrete.org: ACI CODE-318-25 preview (title page and full table of contents: chapter titles, Appendices A–E, 8.9 lift-slab, 9.9 deep beams); ACI 318-25 seminar flyer (318-25 references ACI CODE-440.11 for GFRP bars); 318-99 table of contents (Unified Design Provisions were Appendix B there).

Checked only against secondary sources or professional knowledge (not confirmable on an allowed official site this session):
- TMS 402-22 deleting the empirical design appendix (search results quoting a STRUCTURE magazine article and a TMS cross-reference list; masonrysociety.org and structuremag.org were not reachable).
- ACI 318-19 changes to the minimum shear reinforcement trigger and to the Ie expression (Bischoff-type in place of Branson's): from knowledge of the code; the 318-25 preview does not include those sections.
- AWS A3.0 back weld versus backing weld, RCSC/ASTM F3125 galvanizing limits, AISC 360-22 D1 L/r ≤ 300 recommendation, NDS factor list, lumber grading terms (aisc.org returned 403; awc.org not reachable).

## Curation (after review)
- `des-nds-adjustment-factor`: all 27 factors and symbols cross-checked against the NDS factor tables (incl. glulam C_I, C_vr, C_c; connection C_g, C_Δ, C_eg, C_tn, C_di, C_st; pole/pile C_ct, C_cs, C_ls). No changes needed.
- Items the review could not check on official sites (TMS 402-22 empirical design, ACI 318-19 Ie and minimum-stirrup changes) only led to cuts or alias removals, so no unverified answer remains from them.

## Answer-gap pass, December 2026 (review)
256 added answers and 153 aliases added to existing answers reviewed: 4 answers cut (1 merged into another), 1 renamed, 0 retiered, 5 aliases cut, 4 notes corrected.

- `des-type-reinforcement-concrete` / "U-bars": cut as a duplicate of "Hairpins" (same U-shaped bar); "U-bars" became an alias of "Hairpins" and that note was broadened.
- `des-type-reinforcement-concrete` / "Deformed wire": renamed "Wire reinforcement" because it carried the alias "plain wire", which is not deformed wire; aliases now include "deformed wire" and "plain wire"; note cites ASTM A1064 (plain and deformed wire and welded wire reinforcement).
- `des-lateral-system-steel` / "Base isolation": cut; isolation is not a seismic force-resisting system (ASCE 7 Ch. 17 still needs an SFRS above the isolators).
- `des-lateral-system-steel` / "Supplemental damping": cut; ASCE 7 Ch. 18 damping systems are added to an SFRS and are not one.
- `des-lateral-system-steel` / "Tuned mass damper": cut; a TMD reduces motion and does not resist lateral force.
- `des-lateral-system-steel` / "Cold-formed steel shear wall": cut alias "light frame"; too generic (wood light-frame walls are a different system).
- `des-type-weld-symbol-process` / "Groove angle": cut alias "bevel angle"; AWS A2.4 treats the bevel angle (one member) and the groove angle (included angle) as different dimensions.
- `des-term-aci-beam-flexure` / "Beam width": cut alias "web width"; for flanged sections b and bw differ.
- `des-term-aci-beam-flexure` / "Skin reinforcement": note changed from "deep beams" (a defined ACI term) to "beams deeper than 36 in." (ACI 318 9.7.2.3).
- `des-limit-state-steel-tension-member` / "Slenderness limit": cut added aliases "sag" and "vibration"; they are reasons for the L/r recommendation, not names of a limit state.
- `des-masonry-design-term` / "Empirical design": note now says it was dropped from TMS 402 in the 2022 edition (Appendix A deleted; TMS 402 2016-to-2022 cross-reference list, masonrysociety.org).

Checked from knowledge and kept: AISC 360 J4.1, ACI 0.80/0.85 Po, r = 0.30h, εt ≥ 0.004, fr = 7.5√f'c, Ec = 57,000√f'c; ASTM C216, C62, C652, C55; modular, Norman and utility brick sizes; Redwood Inspection Service rules (now administered by WWPA).

### Answer-gap pass: owner follow-ups
- des-term-aci-beam-flexure: moved "As" to Area of tension steel. The old alias "A's" on Compression steel normalizes to "as", so typing As (the commonest ACI symbol) scored Compression steel [T4]. Compression steel keeps "As prime".

## Obvious-answer pass review (2026-12-18)
Skeptical-PE review of the 4 answers, 45 aliases and 15 retiers added in the obvious-answer pass.
- `des-term-aci-beam-flexure` / "Design moment strength": cut alias "design moment"; in practice "design moment" usually means the demand Mu, so it would score the wrong answer.
- `des-type-bridge` / "Culvert": note reworded to the NBIS definition (more than 20 ft of opening measured along the roadway centerline).
- Ruling, Culvert (T3) kept: NBIS (23 CFR 650) inventories culverts over 20 ft as bridges and the NBI coding guide lists Culvert as a main-span structure type; inspectors call them bridge-class culverts.
- Ruling, ACI flexure: fy at T2 with f'c at T1 is fine. The tier-1 cap forced one out, and f'c is the term the stress block is built on and the one more often typed; no swap.

Checked and kept: Concrete bridge and Steel bridge (by material, matching Timber bridge at T2), Slip-critical bolt (RCSC joint type; T2 above Pretensioned bolt at T3 since it is better known), all 15 retiers (each moves an answer out of an over-cap tier 0 or tier 1 and the remaining low-tier answers are the more common ones), and the other new aliases (shear wall on SPSW, since the prompt already says steel and "steel shear wall" core-matches it anyway; WUF, PT, MRF, WWM, 2x4 family, ladder/Dur-O-Wal, net section, critical section at d); spot-checked with content:try.

## New prompts review (2026-12-18)
Skeptical-PE review of the 7 draft prompts in `content/drafts/structural-design.json`; spot-checked 10-100 inputs per prompt with content:try.
Flagged items checked and kept: ASCE 7-16 Ch. 3 dead load (built-in partitions are dead load, the partition allowance is live load per 4.3.2; cranes and material handling systems; landscaping at soil saturation; solar panels, supports and ballast); ACI 318-19 standard hook bend diameters (6db #3-#8, 8db #9-#11, 10db #14/#18), ψt = 1.3 (>12 in. below), ψs = 0.8 (#6 and smaller), ψg new in 318-19, Class B = 1.3ld, noncontact spacing ≤ lesser of ℓst/5 and 6 in., Type 2 mechanical splice; AISC Manual Tables 3-2 (W-shapes selection by Zx), 3-10 (available moment vs. unbraced length), 4-1 (available axial compression strength; 4-1a in the 15th/16th eds.); CRSI tie names (snap/simple, wrap-and-snap, saddle, wrap-and-saddle, figure-eight).
- `des-highway-bridge-part`: 0 / 0 / 0; alias "shoulder" on Roadway.
- `des-roof-shape-feature`: 1 cut / 0 retiers / 8 added. Cut "Mansard curb": "curb roof" is another name for a gambrel/mansard roof itself, not the break line. Overflow drain note corrected (rain load assumes blocked primary drains and water up to the secondary drains; old note had it backwards). Added Rafters T2, Roof truss T2 (fixes bare "truss" going vague), Purlins T3, Roof sheathing T3, Attic T3, Cathedral ceiling T4, Pent roof T4, Weathervane T4.
- `des-dead-load-component`: 0 / 0 / 1 added (Doors T3); removed alias "membrane" from Waterproofing so bare "membrane" goes to Roofing; aliases "rebar", "reinforcing steel" on Self-weight.
- `des-aisc-beam-column-term`: 0 / 0 / 6 added (Modulus of elasticity T2, Gross area T2, HSS T2, Beam-column T2, Steel Construction Manual T2, Tensile strength Fu T3). "Young's modulus" not aliased: it makes bare "young" score (sweep hit).
- `des-rebar-detailing-term`: 0 / 0 / 4 added (Temperature and shrinkage reinforcement T2, Welded wire reinforcement T2, Galvanized bars T4, Stainless steel bars T4).
- `des-steel-connection-part`: 0 / 0 / 2 added (Self-drilling screw T3, Post-installed anchor T3); alias "tab" on Shear tab.
- `des-structural-drawing-abbreviation`: 0 / 0 / 14 added (K, FDN T2; B.O., EA, MTL, WD, PC, WF, GR, SMF T3; ABV, BLW, SCBF, BRBF T4).

## New prompts review, round 2 (2026-12-18)
Skeptical-PE review of the 4 round-2 draft prompts in `content/drafts/structural-design.json`; 10-43 typical and wrong inputs per prompt spot-checked with content:try.
- `des-something-engineer-designs`: 0 cuts / 0 retiers / 0 added. Kept "Aquarium" (large acrylic tanks and their supports are engineered) and "Tree house" (permitted tree houses need engineered attachments and platforms) at T4.
- `des-structural-material`: 0 cuts / 0 retiers / 0 added. Cut alias "plastic" on FRP (unreinforced plastic is not a structural material; "fiber reinforced plastic" stays). Kept "paper"/"cardboard" on Paper tubes (Shigeru Ban; the name partial-matches "paper" anyway).
- `des-structural-drawing-item`: 0 cuts / 0 retiers / 0 added.
- `des-number-by-heart`: 0 cuts / 0 retiers / 0 added; cut vague alias "reaction" on wL/2. Code values checked:
  - OSHA 1926.755(a)(1) 4 anchor rods per column and 1926.756(a)(1) at least two bolts per connection before releasing the hoisting line: confirmed on osha.gov.
  - AISC 360 E3 (4.71√(E/Fy) boundary, Fcr = 0.877Fe) and E2 user note (Lc/r preferably ≤ 200): aisc.org was not reachable from this session; confirmed from knowledge plus secondary course notes (Purdue CE 470). Fillet weld 1.392 / 0.928 kips/in per sixteenth recomputed: 0.60 × 70 × 0.707/16 = 1.856; × φ 0.75 = 1.392; ÷ Ω 2.00 = 0.928.
  - ACI 318-19 values (cover 3/4, 1-1/2, 3 in; φ 0.9/0.75/0.65; 0.003; εty + 0.003; 0.0018; 57,000√f'c; 7.5√f'c; 2√f'c, 4√f'c; √f'c ≤ 100 psi; 2500 psi minimum), IBC Table 1604.3 (L/360, L/240, L/180), ASCE 7 (40/50/20/100 psf, 15 psf partitions, 0.9D + 1.0W, 0.6D + 0.6W, 0.020hsx) checked from knowledge of the current editions; concrete.org and asce.org were not fetched. Nothing cut.
- Owner, at merge: cut "Paper tubes" from des-structural-material. A bare "paper" scored it at T5, which rewards a guess more than knowledge of Shigeru Ban's paper-tube buildings.

## Review: round 3 additions (2026-12-18)
Skeptical-PE review of the round-3 writer pass: ~480 new answers and ~250 aliases on 28 existing prompts, plus the 4 draft prompts (`des-wall-type`, `des-strengthen-existing`, `des-tower-type`, `des-site-visit-check`).
Counts: prompts reviewed 32 (28 existing with additions + 4 drafts, all 4 drafts kept); answers cut 25 (23 existing-prompt additions + 2 draft); aliases cut 157; retiers 0; added 2 (split out from cut aliases); notes fixed 2; 1 added answer renamed.

Answers cut:
- `des-member-type-steel-building-bridge` / Moment frame: a lateral system, not a member type.
- `des-masonry-unit-bond-pattern` / Brick on end: just a description of Soldier, which is already an answer.
- `des-type-weld-symbol-process` / Oxyacetylene, Laser, Friction, Resistance, Electron beam, Forge, Thermite welding: not arc processes and not AWS weld types; the prompt says "arc welding process".
- `des-type-weld-symbol-process` / Preheat, Undercut, Porosity, Weld inspection, WPS, Weld tab, Weld access hole: procedure items, defects and details, not a weld type, weld symbol element or process.
- `des-limit-state-steel-tension-member` / Thread stripping: not an AISC 360 limit state for tension members or their connections.
- `des-bolt-fastener-tightening-method` / Toggle bolt, Shackle: drywall anchor and rigging hardware, not structural bolts or fasteners.
- `des-aisc-beam-column-term` / Rm: dropped from the Cb equation after AISC 360-05. Q factor (Qs, Qa): replaced by the effective-area method in AISC 360-16 E7. Neither is in the current spec.
- `des-structural-material` / Hempcrete: non-loadbearing infill, not a structural material. Cardboard (paper, paper tubes): the owner cut Paper tubes at the round-2 merge because bare "paper" scored at a high tier. This put it back under another name.
- Draft `des-strengthen-existing` / Replace the member: replacement, not strengthening. Temporary shoring: temporary, does not strengthen the member.

Aliases cut (each one named a different thing, was wrong, or was a vague word that would score):
- des-type-bridge: interchange (Overpass); ford (Low-water crossing; a ford is not a bridge).
- des-steel-shape-section-type: HEA, HEB on IPE (European H-sections, not IPE).
- des-member-type-steel-building-bridge: frame (Bent).
- des-wood-light-frame-member: deck, decking (Subfloor; an exterior deck is different); cross brace, wall bracing (Let-in bracing); riser (Stair tread).
- des-masonry-unit-bond-pattern: king/queen size brick (Jumbo brick; different nominal sizes); frogged brick, frog (Cored brick; a frog is a depression, not cores); open end block, H block (Stretcher block; distinct units).
- des-type-steel-connection: angle connection (ambiguous between single and double angle); UFM, uniform force method (a design method, not a connection); anchor rod (Base plate).
- des-type-weld-symbol-process: cap pass, fill pass (Root pass); single pass (Multipass, its opposite); 6010, E6010, electrode (E70XX; E6010 is a different electrode).
- des-concrete-slab-floor-system: form deck (Composite deck; form deck is non-composite); L beam (T-beam floor); thickened edge slab (Monolithic slab; it belongs to Thickened slab).
- des-failure-mode-rc-beam: arch action (a mechanism, not the failure).
- des-term-aci-beam-flexure: stress diagram (Strain diagram); number of bars (Bar size).
- des-rc-column-design-concept: bending moment, moment (Combined axial load and bending); least dimension (Ties); drop panel (Column capital; a slab element); T column, T-shaped column (L-shaped column).
- des-limit-state-steel-tension-member: gross area, deformation (Yielding); bolt spacing, edge distance, minimum edge distance, spacing (Bolt tearout; geometry, not the limit state); sag, stiffness, vibration (Slenderness limit).
- des-prestressed-precast-term: compression limit (Allowable tension limit); bar (Prestressing bar, too generic); plant, yard (Precast plant); erection (Handling); NEXT beam (Bulb tee girder; a different section).
- des-lateral-system-steel: link beam (EBF; a component); tube in tube (Framed tube; a different system); exoskeleton (Braced tube).
- des-bolt-fastener-tightening-method: bolt (High-strength bolt) and screw (Self-drilling screw), the prompt's own words, which made a bare word score; grade 5 (Grade 8 bolt; a different grade).
- des-nds-adjustment-factor: slenderness (Column stability factor); edge distance, end distance, spacing (Geometry factor; inputs to C-delta, not the factor).
- des-lumber-grade-stamp: 4x4 (Posts and Timbers; 4x4 is dimension lumber, P&T is 5x5 and larger); actual size (Nominal size, its opposite).
- des-masonry-design-term: lintel angle (Shelf angle); expansion (Moisture expansion, too generic); #9, No. 9 (Maximum bar size; No. 9 is the strength-design limit, No. 11 the general one, so the bare number is misleading).
- des-highway-bridge-part: bascule leaf (Lift span; a different kind of movable span); vertical clearance, clearance (Navigation channel); voussoir, arch ring (Keystone).
- des-roof-shape-feature: BUR, tar and gravel (Flat roof; a roofing system, not the shape); tower (Conical roof); awning, canopy (Porch roof); ice dam, underlayment, felt, roofing felt (Ice and water shield).
- des-dead-load-component: servers (movable, live load); anchors, plates, bolts, welds (Misc metals, too generic); cover board, flashing, gutters (Coping); safe (Vault; a safe is movable).
- des-aisc-beam-column-term: flange local bending (Concentrated loads; that is the J10.1 limit state).
- des-rebar-detailing-term: 12db (180-degree hook; 12db is the 90-degree hook extension, and the 180 is 4db, at least 2-1/2 in.); bar callout, callout (Placing drawings); each face, EF, top and bottom, T&B (Each way; different notes); blockout (Sleeve).
- des-steel-connection-part: connection plate, cover plate (Splice plate); wrap plate, side plate (Kidney plate).
- des-structural-drawing-abbreviation: ID (OD (outside diameter), its opposite); XXS (XS; double extra strong is a different schedule).
- des-something-engineer-designs: plant (Factory); gazebo, pavilion (Pergola); gate (Fence); embeds, base plate (Anchor bolts); vault (Bunker); repair (Foundation repair, too generic); tieback wall, tieback (Soil nail wall; a different system); levee (Floodwall; earthen, different); canal (Aqueduct); atrium (Skylight); window wall (Storefront); trench, utility trench (Duct bank); minaret, bell tower, clock tower (Steeple).
- des-structural-material: HSS, pipe (Steel; shapes, not the material); hollow core (Composite steel and concrete; hollow core is precast concrete); mortar (Grout; a different material).
- des-structural-drawing-item: address, logo (Title block, too generic); importance factor (Risk category).
- des-number-by-heart: shear flow (VQ/Ib; shear flow is VQ/I); 110 pcf (115 pcf; a different value); 48 tie diameters, 48 db (16 db; a different limit).
- Draft des-strengthen-existing: steel (Steel plates); column, support (Add a column); beam (Add a beam); span (Reduce the span), the prompt's own words, which let a bare word score; wood, LVL, glulam (Sistering; materials); cable (Post-tensioning); fill (Concrete-filled tube).
- Draft des-tower-type: office, apartment, hotel (Skyscraper); eiffel tower, eiffel, cn tower, space needle (Observation tower; named structures, and the CN Tower is a communications tower).
- Draft des-site-visit-check: screws (Nailing); level (Plumbness; level is horizontal); snug tight (Bolt pretension; snug-tight means not pretensioned).

Fixes and additions:
- des-number-by-heart / 0.004: note said "old" ACI limit. ACI 318-19 9.3.3.1 still requires εt ≥ 0.004 for nonprestressed beams; note corrected.
- des-number-by-heart / 16 db: note narrowed to the 16 bar diameters limit. Added "48 tie diameters" (T4, ACI 318-19 25.7.2.1) and "VQ/I" (T3, shear flow) as their own answers, so the cut aliases still score correctly.
- des-something-engineer-designs / Church renamed "House of worship" (aliases church, cathedral, mosque, temple, synagogue), so mosque and temple are not aliases of "Church".

Checked and kept: the code values in des-number-by-heart (unit conversions; 57,000√4000 = 3605 ksi; 33wc^1.5√f'c; DF-L No. 2 E = 1,600,000 psi per the NDS Supplement; 60/29,000 = 0.00207; 0.80 Po for tied columns; L/480 per ACI Table 24.2.2; the 1-8 % column steel ratio; beam deflection and moment formulas, including wL^4/185EI for a propped cantilever); minimum beam depths L/16, L/18.5, L/21, L/8 (ACI Table 9.3.1.1); shear d/4 and 12 in. when Vs > 4√f'c bw d, 2√f'c, 8√f'c; column 0.80/0.85, φ 0.75 spiral, 4 and 6 minimum bars; SpeedCore as C-PSW/CF; KBB, SidePlate and ConXL (AISC 358 prequalified); TMS 402 formerly ACI 530/MSJC; ASTM C90, C270, C476, C62, C216; ASTM A449, A354 BD, A193 B7; metric classes 8.8 and 10.9; precut stud 92-5/8. The new abbreviations are standard; the full-word aliases on them follow the existing pattern on this prompt (e.g. "beam" on BM). WT (weight) kept, though on steel drawings WT more often means a structural tee.
Unsure, kept: Natural bridge (T4; a landform, but it is on common "types of bridge" lists); Base isolation and Damped frame on the steel LFRS prompt (ASCE 7 treats these as seismic isolation and damping systems, not as the LFRS); A615/A706 aliases on Grade 60 (the specs, not the grade); Bone (T5) as a structural material.

## Review: round 4 prompts (2026-12-18)

Prompts reviewed 6, kept 6, cut 0, reworded 0. Answers cut 2. Aliases cut 4. Retiers 1. Notes fixed 4.

- `des-serviceability-check`: cut Out-of-plumb and Floor flatness (construction tolerances, not serviceability checks in design).
- `des-serviceability-check`: cut aliases "galloping" and "flutter" on Vortex shedding (aeroelastic instabilities, a strength/stability matter).
- `des-serviceability-check`: retier Camber 1 → 2 (not a first answer for most players).
- `des-serviceability-check`: note on Masonry support deflection now says L/600 only; the 0.3 in cap from older TMS 402 editions could not be confirmed for the current edition. Note on Bridge live-load deflection reworded (AASHTO LRFD optional L/800 vehicular, L/1000 with pedestrians; confirmed). Note on Mullion deflection now cites AAMA TIR-A11 L/175 for spans up to 13 ft 6 in (confirmed via California DSA IR 24-2).
- `des-roof-item`: note on Rain-on-snow surcharge reworded: ASCE 7's 5 psf applies to wide low-slope roofs (slope < W/50) in light ground-snow areas (confirmed).
- `des-floor-to-floor-item`: cut alias "floor" on Floor slab (the prompt's own word).
- `des-structural-submittal`: cut alias "rotational capacity test" on Pre-installation verification (a different ASTM F3125 test).

Checked and kept: ASCE 7 garage loads (40 psf, 3,000 lb wheel load), short-column effect, encapsulated PT, interstitial floors, AISC fabricator certification.

## Review: round 5 prompts (2026-12-18)

Prompts reviewed 6, kept 6, cut 0, reworded 1. Answers cut 5. Aliases cut 7. Retiers 0.

- `des-letter-named-member`: reworded to "...named for the letter it looks like" because 13 answers repeated `des-steel-shape-section-type`. Cut S shape and M shape (S = standard and M = miscellaneous, not letter shapes). Renamed W shape to H-beam (W stands for wide flange; the section looks like an H), with aliases "h-section" and "h shape"; "w section" and "wide flange" were dropped. Kept C, MC, L, WT, ST and MT (channel, angle and tee shapes look like their letters). Every designation was checked against AISC usage (W, S, M, HP, C, MC, L, WT, MT, ST), as were X, K, V, inverted-V/chevron and inverted-Y bracing, the W (Fink) truss, the K-truss, the USACE T-wall, H-frame scaffold, and T-, U-, J- and L-bolts.
- `des-house-survive-storm-quake`: cut Roof-to-wall connectors (the same thing as Hurricane straps; its names moved there as aliases). Cut alias "strong-wall" from Steel moment frame at garage (a prefab shear wall, not a moment frame).
- `des-wood-framing-connector`: cut Stud protector plate (protects pipes; it connects nothing) and Strong-Wall (a prefab shear wall panel, not a connector). Cut aliases "bracket" (Framing angle; too generic), "rafter tie" (Hurricane tie; a rafter tie is a wood member) and "megant" (Concealed beam hanger; could not confirm the product).
- `des-metal-building-component`: cut alias "eave" from Eave trim (ambiguous with Eave strut).
- `des-heavy-floor-item`: kept. Its overlap with the analysis draft was removed by cutting `ana-point-load-item`. The library stack room note (ASCE 7, 150 psf) is correct.
- `des-cut-embodied-carbon`: kept. It shares 11 answers with `eco-cost-saving-idea` and 4 with `env-carbon-footprint-reduction`, but asks a distinct question; there was no basis to cut valid answers. ASTM C1866 (ground-glass pozzolan), Type IL, A913 and HYBRIT were checked.
- `des-wood-framing-connector`: it shares 8 common connectors with `job-fastener-concrete-anchor` (25%), which is acceptable for a specialist connector prompt.

## Review: round 6 prompts (2026-12-19)

Prompts reviewed 6, kept 6, cut 0, reworded 0. Answers cut 5, added 2. Aliases cut 2. Retiers 0. Notes fixed 2.

- `des-deflection-drift-limit`: "L/400" scored as H/400 through a partial number match, and "H/600" scored as L/600. Fixed both by adding real limits: L/400 (T3; lateral deflection of crane runway girders, CMAA 70 and AISC Design Guide 3, 2nd ed.) and H/600 (T3; the ASCE 7 serviceability commentary gives 1/600 to 1/400 of the height as the usual wind drift range). Cut 0.013hsx (no masonry wall frame row in ASCE 7 Table 12.12-1 could be confirmed). Checked and kept: IBC Table 1604.3 (L/360, L/240, L/180, L/120), ACI 318 Table 24.2.2 (L/480), TMS 402 (L/600 or 0.3 in), AASHTO 2.5.2.6.2 (L/800, L/1000, L/300, L/375), IBC 2403.3 glass framing (L/175 or 3/4 in), EN 1992-1-1 7.4.1 (L/250, L/500), ASCE 7 Table 12.12-1 (0.025, 0.020, 0.015, 0.010, 0.007 hsx).
- `des-strut-and-tie-region`: all 23 answers are real D-regions (geometric or load discontinuities; ACI 318 Ch. 23, AASHTO 5.8.2 and TxDOT bent-cap practice). Cut alias "local zone" from Anchorage zone (the local zone is proportioned from bearing tests or AASHTO bearing rules; STM is for the general zone) and "short span" from Load near a support (a short span is not a short shear span).
- `des-reference-book`: cut NDS Supplement (the Design Values supplement is part of the ANSI/AWC NDS standard, which the prompt excludes).
- `des-stadium-structure`: kept the generic tier 0–2 answers (columns, shear walls, piles, retaining walls), which are valid for "an element or system you'd find in a stadium". The deep cuts are all stadium-specific and correct: cable dome (Geiger; Levy's Hypar-Tensegrity at the Georgia Dome), lamella dome (Superdome, Astrodome), spoked-wheel roof, roof bogies, the State Farm Stadium rollout field tray.
- `des-facade-attachment`: cut Lintel (a loose lintel bears on the masonry and does not tie the veneer to the structure) and Spandrel beam (the structure the facade ties to, not the tie). Cut Outrigger strut (term not confirmable; its alias "strongback" is a CFS bridging member). Helping hand bracket note reworded: it is a common generic name, not a trade name.
- `des-base-plate-check`: OSHA 1926.755(a)(1)-(2) checked on osha.gov (minimum 4 anchor rods; 300 lb eccentric load 18 in from the column's outer face). Note now gives the 18 in.
