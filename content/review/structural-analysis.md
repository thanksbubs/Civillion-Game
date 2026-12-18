# Review log: structural-analysis

Skeptical-PE review of all 20 prompts in `content/topics/structural-analysis.json`. Answers went from 712 to 709: 5 cut, 2 added. Changes: 5 cuts, 4 retiers, 13 fixes.
No prompt needs retiring. Every prompt keeps at least 26 answers and has at least one answer in every tier. I checked the named-truss facts against Wikipedia. The code values I checked from knowledge were correct: HL-93 axle loads, 0.64 klf lane load, 33% dynamic load allowance, the ASCE 7 seismic definitions, and the stability coefficient limit of 0.10.

- **FIX** `ana-truss-type` / "Lenticular truss": removed aliases "Pauli truss" (Wikipedia: a variant, "the terms are not interchangeable") and "Brunel truss" (not a standard name). Note now cites the Royal Albert Bridge.
- **FIX** `ana-truss-type` / "Camelback truss": note now says "top chord has exactly five segments", matching the standard definition.
- **FIX** `ana-determinacy-term` / "Externally indeterminate": renamed "External indeterminacy". The alias "externally determinate" was the opposite classification hiding under this name; the answer now covers both.
- **FIX** `ana-determinacy-term` / "Internally indeterminate": renamed "Internal indeterminacy" for the same reason.
- **FIX** `ana-gravity-load-path` / "Sill plate": removed alias "sole plate", which is a different member (the bottom plate of a stud wall on a floor, not the plate on the foundation).
- **FIX** `ana-gravity-load-path` / "Sole plate": added at tier 4 (alias "bottom plate") as its own answer.
- **CUT** `ana-force-method-term` / "Compatibility of displacements": duplicates "Compatibility equation".
- **CUT** `ana-force-method-term` / "Stiffness coefficient": kij is a stiffness-method term, not a force-method or moment-distribution one.
- **CUT** `ana-energy-principle` / "Galerkin method": a weighted-residual method, not an energy principle or work theorem.
- **FIX** `ana-influence-line-term` / "Uniform live load": removed alias "lane load", so "lane load" now reaches the more specific "Design lane load".
- **RETIER** `ana-lateral-load-path` / "Collector" 1→2: few people name a drag strut within 25 seconds. It is learned in a design course.
- **RETIER** `ana-lateral-load-path` / "Chord" 1→2: same reason as Collector.
- **RETIER** `ana-lateral-load-path` / "Core wall" 2→1: the concrete core is one of the most widely known lateral systems.
- **CUT** `ana-lateral-load-path` / "Shear tab": a gravity shear connection, not a defensible lateral load path element in general.
- **CUT** `ana-lateral-load-path` / "Crossties": the same thing as "Continuity ties" (ASCE 7 continuous cross ties). Merged into that answer.
- **FIX** `ana-lateral-load-path` / "Continuity ties": added aliases "crossties", "cross-ties", "continuous cross ties", "continuous ties" and reworded the note.
- **RETIER** `ana-person-method` / "Williot" 2→3: the Williot diagram is far less taught than Betti, Clapeyron or Macaulay.
- **FIX** `ana-matrix-term` / "Banded matrix": removed alias "sparse matrix", because sparse is a broader, different property.
- **FIX** `ana-matrix-term` / "Sparse matrix": added at tier 3 as its own answer.
- **FIX** `ana-matrix-term` / "Global coordinates": renamed "Global and local coordinates". The alias "local coordinates" was the opposite term.
- **FIX** `ana-idealization` / "Homogeneous material": renamed "Homogeneous and isotropic". "Isotropic" is a different assumption from "homogeneous", so the name now covers both aliases.
- **FIX** `ana-stability-concept` / "Hopf bifurcation": added a note, since it was the only tier-5 stability answer without one.

Sources checked: en.wikipedia.org/wiki/Truss_bridge (Brown, Thacher, Partridge 1872, Pegram, Post, Allan, Smith 1867, Neville/Warren, Lenticular/Pauli, Camelback five segments, Waddell A, Wichert, Long, Whipple). Standard textbook facts were checked from knowledge and left as they were: Maney 1915 slope-deflection, Hardy Cross 1930, Clough coining "finite element method" in 1960, Turner et al. 1956, Hrennikoff 1941, Ronan Point 1968, Murrah 1995, Champlain Towers South 2021, AASHTO HL-93 design truck/tandem/lane, ASCE 7 SDS = 2/3 SMS, k exponent, and the 150% mass irregularity.

## Verification pass
Verify-or-cut pass over the names, dates, load models and code values the review kept from knowledge, plus a spot check of 10 tier-4/5 answers. No cuts.

- **FIX** `ana-person-method` / "Clough": note no longer says he coined "finite element method"; sources say he coined "finite element(s)" in a 1960 paper, so the note now says that.

Verified:
- "Hardy Cross" / "Moment distribution" (1930): https://en.wikipedia.org/wiki/Moment_distribution_method
- "Maney" / "Slope-deflection" (1910s): https://en.wikipedia.org/wiki/Slope_deflection_method
- "Clough" (coined "finite elements", 1960): https://en.wikipedia.org/wiki/Ray_W._Clough
- "Hrennikoff" (1941 lattice method) and Turner et al. (1956): https://en.wikipedia.org/wiki/Finite_element_method
- "Ronan Point" (1968 progressive collapse): https://en.wikipedia.org/wiki/Ronan_Point
- Murrah Building transfer girder: https://www.nist.gov/el/oklahoma-city-bombing-1995
- Champlain Towers South (2021): https://en.wikipedia.org/wiki/Surfside_condominium_collapse
- HL-93 (8/32/32 kip truck, 14-30 ft rear spacing, 2 x 25 kip tandem at 4 ft, 0.64 klf lane, IM 33%): https://www.structuremag.org/article/aashto-vehicle-live-loading/
- Fatigue truck (fixed 30 ft rear-axle spacing): https://ops.fhwa.dot.gov/freight/sw/map21tswstudy/technical_rpts/bscanalysis/05bridge_fatigue.htm
- Stability coefficient theta <= 0.10: https://www.dlubal.com/en/support-and-learning/support/knowledge-base/001877
- SDS = 2/3 SMS: https://www.iccsafe.org/building-safety-journal/bsj-technical/is-continued-use-of-the-two-period-design-spectrum-in-the-equivalent-lateral-force-procedure-of-seismic-design-permitted-by-asce-7-22/
- Ev = 0.2 SDS D and the vertical-distribution exponent k: https://idecad.atlassian.net/wiki/x/xIMiQw, https://idecad.atlassian.net/wiki/x/EYQkQw
- Mass irregularity (150 % of adjacent story): https://www.ncsea.com/app/uploads/2024/02/Seismic-Guide.pdf
- Spot check: "Hammerbeam roof" (Westminster Hall): https://en.wikipedia.org/wiki/Hammerbeam_roof
- Spot check: "Michell" (1904 minimum-weight trusses): https://en.wikipedia.org/wiki/Michell_structures
- Spot check: "Hetenyi" (Beams on Elastic Foundation, 1946): https://libcat.library.tamu.edu/Record/in00000325378
- Spot check: "Notional rating load" (NRL envelops SU4-SU7): https://www.fhwa.dot.gov/bridge/loadrating/131115.cfm
- Spot check: "Polonceau truss" (also called Wiegmann truss): https://www.gracesguide.co.uk/Camille_Polonceau
- Spot check: "Bow" (Bow's notation, 1873): https://structurae.net/en/persons/robert-bow
- Spot check: "Lamella roof" (Zollinger roof): https://www.designingbuildings.co.uk/wiki/Zollinger_roof
- Spot check: "Cooper E-80" (AREMA locomotives plus 8 kip/ft trailing load): https://www.txdot.gov/manuals/rrd/rho/construction_project_development/project_design_phase-i1003486/cooper_e_loading_calculations-i1004148.html
- Spot check: "Gerber" (hinged cantilever beam, patented 1866): https://www.taylorfrancis.com/chapters/mono/10.1201/9780429155291-10/hinged-beams-rusakov
- Spot check: "Calladine's rule" (1978 IJSS paper extending Maxwell's rule with mechanisms and self-stress states): https://www.scilit.net/publications/d8207ea936fb6baccd5d89f4f477ca4b
- Spot check: "Shakedown theorem" / "Melan's theorem" / "Koiter's theorem" (static and kinematic shakedown theorems): https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_33067488

## Answer-gap pass, December 2026 (review)
248 added answers and 112 aliases added to existing answers reviewed: 0 answers cut, 0 retiered, 8 aliases cut (one replaced), 1 note corrected.

- `ana-truss-type` / "Fink truss": cut added alias "French truss"; older texts use "French" for trusses with a raised tie and treat the names as related, not synonyms.
- `ana-analysis-method` / "Equilibrium equations": cut aliases "free body diagram" and "FBD"; a free-body diagram is a tool, not an analysis method.
- `ana-analysis-method` / "Equivalent frame method": note changed from "ACI 318 analysis…" to "from ACI 318-14 and earlier editions"; ACI 318-19 removed the DDM and EFM provisions (S. K. Ghosh, ICC overview of 318-14 to 318-19 changes, iccsafe.org).
- `ana-gravity-load-path` / "Drop panel": cut alias "shear cap"; ACI 318 defines shear caps and drop panels as different elements.
- `ana-lateral-load-path` / "Shear connectors": cut alias "studs"; in a lateral-load-path prompt "studs" also means wood wall studs.
- `ana-stability-concept` / "Unbraced length": cut alias "Lc"; in AISC 360-16 and later Lc is the effective length (KL), not the unbraced length.
- `ana-stability-concept` / "Alignment chart": replaced alias "Jackson-Mooney chart" (not a real name) with "Jackson and Moreland", matching the alias already used in `des-rc-column-design-concept`.
- `ana-plastic-analysis` / "Limit analysis": cut alias "limit state analysis"; limit states design is a different concept.

Checked from knowledge and kept: AISC 360 Chapter C (DAM) and Appendix 7 (ELM); 0.8 stiffness reduction and τb; ASCE 7 Tables 12.3-1/12.3-2 and 12.12-1, 12.8.7, horizontal irregularity Type 5 (nonparallel systems), DE = 2/3 MCER; dates and places of Sampoong, Rana Plaza, Skyline Plaza, L'Ambiance Plaza, Hotel New World.

## Obvious-answer pass review (2026-12-18)
Skeptical-PE review of the 2 answers, 48 aliases and 3 retiers added in the obvious-answer pass.
- `ana-indeterminate-cause` / "Construction sequence": alias "construction loads" kept after a trial cut. The prompt excludes applied loads, but without the alias the input partial-matches Temperature change [T0] ("construction" fuzzes into "thermal contraction", "loads" into "thermal loading"), which is worse. Owner follow-up: matcher fuzzy collision construction ↔ contraction.
- Ruling, `ana-person-method`: Young (and Poisson) stay out. The prompt asks for a method, theorem or diagram; Young's modulus and Poisson's ratio are material constants. Hooke stays (T1) because Hooke's law is a named law applied directly in every linear elastic analysis, on a par with Saint-Venant's and Hamilton's principles already on the list.

Checked and kept: Roof truss and Bridge truss (classification by use, like Through/Deck/Common truss); retiers Roller support, Units check and Symmetry check 1 → 2 (needed for the 5-answer tier-1 cap; the remaining tier-1 answers are at least as obvious); all other new aliases (K, L/r, out-of-plumbness, hinge, collapse, slip, soil, material, robust, truck/lane loading, fixed/hinged joints, rigid links, nonsingular); spot-checked with content:try.

## New prompts review (2026-12-18)
Skeptical-PE review of the 6 draft prompts in `content/drafts/structural-analysis.json`; spot-checked 13-55 inputs per prompt with content:try.
- `ana-structural-distress-sign`: 1 cut / 1 retier / 3 added. Text reworded to "Name a sign of distress you might find in an existing structure" (creaking and bouncy floors are not visible). Cut "Hinge cracks" (ambiguous term). Retier Wood decay T4→T3 ("rot" is a common first answer for wood). Added Scaling T3, Peeling paint T3, Honeycombing T4 (placement defect, but logged in condition surveys).
- `ana-cantilever-real-world`: 0 cuts / 2 retiers / 0 added. Cantilever umbrella and Cantilever gate T4→T3, because bare "umbrella" and "gate" reach them via core match; both readings are defensible (a patio umbrella pole and a swing gate are cantilevers), notes updated, alias "swing gate" added. Bare "stairs" → Floating stairs (T3) kept: it cannot be blocked without losing "cantilever stairs", and spine-wall and wall-cantilevered stairs are common.
- `ana-kind-of-moment`: 0 / 0 / 0; aliases "elastic moment" on Yield moment, "moment capacity"/"moment strength" on Nominal moment. Checked Mo = qu l2 ln²/8, M2,min = Pu(0.6 + 0.03h), Mpr with 1.25fy / Cpr Ry.
- `ana-vibration-source-control`: 0 / 0 / 1 added (Elevators T4); alias "dampening" on Supplemental damping.
- `ana-structural-software`: 0 / 0 / 0.
- `ana-analysis-result`: 0 / 0 / 1 added (Curvature T3); aliases "eigenvectors" (Mode shapes), "tension"/"compression" (Axial force), "factor of safety" (Demand-capacity ratio).

## New prompts review, round 2 (2026-12-18)
Skeptical-PE review of the 4 round-2 draft prompts in `content/drafts/structural-analysis.json`; 13-19 typical and wrong inputs per prompt spot-checked with content:try.
- `ana-works-in-tension`: 0 cuts / 0 retiers / 0 added. Cut aliases: "archery bow", "bow" on Bowstring (the bow itself is in bending); "kite" on Kite string (the kite's spars are not in tension); "bicycle wheel", "bike wheel" on Bicycle spokes and "bicycle wheel roof" on Tension ring (the rim of a wheel is in compression; it is on the compression prompt); "elevator" on Elevator cable (the car is not a tension member; "elevator" still partial-matches the cable, acceptable).
- `ana-works-in-compression`: 1 cut / 0 retiers / 0 added. Cut "Prestressed girder": a girder works in flexure; precompression is a design trick, not "works mainly in compression". Kept "chair"/"stool" aliases on Table leg (they partial-match through "chair leg" anyway, and the sweep needs them as aliases).
- `ana-reduce-building-sway`: 0 cuts / 0 retiers / 1 added (Increase lateral stiffness T2: "stiffness", "make it stiffer" scored nothing). Dropped redundant alias "fuses".
- `ana-modeling-mistake`: 0 cuts / 0 retiers / 0 added. Dropped redundant aliases "wrong load", "typos", "bugs". Checked the DAM note (0.8 on EI and EA, tau-b on EI; AISC 360 C2.3).
