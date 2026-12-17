# codes-standards: answer-gap fill report

Totals: +181 answers, +171 aliases (654 → 835 answers). No existing answer removed or retiered; no prompt fields changed.
Checks: `content:validate --topic codes-standards` 0 errors, 2 warnings (both pre-existing: cod-asce7-load-combination-load has 19 answers, cod-aisc360-chapter-topic has 22; these are closed sets, filled with aliases instead of padding). `content:sweep` 0 flagged. vitest content/match/sweep pass.

## Facts verified online
- osha.gov 1926 subpart list (no Subpart DD, BB reserved) → subpart-letter aliases.
- osha.gov 1926.1053 (ladders): (a)(7) no tying ladders together, (a)(12) no opaque coating on wood, (b)(4)–(b)(22) face the ladder, one hand, tag defective ladders, stable/level surfaces, keep top and bottom clear, no carrying loads, slip-resistant feet, no climbing cross-bracing, use only as designed, no moving occupied ladders, secure in traffic areas, no single-rail ladders.
- osha.gov 1926.501/1926.502 (fall protection): 1926.501(b)(1)–(15),(c) (unprotected sides, excavation edges, dangerous equipment, formwork and rebar, ramps and runways, wall openings, residential, precast erection, falling object protection); 1926.502(b)(5) 150 lb midrail load, (d)(3) D-rings 5,000 lb, (d)(10) vertical lifelines, (f)(1)(i) 6 ft warning line setback, (i)(2) covers hold twice the load, (j)(3) 3.5 in toeboard.
- osha.gov 1926.752–1926.760 (steel erection): 75% concrete strength notification (752(a)), pre-shift crane inspection, hook latches, working under loads (753), plumbing-up equipment (754(d)), two bolts per connection and 48 in perimeter columns (756), custody of fall protection (760(e)).
- asce.org SEI standards page: ASCE/SEI 7-22, 41-23, 43-19, 24-24, 48-19, 19, 29, 31, 52. WebSearch confirmed ASCE/SEI 49-21, ASCE 15-98, CI/ASCE 36-01.
- ASTM designations (astm.org is not an allowed host) are from domain knowledge of well-known designations; spot-check if desired.

## Left out on purpose
- UBC (Uniform Building Code): superseded by the IBC in 2000.
- "Snow importance factor": added, then removed because its core key "importance" fuzzy-matched the everyday word "important" in the sweep (the prompt text contains "factor"). Could come back via an allow-list entry or a matcher change.
- "Fall restraint" and "100 percent tie-off" on the Subpart M prompt: not terms in the regulation text.
- "Dominant opening" (wind) and the ASCE 7-22 tornado load symbol: could not verify.
- Slip-resistant rungs requirement wording in 1926.1053: not found verbatim, left out.

## Existing answers the coordinator may want to review
- AREMA alias "American Railway Engineering Association" is the pre-1997 name (fine as an alias, but historic).
- AASHTO alias "American Association of State Highway Officials" is the pre-1973 name.
- AASHTO LRFD "EL" note says it includes secondary post-tensioning forces; the 8th edition (2017) moved those into the separate PS load. I added "Secondary post-tensioning forces (PS)" as a T4 answer; the EL note could be reworded.
- Matcher behavior: before I added it, "ACI 117" partially matched ACI 318 (digits differ but partial matching let it through). Now it is its own answer; the general digit-mismatch partial path may deserve a look.

## Per-prompt changes
### cod-us-building-code-design-standard (40 → 56)
Added answers:
- T1 AISC Steel Construction Manual (Steel Construction Manual; steel manual; AISC manual; AISC steel manual; Green Steel Manual) — AISC's design manual: the Specification plus shape tables and design aids.
- T2 AASHTO Green Book (Green Book; geometric design policy; Policy on Geometric Design) — AASHTO's geometric design policy for highways and streets.
- T4 IMC (International Mechanical Code; mechanical code) — ICC mechanical code.
- T4 ACI 117 (concrete tolerances; Specification for Tolerances for Concrete Construction) — Specification for tolerances for concrete construction and materials.
- T4 TMS 602 (ACI 530.1; Specification for Masonry Structures; masonry specification) — Specification for masonry structures, the companion to TMS 402.
- T4 AWS D1.2 (D1.2; aluminum welding code) — Structural welding code for aluminum.
- T4 Aluminum Design Manual (ADM; Specification for Aluminum Structures) — Aluminum Association manual with the Specification for Aluminum Structures.
- T4 ASHRAE 90.1 (ASHRAE energy standard; Standard 90.1) — Energy standard for buildings, an alternative compliance path to the IECC.
- T4 ICC A117.1 (ANSI A117.1; A117.1; Accessible and Usable Buildings and Facilities) — Accessibility standard referenced by the IBC.
- T4 Roadside Design Guide (AASHTO Roadside Design Guide; RDG) — AASHTO guide for clear zones, barriers and roadside safety hardware.
- T4 Ten States Standards (10 States Standards; Recommended Standards for Water Works; Recommended Standards for Wastewater Facilities) — Great Lakes-Upper Mississippi River Board design standards for water and wastewater works.
- T5 AWS D1.8 (D1.8; seismic welding supplement) — Structural welding code seismic supplement, used with AISC 341.
- T5 TIA-222 (ANSI/TIA-222; antenna tower standard) — Structural standard for antenna supporting structures and towers.
- T5 UPC (Uniform Plumbing Code) — IAPMO plumbing code adopted in several western states.
- T5 IFGC (International Fuel Gas Code; fuel gas code) — ICC fuel gas code.
- T5 IPMC (International Property Maintenance Code; property maintenance code) — ICC code for maintaining existing buildings and premises.
Aliases added:
- AISC 360: AISC; steel spec
- OSHA 1926: OSHA; OSHA standards
- NDS: wood code
- TMS 402: TMS 402/ACI 530
- IECC: energy code

### cod-standards-organization (37 → 45)
Added answers:
- T2 EPA (Environmental Protection Agency; US EPA) — Federal environmental regulations and standards, like drinking water MCLs and NPDES limits.
- T3 FEMA (Federal Emergency Management Agency) — NFIP floodplain management rules and the FEMA P-series seismic and flood guidance.
- T4 ICC-ES (ICC Evaluation Service) — Writes acceptance criteria and evaluation reports for products the codes don't cover.
- T4 IEEE (Institute of Electrical and Electronics Engineers) — Secretariat for the National Electrical Safety Code (NESC) for utility lines and poles.
- T4 Aluminum Association — Publishes the Aluminum Design Manual and its Specification for Aluminum Structures.
- T5 BSSC (Building Seismic Safety Council) — Develops the NEHRP Recommended Seismic Provisions that feed ASCE 7.
- T5 TIA (Telecommunications Industry Association) — Writes TIA-222 for antenna towers and supporting structures.
- T5 SPRI (Single Ply Roofing Industry) — ANSI/SPRI roof edge and wind standards like ES-1, referenced by the IBC.
Aliases added:
- AASHTO: State Highway and Transportation Officials
- AREMA: Railway Engineering and Maintenance-of-Way
- ASSP: ANSI/ASSP

### cod-design-method-philosophy (25 → 33)
Added answers:
- T3 Second-order analysis (P-delta analysis; P-delta; second order elastic analysis) — Analysis on the deformed shape, capturing P-Δ and P-δ effects; required for stability design.
- T4 Moment redistribution (redistribution of moments; redistribution) — ACI allows limited redistribution of elastic moments in ductile continuous members.
- T4 Load factor design (LFD) — AASHTO Standard Specifications method, LRFD's predecessor; still used in load rating.
- T4 Linear response history analysis (LRHA; linear time history) — ASCE 7 seismic procedure using ground motion records with an elastic model.
- T4 Alternate path method (alternate load path; alternative path method) — Progressive collapse design that bridges over a removed column (UFC 4-023-03, ASCE 76).
- T5 First-order analysis method (first order analysis; first-order method) — AISC Appendix 7 stability method using first-order analysis with added notional loads.
- T5 Simplified alternative procedure (simplified seismic design; simplified alternative) — ASCE 7 simplified seismic criteria for simple bearing wall or building frame systems.
- T5 Tie force method (tie forces) — Progressive collapse method that ties the structure together with specified forces.
Aliases added:
- ASD: safety factor design
- Working stress design: service load design
- Performance-based design: PBSD; performance-based seismic design
- Capacity design: strong column weak beam

### cod-asce7-load-combination-load (19 → 19)
Aliases added:
- Dead load: self weight; dead weight
- Live load: occupancy load
- Rain load: ponding load
- Lateral earth pressure: soil; groundwater pressure; bulk materials
- Fluid pressure: fluid
- Self-straining load: temperature; thermal
- Horizontal seismic load effect: QE
- Seismic load with overstrength: Em

### cod-federal-agency-regulations (25 → 33)
Added answers:
- T3 NOAA (National Oceanic and Atmospheric Administration; NOAA Fisheries; NMFS) — Atlas 14 design rainfall, and NOAA Fisheries consultations for listed species.
- T3 Bureau of Land Management (BLM) — Writes the Manual of Surveying Instructions for public land surveys.
- T4 FMCSA (Federal Motor Carrier Safety Administration) — Commercial truck and driver rules that contractors' haul fleets follow.
- T4 Department of the Interior (DOI; Interior Department) — Secretary of the Interior's Standards for work on historic properties.
- T4 NIOSH (Institute for Occupational Safety and Health) — Certifies respirators and sets recommended exposure limits.
- T4 National Geodetic Survey (NGS) — Defines the national datums (NAD 83, NAVD 88) and geodetic survey standards.
- T5 ACHP (Advisory Council on Historic Preservation) — Section 106 review rules for projects affecting historic properties.
- T5 BSEE (Bureau of Safety and Environmental Enforcement) — Offshore platform and pipeline rules on the outer continental shelf.
Aliases added:
- EPA: US EPA
- Natural Resources Conservation Service: NRCS

### cod-osha-1926-subpart (28 → 28)
Aliases added:
- Fall Protection: M
- Excavations: P
- Scaffolds: L
- Cranes and Derricks: CC
- Personal Protective Equipment: E
- Stairways and Ladders: X
- Steel Erection: R
- Concrete and Masonry Construction: Q; concrete
- Electrical: K
- Demolition: T
- Fire Protection and Prevention: F
- Welding and Cutting: J
- Tools - Hand and Power: I; tools
- Confined Spaces: AA
- Toxic and Hazardous Substances: Z; silica; asbestos
- Signs, Signals, and Barricades: G; signs; barricades; flaggers
- Underground Construction: S; tunnels; tunneling
- Blasting and Use of Explosives: U
- Materials Handling and Storage: H
- Motor Vehicles and Mechanized Equipment: O
- Rollover Protective Structures: W
- Occupational Health and Environmental Controls: D; lead; noise
- Helicopters, Hoists, Elevators, and Conveyors: N; helicopters; elevators; conveyors
- Electric Power Transmission and Distribution: V
- Diving: Y
- General Safety and Health Provisions: C
- General Interpretations: B
- Subpart A (General): A

### cod-osha-concrete-masonry-rule (37 → 39)
Added answers:
- T4 No one under jacked slab (under the slab during jacking) — Only workers essential to the jacking may be under a lift slab while it is jacked.
- T5 Fail-safe pump hose connectors (positive fail-safe joint connectors; fail-safe connectors) — Compressed air hoses on concrete pumps need positive fail-safe joint connectors.
Aliases added:
- Rebar impalement protection: capping rebar; rebar guarding
- Limited access zone: LAZ; wall height plus 4 feet
- No one behind the jack: post-tensioning barriers
- Head and face protection: shotcrete; pneumatic hose
- Wire mesh recoil: welded wire mesh
- Vertical rebar support: guying rebar; rebar guying

### cod-aci318-chapter-topic (32 → 32)
Aliases added:
- Reinforcement details: development length; splices; lap splices
- Sectional strength: flexure; shear; torsion; flexural strength; shear strength; axial strength
- Cast-in-place joints: joints
- Connections between members: connections
- Steel reinforcement properties: concrete cover
- Equivalence of units: SI units; metric units

### cod-osha-stairway-ladder-rule (35 → 49)
Added answers:
- T2 Face the ladder (face ladder when climbing; facing the ladder) — Users face the ladder when going up or down.
- T2 One hand on the ladder (three points of contact; 3 points of contact; one hand grasp) — At least one hand grasps the ladder while climbing; OSHA guidance teaches 3-point contact.
- T2 Tag defective ladders (defective ladders; do not use tag; tag out defective ladders; withdraw from service) — Defective ladders are marked or tagged "Do Not Use" and taken out of service.
- T2 Stable and level surfaces (level surface; level ground; stable surface) — Use ladders only on stable, level surfaces unless secured.
- T3 Keep top and bottom clear (clear area around ladder; area around ladder clear) — The area around the top and bottom of a ladder is kept clear.
- T3 No carrying loads (don't carry loads; carrying objects on ladder) — No carrying anything that could make the climber lose balance.
- T3 Slip-resistant feet (slippery surfaces; ladder feet) — On slippery surfaces, ladders are secured or have slip-resistant feet.
- T3 No climbing cross-bracing (cross bracing; rear cross bracing) — Stepladder rear cross-bracing isn't for climbing unless built with steps.
- T3 Use only as designed (designed purpose; use for intended purpose) — Ladders are used only for the purpose they were designed for.
- T3 No moving occupied ladders (moving occupied ladder; don't move while occupied) — Ladders aren't moved, shifted or extended while someone is on them.
- T4 Secure ladders in traffic areas (doorways; passageways; barricade the ladder) — Ladders in passageways, doorways or driveways are secured or barricaded.
- T4 No tying ladders together (ladders tied together; fastening ladders together) — Ladders aren't tied together for length unless designed for it.
- T4 No single-rail ladders (single rail ladder) — Single-rail ladders may not be used.
- T5 No opaque coating on wood (painting wood ladders; opaque coating; painted wood ladder) — Wood ladders can't be painted over, which could hide defects.
Aliases added:
- 3-foot ladder extension: three foot extension; 3 foot extension
- 4-to-1 ladder angle: four to one; 4:1 ratio
- No standing on top step: don't stand on top step
- Nonconductive side rails: no metal ladders near power lines
- 150-foot rest platforms: 150 feet

### cod-osha-fall-protection (36 → 52)
Added answers:
- T2 Unprotected sides and edges (unprotected edge; unprotected sides) — The basic duty: edges 6 ft or more above a lower level need guardrails, nets or PFAS.
- T2 Falling object protection (falling objects; protection from falling objects) — Hard hats plus toeboards, screens, canopies or barricaded areas.
- T3 Vertical lifeline — Each worker on a vertical lifeline gets their own line.
- T3 Wall openings — Openings with a 6 ft drop and a sill under 39 in. need protection.
- T3 Residential construction (residential) — Has its own fall protection duty, with a plan allowed where conventional protection is infeasible.
- T3 D-rings (dee-rings; dorsal D-ring) — Connectors like D-rings and snaphooks need 5,000 lb minimum tensile strength.
- T4 Deceleration device (rope grab; shock absorber) — Rope grabs, rip-stitch and tearing lanyards and similar energy absorbers.
- T4 Ramps and runways (runways; walkways) — Ramps, runways and walkways 6 ft or more up need guardrails.
- T4 Excavation edges (excavations; wells pits and shafts) — Hidden excavation edges 6 ft or more deep need guardrails, fences or barricades.
- T4 Dangerous equipment (falling into dangerous equipment) — Protection is required over dangerous equipment at any height.
- T4 Formwork and reinforcing steel (formwork and rebar; working on formwork) — Workers on the face of formwork or rebar get PFAS, nets or positioning devices.
- T4 Precast concrete erection (precast erection) — Precast erection at 6 ft or more, with a plan allowed where conventional protection is infeasible.
- T4 6-foot warning line setback (warning line 6 feet from edge; 6 feet from roof edge) — Warning lines are at least 6 ft from the roof edge.
- T4 Covers hold twice the load (twice the weight; 2 times the load) — Hole covers support at least twice the weight of workers, equipment and materials.
- T4 150-pound midrail load (150 pounds; 150 lb) — Midrails and screens withstand 150 lb outward or downward.
- T5 3.5-inch toeboard (3 1/2 inch toeboard; 3.5 inches; toeboard height) — Toeboards are at least 3.5 in. tall and take 50 lb.
Aliases added:
- Safety net system: nets
- 6-foot trigger height: six foot rule
- Hole covers: holes; skylights; marked hole or cover
- 42-inch top rail: 39 to 45 inches

### cod-osha-steel-erection-term (39 → 50)
Added answers:
- T2 Two bolts per connection (2 bolts; at least two bolts; two bolts wrench tight) — Solid web members stay on the hook until at least two bolts per connection are wrench-tight.
- T2 Hoisting and rigging (rigging) — Subpart R section on cranes, rigging, suspended loads and multiple lift rigging.
- T3 75 percent concrete strength (written notification; notification of concrete strength; approval to begin steel erection; 75 percent) — Erection starts only after written notice that footings and piers reached 75% of design strength.
- T3 Pre-shift crane inspection (pre-shift inspection) — A competent person visually inspects cranes before each shift.
- T3 Working under loads (suspended loads; routes for suspended loads) — Suspended-load routes are pre-planned to keep workers out from under them.
- T3 Fall hazard training (training; steel erection training) — Training by a qualified person, with special training for connectors and CDZ work.
- T3 Falling object protection (falling objects) — Loose items aloft are secured, and other trades are kept out from under erection work.
- T4 48-inch perimeter columns (48 inches; perimeter columns) — Perimeter columns extend 48 in. above the floor so perimeter cables can go up.
- T4 Hook safety latches (safety latch; hook latch) — Safety latches can be deactivated only in limited cases like purlin placement.
- T4 Plumbing-up equipment (plumbing up; plumb up; plumbing-up guys) — Installed as erection proceeds when a competent person deems it necessary.
- T5 Custody of fall protection (leaving fall protection in place) — The erector's fall protection may stay for other trades if the controlling contractor accepts it.
Aliases added:
- Four anchor rods: column anchorage
- Multiple lift rigging: MLR

### cod-asce7-wind-term (38 → 55)
Added answers:
- T1 Design wind pressure (wind pressure; design pressure; p) — The pressure p applied to the MWFRS or to components and cladding.
- T4 Roof field zone (field zone; interior zone; zone 1) — Interior roof zone with the lowest C&C suction.
- T4 Wall end zone (zone 5; end zone) — C&C zone at wall corners, with higher suction than the wall field (zone 4).
- T4 Natural frequency (n1; fundamental natural frequency) — Sets whether a building is rigid or flexible.
- T4 Terrain exposure constants (alpha; zg; gradient height) — Power-law exponent and gradient height for each exposure category.
- T4 Wind importance factor (Iw; importance factor) — Used through ASCE 7-05; ASCE 7-10 folded it into risk-category maps.
- T4 Roof overhangs (overhang) — Overhangs see pressure on both top and bottom surfaces.
- T4 Freestanding walls and signs (solid signs; open signs; freestanding walls; solid freestanding walls) — Other structures with their own force coefficients.
- T4 Rooftop solar panels (solar panels; solar arrays) — Pressure coefficients for rooftop solar arrays, added in ASCE 7-16.
- T5 Ridge or hill (2D ridge; 3D axisymmetric hill; hill; ridge) — Topographic features, with escarpments, that speed up wind through Kzt.
- T2 Risk category (occupancy category) — Picks which wind speed map applies.
- T2 Roof uplift (uplift; wind uplift) — Net upward suction on roofs.
- T3 Side wall — Walls parallel to the wind, under suction.
- T3 Rigid building (rigid structure) — Fundamental frequency of 1 Hz or more; G = 0.85 may be used.
- T3 Force coefficient (Cf; net force coefficient) — Used for other structures like signs, chimneys, tanks and lattice towers.
- T3 Roof edge zone (edge zone; zone 2) — C&C zone along roof edges with higher suction than the field.
- T3 Simplified method (simplified procedure) — Tabulated pressures for simple, regular low-rise enclosed buildings.
Aliases added:
- Basic wind speed: 3-second gust; ultimate wind speed; Vult
- Torsional load cases: torsion

### cod-asce7-snow-term (34 → 38)
Added answers:
- T3 Risk category (occupancy category) — Sets the snow importance factor, or the map in ASCE 7-22.
- T3 Rain-on-snow surcharge (rain on snow) — 5 psf added on low-slope roofs where pg is 20 psf or less.
- T3 Warm roof (warm roof slope factor) — Heated roof with Ct of 1.0 or less; has its own slope factor curve.
- T4 Partially exposed roof (partially exposed) — Middle exposure category for Ce.
Aliases added:
- Snow drift: drift surcharge

### cod-aisc360-chapter-topic (22 → 22)
Aliases added:
- Flexure: beams; bending; flexural design
- Connections: bolts; welds; bolts and welds; block shear
- Combined forces and torsion: torsion
- Stability: direct analysis method; direct analysis
- Serviceability: deflection; vibration
- Design requirements: local buckling; width-to-thickness ratios; section classification; design basis; LRFD and ASD
- HSS and box-section connections: HSS
- General provisions: materials

### cod-fema-flood-zone-term (38 → 55)
Added answers:
- T2 Lowest floor (lowest floor elevation; LFE) — NFIP-defined floor that must be at or above the BFE.
- T3 Encroachment (floodway encroachment) — Fill or construction in the floodway; barred unless it causes no rise.
- T3 Floodplain administrator (floodplain manager) — Local official who enforces the community's floodplain ordinance.
- T3 Floodplain development permit (development permit) — Permit required for development in the SFHA.
- T3 Pre-FIRM (pre-FIRM building) — Built before the community's first FIRM; grandfathered until substantially improved.
- T4 Post-FIRM (post-FIRM building) — Built after the first FIRM; must meet NFIP elevation rules.
- T4 LOMR-F (LOMR based on fill) — Removes a property raised on fill from the SFHA.
- T4 CLOMA (Conditional Letter of Map Amendment) — FEMA comment on whether a proposed structure would be removed from the SFHA.
- T4 LOMC (Letter of Map Change) — Umbrella term for LOMAs, LOMRs and LOMR-Fs.
- T4 Lowest horizontal structural member (LHSM; bottom of lowest horizontal member) — In V zones, its bottom must be at or above the BFE.
- T4 FIRMette — A printable one-page section of a FIRM.
- T4 Map Service Center (MSC; FEMA Flood Map Service Center) — FEMA's online source for flood maps and studies.
- T4 NFHL (National Flood Hazard Layer) — FEMA's GIS data set of effective flood hazard mapping.
- T4 Accredited levee (provisionally accredited levee; PAL) — Levee FEMA recognizes as providing 1% annual chance protection.
- T4 Increased Cost of Compliance (ICC coverage; ICC) — NFIP coverage that helps pay to bring a damaged building into compliance.
- T4 Repetitive loss property (repetitive loss; severe repetitive loss) — Insured property with repeated flood claims.
- T5 Risk Rating 2.0 (risk rating) — NFIP's property-specific premium method since 2021.
Aliases added:
- FIRM: DFIRM; digital FIRM
- Zone A: A
- Zone X: X
- NFIP: flood insurance
- Zone V: V
- Zone D: D
- Zone B: B
- Zone C: C

### cod-asce7-live-load-term (29 → 39)
Added answers:
- T1 Office live load (offices; office load; 50 psf) — 50 psf for offices, with 80 psf in corridors above the first floor.
- T1 Residential live load (residential; 40 psf; dwelling live load) — 40 psf for occupied dwelling areas.
- T2 Corridor live load (corridors; lobbies) — Corridors and lobbies often carry 100 psf.
- T2 Stair live load (stairs; stairs and exits) — 100 psf plus a 300 lb concentrated load on treads.
- T3 Storage live load (storage; light storage; heavy storage) — 125 psf light and 250 psf heavy storage warehouses.
- T3 Assembly seating loads (fixed seats; movable seats; assembly areas) — 60 psf with fixed seats, 100 psf with movable seats.
- T3 Occupiable roofs (roof garden) — Roofs used as gardens or assembly take the occupancy's live load.
- T4 Minimum reduced live load (0.5L; 0.4L; reduction limits) — Reduced L can't be below 0.50L for one floor or 0.40L for two or more.
- T4 Truck and bus garages (truck garages; bus garages) — Live loads per AASHTO truck and lane loads.
- T5 One-way slab reduction limit (one-way slabs) — Tributary area for one-way slabs is capped at 1.5 times the span squared.
Aliases added:
- Roof live load: 20 psf
- Partition load: 15 psf partition load
- Influence area: 400 square feet
- Impact load: moving loads
- Occupancy live load table: Table 4.3-1
- Handrail and guardrail loads: 200 lb; 50 plf

### cod-astm-steel-bolt-rebar-spec (39 → 53)
Added answers:
- T4 ASTM A653 (A653) — Galvanized steel sheet, used for steel deck and cold-formed framing.
- T4 ASTM A354 (A354) — Quenched and tempered alloy bolts and studs; Grade BD is used for high-strength anchor rods.
- T4 ASTM A970 (A970) — Headed steel bars for concrete reinforcement.
- T4 ASTM A185 (A185) — Former welded plain wire reinforcement spec, now folded into A1064.
- T4 ASTM A1043 (A1043) — Structural steel with low yield-to-tensile ratio for building framing.
- T5 ASTM A82 (A82) — Former plain wire reinforcement spec, now folded into A1064.
- T5 ASTM A497 (A497) — Former welded deformed wire reinforcement spec, now folded into A1064.
- T5 ASTM A421 (A421) — Stress-relieved wire for prestressed concrete.
- T5 ASTM A934 (A934) — Epoxy-coated prefabricated (coated after fabrication) rebar.
- T5 ASTM A153 (A153) — Hot-dip zinc coating on iron and steel hardware like bolts and nuts.
- T5 ASTM F2329 (F2329) — Hot-dip galvanizing for bolts, nuts, washers and threaded fasteners.
- T5 ASTM A194 (A194) — Heavy hex nuts; Grade 2H is an alternative nut for high-strength bolts.
- T5 ASTM F593 (F593) — Stainless steel bolts, hex cap screws and studs.
- T5 ASTM A1011 (A1011) — Hot-rolled sheet and strip, used for cold-formed structural members.
Aliases added:
- ASTM A992: A-992
- ASTM A36: A-36
- ASTM A572: A572 Gr 50
- ASTM A615: A-615; A615 Grade 60; A615 Gr 60
- ASTM A325: A-325
- ASTM A500: A500 Grade B; A500 Gr B; A500 Gr C
- ASTM A490: A-490

### cod-astm-concrete-aggregate-test (40 → 67)
Added answers:
- T3 ASTM C29 (C29) — Bulk density (unit weight) and voids in aggregate.
- T3 ASTM C117 (C117) — Material finer than the No. 200 sieve, by washing.
- T3 ASTM C109 (C109) — Compressive strength of cement mortar 2-in. cubes.
- T4 ASTM C566 (C566) — Total moisture content of aggregate by drying.
- T4 ASTM C40 (C40) — Organic impurities in fine aggregate.
- T4 ASTM C142 (C142) — Clay lumps and friable particles in aggregate.
- T4 ASTM C535 (C535) — LA abrasion of large-size coarse aggregate.
- T4 ASTM C702 (C702) — Reducing aggregate samples to testing size (splitting, quartering).
- T4 ASTM D75 (D75) — Sampling aggregates.
- T4 ASTM C330 (C330) — Lightweight aggregates for structural concrete.
- T4 ASTM C309 (C309) — Liquid membrane-forming curing compounds.
- T4 ASTM C293 (C293) — Flexural strength by center-point loading.
- T4 ASTM C457 (C457) — Microscopical air-void system of hardened concrete.
- T4 ASTM C1602 (C1602) — Mixing water for concrete, including recycled water.
- T4 ASTM C1621 (C1621) — J-ring passing ability of self-consolidating concrete.
- T4 ASTM C191 (C191) — Time of setting of cement by Vicat needle.
- T4 ASTM C204 (C204) — Blaine fineness of cement.
- T5 ASTM C187 (C187) — Normal consistency of cement paste.
- T5 ASTM C1609 (C1609) — Flexural performance of fiber-reinforced concrete.
- T5 ASTM C1218 (C1218) — Water-soluble chloride in mortar and concrete.
- T5 ASTM C1152 (C1152) — Acid-soluble chloride in mortar and concrete.
- T5 ASTM C900 (C900) — Pullout strength of hardened concrete.
- T5 ASTM C803 (C803) — Penetration resistance (Windsor probe).
- T5 ASTM C1583 (C1583) — Pull-off tensile and bond strength of concrete surfaces.
- T5 ASTM C295 (C295) — Petrographic examination of aggregates.
- T5 ASTM C856 (C856) — Petrographic examination of hardened concrete.
- T5 ASTM C470 (C470) — Molds for concrete test cylinders.

### cod-aashto-lrfd-bridge-load (34 → 35)
Added answers:
- T4 Secondary post-tensioning forces (PS; secondary prestress forces) — Permanent load PS: secondary PT forces at strength, total prestress at service.
Aliases added:
- Dead load of components: deck weight; DC load
- Wearing surface dead load: FWS; utilities
- Wind on live load: wind on vehicles
- Pedestrian live load: sidewalk load
- Water load and stream pressure: water load; buoyancy; hydrostatic pressure

### cod-asce-standard-number (27 → 35)
Added answers:
- T3 ASCE 49 (wind tunnel testing; ASCE/SEI 49) — Wind Tunnel Testing for Buildings and Other Structures.
- T4 ASCE 43 (seismic design of nuclear facilities; ASCE/SEI 43) — Seismic design criteria for structures, systems and components in nuclear facilities.
- T4 ASCE 29 (structural fire protection; ASCE/SEI/SFPE 29) — Standard Calculation Methods for Structural Fire Protection.
- T4 ASCE 19 (steel cables for buildings; ASCE/SEI 19) — Structural Applications of Steel Cables for Buildings.
- T4 ASCE 31 (seismic evaluation of existing buildings; ASCE/SEI 31) — Seismic Evaluation of Existing Buildings; merged into ASCE 41-13.
- T5 ASCE 52 (fiberglass reinforced plastic stacks; FRP stacks) — Design of Fiberglass Reinforced Plastic Stacks.
- T5 ASCE 15 (buried precast concrete pipe; SIDD) — Direct design of buried precast concrete pipe using standard installations.
- T5 ASCE 36 (microtunneling) — Standard Construction Guidelines for Microtunneling.
Aliases added:
- ASCE 38: SUE
