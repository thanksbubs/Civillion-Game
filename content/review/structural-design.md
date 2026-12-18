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
