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

## Review: round 3 additions (2026-12-18)
Skeptical-PE review of the round-3 additions: 32 existing prompts with added answers/aliases (182 answers, 251 aliases kept) and the 4 draft prompts in `content/drafts/structural-analysis.json`. Counts: 36 prompts reviewed, 19 answers cut, 1 retier, 1 answer added, 16 aliases cut, 1 draft note fixed. All 4 drafts kept.
- `ana-structural-form`: cut Pyramid (a shape, not a load-carrying classification).
- `ana-truss-type`: cut Tied arch truss (a tied arch is not a truss; arch trusses are already Bowstring and Burr arch). Box truss: cut aliases "triangular truss", "tri truss" (a different cross-section).
- `ana-indeterminate-cause`: cut Camber (the stress-free fabricated shape; misfit is Fabrication error) and Residual stress (self-equilibrating in the section, present in determinate members too; not a redundancy effect).
- `ana-person-method`: cut Young and Poisson again (earlier ruling: material constants, not methods, theorems or diagrams).
- `ana-matrix-term`: cut alias "minor" on Cofactor (minor and cofactor differ by sign) and "orthonormal", "orthonormal basis" on Unit vector (not the same thing; Basis is its own answer).
- `ana-fea-term`: cut alias "stress concentration" on Stress singularity (finite vs infinite stress); added Stress concentration T2 as its own answer (aliases stress raiser, hot spot).
- `ana-nonlinearity-source`: cut Nonlinear damping (duplicates Nonlinear dampers) and Shrinkage (an imposed strain, handled linearly); cut alias "viscoelastic" on Nonlinear dampers (VE dampers are usually modeled as linear).
- `ana-progressive-collapse` / Hat truss: cut alias "transfer truss" (a different element).
- `ana-cantilever-real-world`: cut Dock (docks and piers sit on piles), Towel bar (supported at both ends), Coat rack (duplicates Coat hook; "coat hanger" is not a cantilever). Cut aliases "beam" on Cantilever beam (most beams are not cantilevers), "table" on Desk, and "flag" on Mast (it sent "flag" to Mast T3 instead of Flagpole T0).
- `ana-vibration-source-control` / Inertia base: cut aliases "housekeeping pad", "concrete pad" (a housekeeping pad is not an isolated inertia base).
- `ana-structural-software`: cut Civil 3D, SketchUp, Navisworks, Bluebeam (not structural analysis or design software) and GeoStudio, Slide2 (slope stability and seepage). Kept MicroStation (drafting, on a par with AutoCAD already on the list), PLAXIS and FLAC (used for soil-structure interaction), Inventor, CATIA, SolidWorks (built-in FEA).
- `ana-works-in-tension`: cut alias "bow" on Bowstring again (the bow is in bending; earlier ruling) and "pulley" on Winch cable (the sheave is not the tension member; "pulley rope" stays).
- `ana-reduce-building-sway`: cut Seismic joint (prevents pounding, does not reduce sway) and Ductile detailing (adds ductility, not stiffness or damping). Retier Add mass 2→3 with a note: it cuts wind-induced accelerations, but adds seismic force.
- Draft `ana-failure-cause` / Aeroelastic flutter: cut alias "galloping" (a different aeroelastic instability).
- Draft `ana-reanalysis-reason` / Building recertification: note fixed. Miami-Dade and Broward had 40-year recertification long before 2021; Florida made milestone inspections statewide after Champlain Towers South.
- Draft `ana-model-input`: no "Young's modulus" alias needed ("young's modulus" already partial-matches Modulus of elasticity; an alias would make bare "young" a sweep hit that cannot be allow-listed until the draft merges). No `young|ana-model-input` entry was in content/sweep-allow.json.

Checked and kept: Hyatt Regency walkway (note correct: the changed hanger-rod detail doubled the load on the fourth-floor box-beam connection), Whipple 1847, Galileo 1638, Prestress relaxation and Elastic shortening (change hyperstatic forces in restrained PT frames), Golden Gate Bridge, Kinetic energy and External work (on a par with Strain energy), seismology terms (magnitude, intensity, epicenter, hypocenter) on the seismic-term prompt, hsx as story height, the FEA, model-check and modeling-mistake additions. Draft arch types checked: strainer (scissor) arches at Wells, Marsh rainbow arch, network arch.

## Review: round 4 prompts (2026-12-18)

Prompts reviewed 6, kept 6, cut 0, reworded 0. Answers cut 0. Aliases cut 11. Answers renamed 1. Retiers 0.

- `ana-output-unit`: cut alias "kip-ft/rad" on Kip-inch per radian, and "kip/in3", "kci" on pci (different units).
- `ana-built-as-truss`: cut aliases "rafters" on Roof (rafters aren't a truss), "steel bridge" on Bridge (most steel bridges are girders), "sign" and "highway sign" on Overhead sign structure (too generic), "pipe rack" on Pipe rack bridge (most pipe racks are moment or braced frames).
- `ana-diagram-plot`: cut aliases "load", "loading" on Load diagram (bare category words); "bow's notation" on Maxwell-Cremona diagram (a labelling scheme, not the diagram). Renamed Moment envelope to Moment or shear envelope so its "shear envelope" alias is a true match.
- `ana-extra-deflection-cause`: note on Ignored long-term multiplier checked: ACI 318 λΔ = ξ/(1 + 50ρ′) is correct.

Checked and kept: Hartford Civic Center space-frame collapse (1978), Kresge/TWA/Kingdome/Los Manantiales/Palazzetto/L'Oceanogràfic shells, ISS truss, Freyssinet/Mesnager concrete hinges, Gerber hinge, Williot diagram, tripartite plot, mechano-sorptive creep, tension stiffening.

## Review: round 5 prompts (2026-12-18)

Prompts reviewed 6, kept 5, cut 1, reworded 0. Answers cut 2 (not counting the cut prompt). Aliases cut or moved 4. Retiers 3.

- Cut prompt `ana-point-load-item`. It shared 14 to 16 answers (piano, safe, aquarium, hot tub, bathtub, forklift, server racks, transformer, statue...) with draft `des-heavy-floor-item` and 14 with `des-dead-load-component`. It was also too open-ended: any object can be modeled as a point load. Its ASCE 7 Table 4.3-1 note (2,000 lb office concentrated load) was correct.
- `ana-everyday-beam-both-ends`: renamed Uneven bars to Gymnastics bars, so "parallel bars", "high bar" and "horizontal bar" are true aliases rather than different apparatus. Cut alias "goal post" from Soccer goal crossbar (the post is the vertical member).
- `ana-moving-load-structure`: cut Ship lift (a syncrolift platform is not a moving-load structure, and travelift was a different machine). Cut alias "escalator" from Moving walkway (a different thing). Retier Crane runway T0→T1 (not a first answer for students).
- `ana-construction-stage-load`: cut ASCE 37 (a standard, not a load or condition). Moved alias "tower crane" from Tower crane tie-in to Crane loads (typing "tower crane" means the crane's loads). Retier Overhang bracket loads T4→T5 (a bridge-girder specialist check) and Early-age shrinkage T5→T4 (plastic shrinkage is common knowledge). The OSHA 1926.502(d)(15) note (5,000 lb per worker or a qualified-person design with a safety factor of 2) is correct.
- `ana-eccentric-load-source`: cut alias "accidental torsion" from Accidental eccentricity (seismic diaphragm torsion is a different concept).

Checked and kept: the spring-model list (Housner sloshing, Krawinkler panel zone, p-y/t-z/q-z springs, gap elements), the xylophone node note (about 22% in from each end), and the eccentric-load sources (WT connected by flange, thermal bow, EBF links). Overlap with the bank was 12 answers or fewer per prompt, all generic members or loads.

## Review: round 6 prompts (2026-12-19)

Prompts reviewed 6, kept 6, cut 0, reworded 0. Answers cut 3. Aliases cut 7. Retiers 0. Notes fixed 1.

- `ana-wind-governed-structure`: cut Suspension bridge (main cables and towers are governed by gravity; wind and aeroelastic stability are critical checks, not the usual governing load; its alias "cable-stayed bridge" was also a different structure). Cut Ferris wheel (could not confirm wind usually governs). Cut aliases "storage tank", "tank" and "silo" from Empty storage tank (a full tank or silo is governed by its contents).
- `ana-crowd-vibration-structure`: cut aliases "temporary grandstand" and "temporary seating" from Temporary stage (a different structure, covered by Grandstand). Broughton note reworded: Wikipedia says the 1831 collapse followed soldiers marching in step but the inquiry blamed a badly forged stay-chain bolt, so "partly from resonance" was replaced with the marching fact.
- `ana-unmodeled-stiffness`: cut Window and door frames (negligible racking stiffness; not a real source of unmodeled stiffness).
- `ana-lateral-load`: cut alias "frost heave" from Frost thrust (heave is vertical uplift, a different action).

Checked and kept: the Forth Bridge human-cantilever note (Wikipedia: Watanabe supported between Fowler and Baker, who represent the cantilevers, 1887); the Millennium Bridge note (opened 10 June 2000, closed 12 June); ASCE 7 irregularity names (stiffness/soft story, out-of-plane offset, nonparallel systems = horizontal type 5); Westergaard hydrodynamic pressure; AREMA nosing force; Mola kit, Gaudí's Colònia Güell hanging model, Frei Otto soap films.
Overlap: `ana-wind-governed-structure` and `ana-lateral-load` share no answers (structures vs. loads). The wind prompt shares about 17 names with `des-something-engineer-designs` (under 50 %), but that prompt is "anything a structural engineer designs", so the question is different. `ana-lateral-load` shares at most 5 names with any bank prompt; it is narrower than `sta-force-load-draw-free-body` and `cod-asce7-load-combination-load` and asks for sideways loads only.
