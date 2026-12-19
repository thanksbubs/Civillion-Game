# Review log: codes-standards

Skeptical-PE review of all 20 prompts (every answer, alias and note), December 2026.
Answers: 662 before, 654 after (9 cut, 1 added); 0 retiers, 14 fixes. No prompt text, id, difficulty or addedOn changed. The ACI 318 chapter prompt was checked line by line against the ACI 318-25 table of contents and needed no change.

- **CUT** `cod-design-method-philosophy` / "Alternate design method": removed from ACI 318 in 2002; no longer used in a current US code, and the prompt is present tense.
- **CUT** `cod-design-method-philosophy` / "Empirical design": TMS 402 dropped empirical masonry design in its 2022 edition; no longer a method in the current structural codes.
- **CUT** `cod-design-method-philosophy` / "Displacement-based design": a research and international method (Priestley et al.), not a method in US structural codes.
- **CUT** `cod-design-method-philosophy` / "Hillerborg strip method": not named in US codes; ACI only allows any method that satisfies equilibrium and compatibility.
- **FIX** `cod-design-method-philosophy` / "Yield line method": note now says where US codes actually use it (AISC 358 end plates, AISC 360 Chapter K).
- **FIX** `cod-osha-1926-subpart` / "General Safety and Health Provisions": note corrected: first aid (1926.50) is in Subpart D, not Subpart C.
- **FIX** `cod-osha-1926-subpart` / "Occupational Health and Environmental Controls": note now lists first aid and lead (1926.50, 1926.62), which sit in Subpart D.
- **FIX** `cod-osha-1926-subpart` / "Toxic and Hazardous Substances": note corrected: the construction lead rule (1926.62) is in Subpart D, not Subpart Z.
- **FIX** `cod-osha-concrete-masonry-rule` / "Half-inch lift tolerance": note reworded to match 1926.705(g): the 1/2 in. applies at each support point, not to the slab as a whole.
- **FIX** `cod-osha-stairway-ladder-rule` / "Double-cleated ladder": note tightened to match 1926.1051(a)(2) ("only means of access" for 25 or more employees).
- **FIX** `cod-osha-steel-erection-term` / "Derrick floor": note corrected to the 1926.751 definition (a floor that receives hoisted steel, not one where a derrick is erected).
- **FIX** `cod-osha-steel-erection-term` / "Permanent floor": note corrected to the 1926.751 definition (no "concrete placed" requirement).
- **FIX** `cod-osha-steel-erection-term` / "Headache ball": note corrected to the 1926.751 definition (a weighted hook).
- **FIX** `cod-osha-steel-erection-term` / "Erection bridging": note corrected to the 1926.751 definition.
- **FIX** `cod-osha-steel-erection-term` / "Bolted diagonal bridging": note reworded to the 1926.751 definition.
- **FIX** `cod-osha-steel-erection-term` / "Decking hole": note now gives the 1926.751 size range.
- **FIX** `cod-asce7-snow-term` / "Unheated structure": note made edition-neutral (dropped the specific Ct value).
- **CUT** `cod-astm-steel-bolt-rebar-spec` / "ASTM A370": a test-method standard, not a specification for steel, bolts or rebar.
- **CUT** `cod-asce-standard-number` / "ASCE 84": still a draft (ASCE/SEI 84-20YY under public comment on asce.org), not a published standard.
- **CUT** `cod-asce-standard-number` / "ASCE 81": could only confirm committee meetings on asce.org; no published edition found.
- **CUT** `cod-asce-standard-number` / "ASCE 82": could only confirm committee meetings on asce.org; no published edition found.
- **CUT** `cod-asce-standard-number` / "ASCE 91": listed as ASCE/UESI 91-YY (draft out for public comment) on asce.org; not yet published.
- **FIX** `cod-asce-standard-number` / "ASCE 76": added (tier 4); ASCE/SEI 76-23 is a published standard listed on asce.org.

## Sources checked
Verified on official sites:
- concrete.org: ACI CODE-318-25 preview with the full table of contents (all 27 chapter numbers and titles, including Chapter 15 "Cast-in-Place Joints", and Appendices A NLRHA, B performance-based wind design, C sustainability and resilience, D steel reinforcement information, E unit equivalence); ACI CODE-323-24 low-carbon concrete code (preview and news listing); ACI 318-25 release news.
- osha.gov: 29 CFR 1926 subpart list (A–CC titles); 1926.502 (guardrail, net, PFAS, anchorage numbers); 1926.703 (drawings on site, shoring, tiered shores, slip-form "mechanical dogs", rebar support, mesh recoil, form removal); 1926.705 (lift-slab PE, 2.5× jacks, ½ in. per support point, tack-welded wedges); 1926.751 definitions; 1926.760 (15 ft, connectors, CDZ 90 ft and 3,000 sq ft, perimeter cables); 1926.1051 (19 in., double-cleated ladders, access points, temporary spiral stairs); 1926.1052 (stair numbers); 1926.1053 (ladder numbers).
- asce.org: codes-and-standards page (7-22, 41-23, 24-24, 73-23, 74-23, 76-23, 77-22, 78-24, 79-26, 8-22, 39-23, 44-20, 32-01; 84 under public comment; 91 draft; 81 and 82 committee meetings only); Civil Engineering article confirming the tornado chapter is new in ASCE 7-22.

Checked only against secondary sources or professional knowledge:
- ASCE 72-21 (ASCE Library index page and GlobalSpec listing in search results).
- ASCE 7-16 introducing the "partially open" enclosure class; tornado loads applying to Risk Category III and IV (ICC briefing and vendor documents in search results).
- TMS 402-22 deleting empirical design (search results quoting STRUCTURE magazine and a TMS cross-reference list).
- AISC 360-22 chapter and appendix titles (aisc.org returned 403), ASTM designations, AASHTO LRFD load symbols, FEMA zone definitions, NDS and ASCE 7 live/snow/wind terms: from knowledge of the documents.

## Curation (after review)
- `cod-aisc360-chapter-topic`: chapter/appendix structure (Chapters A–N, Appendices 1–8; K = HSS and box-section connections, N = QC/QA) cross-checked via search results citing the 360-22 spec (aisc.org/publications/steel-standards/aisc-360; SEAU 16th-edition overview; informedinfrastructure.com 2022 Specification update). No changes needed.

## Answer-gap pass, December 2026 (review)
181 added answers and 171 added aliases reviewed: 0 answers cut, 0 retiers, 1 alias cut, 2 notes fixed. Spot-checked OSHA 1926.705(k) on osha.gov (the "No one under jacked slab" rule is (k)(2)) and ASCE/SEI 52-10 (FRP stacks) via the ANSI store listing; other ASTM, OSHA Subpart M/R/X and ASCE 7 additions checked against the standards' known text.

- `cod-us-building-code-design-standard` / "AISC Steel Construction Manual": cut alias "Green Steel Manual"; not an established name for the AISC Manual, and it invites confusion with the AASHTO Green Book.
- `cod-asce7-snow-term` / "Rain-on-snow surcharge": note made edition-neutral (dropped the 20 psf ground-snow threshold, which is ASCE 7-16 wording and shifts with the strength-level maps in 7-22).
- `cod-asce7-live-load-term` / "Truck and bus garages": note softened; could not confirm that ASCE 7 sends these garages to AASHTO truck and lane loads in every edition.

### Answer-gap pass: owner follow-ups
- cod-aashto-lrfd-bridge-load, "Locked-in force effects": note no longer says EL includes secondary post-tensioning forces; current editions carry those as a separate load, PS (now its own answer).

## Obvious-answer pass review (2026-12-18)

Skeptical-PE review of the 30 answers and 118 aliases added in the obvious-answer pass (no retiers in this topic).

- **ALIAS CUT** `cod-aisc360-chapter-topic` / "Design requirements": removed "slenderness". Column slenderness (KL/r) is a Chapter E idea, so the bare word could score Chapter B for a player who meant compression members. "slender elements" (B4 classification) stays.
- **RULING (kept, no change)** `cod-astm-concrete-aggregate-test`: "slump test", "cylinder test" and "compressive strength" are **not** accepted as aliases of C143 or C39. The prompt says "by number", and test names belong to the test-name prompts in other topics. Checked with content:try: all three return none, while C143, C39 and "c 1567" score.
- **RULING (kept)** `cod-asce7-snow-term` / "Importance factor (Is)" at T2: the claim is correct. ASCE 7-22 dropped Is from Chapter 7 because the ground snow loads are now risk-targeted and mapped separately for each risk category (STRUCTURE magazine, "Snow and Rain Loads in ASCE 7-22"; Tekla ASCE 7-22 update notes). Is still appears in ASCE 7-16 and earlier (pf = 0.7 Ce Ct Is pg), so it is a valid ASCE 7 term. T2 is fair.

Checked and kept: the new building codes and standards (State DOT standard specifications, FBC, CBC/Title 24, UBC (ICBO, replaced by the IBC in 2000), PCI MNL-120, SJI 100, ANSI/SDI SD, UFC, AWWA C900, NFPA 5000, AISI S240, ASHRAE 62.1); the new organizations (FM Global, NIBS, NEMA; ASSE→ASSP rename 2017); the new agencies (USGS with Bulletin 17C, NPS, USFS; SCS→NRCS 1994; BOR, FWS, NAVFAC); Empirical design (AASHTO LRFD 9.7.2 decks; older TMS 402 Appendix A); self-straining T aliases (creep, shrinkage, differential settlement match the ASCE 7 definition); the OSHA aliases checked against 1926.1053 (3 ft extension, 1:4 angle ≈ 75°, competent-person inspection, rated capacity/maximum intended load), 1926.502 (5,000 lb, 1,800 lb, 200 lb, 150 lb), 1926.755/760/754 (4 anchor rods, 15 ft, 2 stories/30 ft, shear connectors) and 1926.701–702 (post-tensioning, bulk storage silos); the ASTM grade aliases (A572 Gr 65, A615 Gr 75/80, A307 A/B, F1554 36/55/105, A709 HPS 70W, A193 B7); the new ASTM C numbers (C1567, C1556, C171, C1077, C939, C1585, C151, all titled as noted); the AASHTO load symbols; and ASCE 10/19/24/43/59 subjects. Spot-checked "AASHTO", "welding code", "bridge welding code", "standard specification", "SJI standard specification" and "title 24" with content:try; each scores the answer you'd expect.

## New prompts review (2026-12-18)
Reviewer: skeptical-PE pass on content/drafts/codes-standards.json. astm.org and iccsafe.org were not reachable; numbers and titles were checked from reviewer knowledge, and appendix lettering was checked against secondary sources (a 2025 state edition listing). Lettering differs between editions, so letter aliases were removed.
- cod-ada-accessibility-term: 0 cuts / 0 retiers / 0 added. Dimensions checked against the 2010 ADA Standards (1:12, 1:48, 1:20, 30 in rise, 34–38 in handrails, 33–36 in grab bars, 16–18/17–19 in WC, 98 in van, 60 in sign, 5 s closer, 40 in mirror, 17 in urinal, 1/2 in openings): all OK.
- cod-ibc-chapter-topic: 2 cuts / 0 retiers / 0 added.
  - Cut "Supplementary Accessibility Requirements" (old App. E) and "Administrative Provisions" (old App. K): could not confirm either is still an appendix in the current edition (secondary listings show E "Reserved" and a different K).
  - Removed every "Appendix X" letter alias: the lettering changed in 2024 (O, P, Q added; E and K changed), so the letters are not reliable. The appendix topic names that are still current are kept.
  - Kept the chapter titles 1–35 (stable since 2015; Ch 34 note says it is now reserved). "Fire Protection Systems" note: titled "Fire Protection and Life Safety Systems" since 2021 (that title is an alias). Added the alias "flood" (it was VAGUE between the flood and tsunami entries).
- cod-astm-soil-rock-test: 0 cuts / 0 retiers / 4 added.
  - Added D422 (T3, withdrawn 2016) and D2922 (T4, withdrawn), because players still type them; also D2434 constant head (T3) and D2419 sand equivalent (T4).
  - Added bare-number aliases for the T0–T1 standards ("698", "1557", …). D4943 note updated: the wax method was the earlier edition.
- cod-aci-document-not-318: 0 cuts / 2 retiers / 0 added.
  - ACI 211 T1→T0 (mix design is what students know first).
  - ACI 117 T0→T1.
  - Alias "TMS 402" added on ACI 530.
  - Alias "anchors" added on 355.2 (it was partial-matching 355.4 at T5).
- cod-non-us-code-standard: 1 cut / 0 retiers / 1 added.
  - Cut CIRIA: a research body that publishes guidance, not a code, standard or standards body.
  - Added Standards New Zealand (T3, "NZS").
  - Alias "model code" added on the fib Model Code (it was VAGUE).

## New prompts review, round 2 (2026-12-18)
- cod-fire-life-safety-feature: 1 cut / 0 retiers / 5 added.
  - Cut Clean agent suppression (T5): the IBC/IFC regulate it where installed as an alternative system but do not require it.
  - Added Means of egress (T1; "exit", "exits", "fire exit", "emergency exit", "egress", "exit door"), the most obvious miss (all were VAGUE or NONE).
  - Added Fire hose cabinet (T3), Ramp (T3, egress/accessible ramp), Heat detector (T4), Smoke and heat vents (T4, IBC 910).
  - Aliases: "stairwell"/"exit stairs" on Exit stair enclosure ("stairwell" was partial-matching Stair pressurization at T4); "fire truck access" on Fire lane; "compartmentation" on Fire barrier.
  - Kept Fire escape (T2): older codes (NYC tenement laws) did require them; the note says so.
  - Known: bare "occupancy" partial-matches Occupant load sign (T3) through its "occupancy sign" aliases; left as is.
- cod-code-spec-wording: 0 cuts / 0 retiers / 5 added.
  - Added Typical (T2, "TYP"), Not in contract (T3, "NIC"), By others (T3), Scope (T3), Definitions (T3).
  - Aliases "except" on Exception, "QA/QC" on Quality control.
- cod-design-code-limit: 0 cuts / 0 retiers / 3 added.
  - Added Minimum live load (T2, ASCE 7 tabulated minimums), Seismic system height limit (T4, ASCE 7 Table 12.2-1 hn limits; "height limit"), Presumptive bearing capacity (T4, IBC Table 1806.2; "allowable bearing pressure").
  - Aliases: "shrinkage and temp", "S&T steel", "temp steel"; "L/20", "L/16", "h/20" on minimum thickness; "hook" (was VAGUE); "fy"; "torsion limit".
  - ACI/AISC notes rechecked (0.004 strain, 1–8 %, 4/3/6 bars, 6 in. footing, 8√f'c, 100 psi, 80 ksi, stud spacing 6d / 8t / 36 in., 50b bracing, skin steel h > 36 in.).
- cod-ibc-occupancy-group: 0 cuts / 0 retiers / 0 added.
  - Group definitions checked against the 2021 IBC Ch. 3 structure (A-1..A-5, B, E, F-1/F-2, H-1..H-5, I-1..I-4, M, R-1..R-4, S-1/S-2, U). The ICC site was not reachable from this session; the E/I-4 day-care split (more than five children older than 2½ = E; 2½ or younger, or adults = I-4) was confirmed from adopted-code text found by search (2021 Seattle Building Code 305.2, state amendments of 308.5).
  - Kept "day care" on I-4: 308.5 is titled "Institutional Group I-4, day care facilities". Note reworded to state the E split.
  - Aliases added on Business (304.1 list): "college", "university", "bank", "clinic"/"outpatient clinic", "laboratory"; "gym" on A-3; "I" on Institutional. Business note added.

## Review: round 3 additions (2026-12-18)
Prompts reviewed: 4 new drafts (all kept) + 9 existing prompts with added answers/aliases (4 answers, 203 aliases). Answers cut: 6. Aliases cut: 14. Retiers: 2.

Existing prompts (topic file):
- cod-us-building-code-design-standard: cut alias "building code" on IBC (it is the prompt's own wording, would score a vague restatement). Kept edition aliases ASCE 7-16/7-22, ACI 318-19/318-25 (ACI CODE-318-25 is published), IBC 2024.
- cod-standards-organization: kept State DOTs (T3; they publish standard specifications) and NAHB (T5; co-developer with ICC of ICC 700 National Green Building Standard).
- cod-astm-concrete-aggregate-test: spot-checked every added descriptive alias against its ASTM designation (C39 cylinders, C138 density/yield, C231 pressure/Type B, C173 volumetric, C1064 temperature, C1231 unbonded caps, C617 sulfur capping, C803 Windsor probe, C900 pullout, C1583 pull-off, C470 molds, C1621 J-ring, C702 quartering, etc.); all correct, none cut.
- cod-fire-life-safety-feature: Noncombustible construction (T3) with Type I/Type II construction aliases kept: IBC Types I and II are the noncombustible construction types.
- Others (snow density, AASHTO DC/vessel collision, CEN "EN", Standards Australia "AS", "As specified", f'c): accurate; kept.

cod-building-zoning-dimension-limit (kept, 71 answers): verified every numeric note against IBC/IRC/ADA (risers 4–7 in./7-3/4 in., treads 11/10 in., guards 42/36 in., handrail 34–38 in., EERO 5.7/5.0 sq ft, sill 44 in., 1:12 and 1:48 ramps, 30 in. ramp rise, 4-in. sphere, 3/8 in. riser variation, 12 ft flight rise, 0.2 in./occupant, 3-2-10 chimney, 30 in. parapet, 22x30 attic, 900 sq in. shower).
- Cut "Water heater pan clearance": a drain pan is a required item, not a dimension limit; name was invented.
- Cut "Flame spread index" and "Plumbing fixture count": a rating and a count, not a dimension or size.
- Note on Wall opening percentage: dropped "IBC Table 705.8" (table number changes between editions); now cites IBC Chapter 7.
- Aliases cut (different things): "wall height" on Fence height, "anchor bolt embedment" on Anchor bolt spacing, "footing thickness" on Footing width, "handrail return" on Handrail extension, "toe clearance" on Knee clearance.

cod-common-code-violation (kept, 72 answers):
- Cut "Missing knob-and-tube upgrade": codes do not generally require existing knob-and-tube to be replaced; not a write-up.
- Renamed "Missing bonding" to "Missing grounding or bonding" so its grounding aliases mean the same answer.
- Aliases cut: "fireblocking"/"missing fireblocking" on Missing draftstopping (fireblocking and draftstopping are separate IBC/IRC requirements); "poly" on Missing vapor barrier (too vague).
- Retier: Missing emergency lighting T5→T3 (a routine fire-marshal write-up, not a deep cut); Missing handrail returns T5→T4.

cod-kind-of-local-code-ordinance (kept, 57 answers):
- Cut "Animal control ordinance" and "Short-term rental ordinance": no building or infrastructure angle.
- Aliases cut: "code enforcement" on Property maintenance code (a department, not a code); "solar ready code" on Solar access ordinance (solar-ready construction is a different rule from solar access rights); "wetland buffer" on Riparian buffer ordinance (different resource).

cod-disaster-that-changed-code (kept, 54 answers): checked every note (NBIS after Silver Bridge, SAC/AISC 358 after Northridge, Florida milestone inspections after Surfside, NIST WTC IBC changes, Field Act, Alquist-Priolo, ACI 318 sustained-tension adhesive anchors after the Big Dig, OSHA 1926.705 after L'Ambiance, threshold inspection after Harbour Cay, etc.).
- Aliases cut: "Field Act" on Long Beach earthquake (the law, not the disaster); "Great Fire" on Great Fire of London (also means Chicago 1871 and Baltimore 1904, both on the list).
- Great Fire of London note reworded: the Rebuilding of London Act is cited as 1666/1667 depending on calendar; note now avoids the year and says what it required.

## Review: round 4 prompts (2026-12-18)
Prompts reviewed: 6 (kept 6, cut 0, reworded 1). Answers cut: 9. Retiers: 1. Renames: 1. Aliases cut: 10.

cod-nfpa-code-standard (kept, no changes):
- Numbers and subjects checked against NFPA titles (24 private fire mains, 291 hydrant flow testing/marking, 241 construction/demolition, 502 road tunnels, 820 wastewater facilities, 5000 building code, 70E, 855 ESS, etc.). All correct as titled; tiers fine.

cod-ibc-special-inspection-item (kept):
- Checked against IBC Ch. 17 (1704.2.5 fabricated items; 1705.2 steel incl. deck, OWSJ, CFS trusses >= 60 ft; Table 1705.3 concrete items incl. formwork, curing, in-situ strength, tendon grouting, precast erection; 1705.4 masonry; 1705.5 wood/high-load diaphragms/long-span trusses/mass timber; 1705.6-1705.9 soils, driven, cast-in-place and helical piles; 1705.11-1705.13 wind and seismic incl. storage racks, isolation, designated seismic systems; 1705.14-1705.19 SFRM, intumescent, EIFS, firestop/joints, smoke control). "Steel frame joint details" kept: still required via AISC 360 Ch. N (member locations, bracing, stiffeners).
- Renamed "Drilled shafts" to "Cast-in-place deep foundations" (the 1705.8 category): its auger-cast pile and CIDH aliases are not drilled shafts; "drilled shafts" kept as alias.
- Aliases cut: "deep foundations" on Driven piles (equally the cast-in-place category); "anchors" on Post-installed anchors (Cast-in anchors is also an answer).

cod-water-sewer-pipe-standard (kept):
- Cut AWWA M11, M23, M41, M22, M55, M31, M32: AWWA M-series are manuals of practice, not standards, and the prompt asks for a standard.
- Ten States Standards T0 -> T1: a design standard for whole water/wastewater works, not the first pipe/valve standard people name.
- C905 kept at T4 with its note: confirmed C900-16 now covers 4 through 60 in. and C905 was withdrawn into it. Other AWWA C/D, ASTM and AASHTO M numbers checked against their titles; all correct.

cod-aashto-test-method (kept):
- All 73 T numbers checked against subjects; correct.
- Aliases cut: "pressure meter" on T 152 (reads as the pressuremeter geotechnical test); "penetration test" on T 49 (equally the SPT, T 206).

cod-code-adoption-enforcement-term (kept):
- Cut "Errata" (code publishing, not adoption/enforcement/appeal) and "Board of rules and standards" (not a standard term; unconfirmable as a general name).
- Aliases cut as too generic: "jurisdiction" (AHJ), "edition"/"new edition" (Code cycle), "comments" (Correction notice), "CC" (Certificate of completion); "valuation" on Permit fee (the basis of the fee, a different thing).

cod-required-label-marking (kept, reworded):
- Reworded to "Name a label, stamp or marking that a code or standard requires on a building, product or piece of equipment": the list already held markings on buildings (occupant load and live load signs, NFPA 704 diamond, fire barrier stencil) and on PPE/equipment (Z87, hard hat, ladder, cylinders), which "on a building product" excluded.
- Spot check: cut "Steel frame joint details" from cod-ibc-special-inspection-item; current IBC Chapter 17 no longer lists it as its own item (it comes through AISC 360 Chapter N).

## Review: round 5 prompts (2026-12-18)
Prompts reviewed: 6 (kept 5, cut 1, reworded 0). Answers cut: 2 (plus the 33 on the cut prompt). Answers added: 2. Retiers: 0. Aliases cut: 15. Notes fixed: 5.

cod-pipe-acceptance-test (CUT): near-duplicate of flu-pipeline-acceptance-tests in the fluids-hydraulics draft (26 of 33 answers shared, same question).

cod-code-category-class (kept, 54 answers): checked each answer is a real category/class/rating from the named code (ASCE 7 Risk Category/SDC/exposure/enclosure/surface roughness/snow exposure/thermal condition; IBC occupancy, construction type, interior finish class, fire-protection rating, STC/IIC; ACI 318 exposure classes and tension-controlled sections; AISC compactness and fatigue categories; RCSC joint types and slip classes; ASTM C150/C270/C76/D448/E108; ANSI A14 ladders, Z89.1 hard hats, ISEA 107 garments; AASHTO LRFD seismic zones and operational importance; NFPA 13 hazard classes; NEC Art. 500; NEMA 250; AWPA Use Categories; AWWA pressure classes; FEMA dam hazard potential).
- Cut "IP rating": IEC 60529 is an international standard, not a US code or standard.
- Bolt group: aliases and note updated; AISC 360-22 renamed the groups by strength (Group 120, 144, 150, 200); 360-16's Groups A/B/C kept as aliases.
- Flood Design Class verified: ASCE 24-14 and 24-24 assign Flood Design Classes 1 to 4.

cod-osha-silica-rule (kept, 51 answers): spot-checked on osha.gov 1926.1153: notification within five working days, medical surveillance at 30+ respirator days/year, NIOSH B Reader, RCS = quartz, cristobalite and/or tridymite, ECP must describe access restriction, Table 1 rows (iii) fiber-cement, (xvii)/(xviii) heavy equipment.
- Enclosed cab note fixed: Table 1 offers it for vehicle-mounted drilling rigs and heavy equipment, not milling machines.
- Alias "quartz" cut from Respirable crystalline silica and added as its own answer "Quartz" (T3), parallel to Cristobalite/Tridymite.
- Alias "ventilation" cut from Local exhaust ventilation (too generic).
- Kept alias "person" on Competent person (the sweep would otherwise flag "person"); in this prompt it can only mean that answer. Note reworded.

cod-osha-scaffold-rule (kept, 52 answers): spot-checked on osha.gov 1926.451: tie spacing 20/26 ft, rest platforms every 35 ft, six broken wires in one lay, stall load <= 3x rated load, windscreens only if scaffold secured, shore/lean-to prohibited, crossbrace as midrail at 20-30 in, deflection 1/60 span, no opaque finishes. All correct.
- Aliases cut: "capacity" (Four times the intended load), "fall protection" (also PFAS and guardrails), "level" and "plumb and level" (OSHA says plumb and braced, not level).
- No riding rolling scaffolds: note added that riding is allowed under the strict conditions of 1926.452(w).

cod-construction-tolerance-acceptance (kept, 44 answers): ACI 318 cylinder acceptance (avg of 3 consecutive >= f'c, none more than 500 psi below for f'c <= 5000 psi) and core acceptance (avg >= 85% f'c, none < 75%) confirmed; AISC COSP 1:500 plumbness OK.
- Cut "Drum revolutions": ASTM C94 dropped the 300-revolution limit in 2013. Time to discharge note fixed to say only the 90-minute limit remains (waivable by the purchaser).
- Added "Fireproofing bond strength" (T4; IBC 1705.14) and cut it as an alias of Fireproofing density (a separate test).
- Aliases cut: "yield" (Unit weight; a different quantity), "undercut" (Weld visual acceptance; a defect, not the check), "liquid limit" (Plasticity index limit; a different limit), "pile" (Pile location tolerance; too generic).

cod-aws-d11-term (kept, 64 answers): terms checked against D1.1 usage (prequalified WPS, essential variables, weld tabs, piping porosity, CVN, macroetch, reduced-section tension, cyclically/statically loaded, tubular, WPQR, 6-month continuity).
- Aliases cut: "electrogas"/"EGW" on Electroslag welding (a separate process), "laminations" on Lamellar tearing (a base-metal flaw, not the same thing), "gap" on Root opening (too generic).

## Review: round 6 prompts (2026-12-19)
Prompts reviewed: 6 (kept 6, cut 0, reworded 0). Answers cut: 1. Retiers: 5. Aliases cut: 7. Notes fixed: 1.
Network: ecfr.gov, fhwa.dot.gov blocked and Wikipedia's API rate-limited; NBI facts checked against en.wikipedia.org "National Bridge Inventory" and "Fracture critical bridge" (20 ft rule, items 58-62, sufficiency 55/30/15, functionally obsolete no longer tracked, 2022 NBIS redundancy terms). Intervals (24/48 routine, 60 underwater, 12 reduced), NSTM, program manager and team leader kept on reviewer knowledge of 23 CFR 650 Subpart C; no draft note states an interval number, so nothing hinges on an unconfirmed figure.

cod-design-value-by-location (kept, 45 answers):
- Retier: Flood zone T1 -> T0 (what nearly everyone says first); Base flood elevation T0 -> T1.
- Site-hazard answers (fault, liquefaction, landslide, karst, expansive soil zones) left in place by design; overlap with eth-reuse-old-design already handled there.

cod-backyard-deck-requirement (kept, 45 answers): no changes; IRC R507/R311/R312 items (36 in guard, 4 in and 4-3/8 in spheres, 4-riser handrail, 7-3/4 in riser, 10 in tread, 40 psf + 10 psf, D7032 composite decking, no ledger on veneer, 36 in egress clearance under decks) check out.

cod-spec-section-article (kept, 51 answers):
- Aliases cut as different headings: "alternates", "allowances" (Unit prices; sibling paragraphs under price and payment), "commissioning" (System startup; separate article), "scheduling" (Sequencing; separate paragraph).
- Retier: Samples T2 -> T1 (as common as Product data).
- Kept the minor SectionFormat headings Owner-furnished products (Part 2), Installers, Re-installation, Closeout activities (Part 3) on reviewer knowledge of the SectionFormat article list; csiresources.org not reachable to re-check.

cod-aashto-publication (kept, 34 answers):
- Cut AASHTOWare: a software product line, not a manual, guide or specification.
- Added alias "Guide for the Design of Park-and-Ride Facilities" (the full title) to Guide for Park-and-Ride Facilities.
- HOV Facilities Guide, Park-and-Ride Guide and Bridge Temporary Works Guide Spec kept: real AASHTO titles (HOV guide 3rd ed. 2004; park-and-ride 2nd ed. 2004; temporary works guide spec 1995, 2nd ed.).

cod-ppe-rigging-standard (kept, 41 answers):
- Note fixed on RR-C-271: it is the federal spec for chain and attachments (shackles among them), not a shackle-only spec.
- Kept ISEA 121 (dropped-object prevention), ISEA 138 (impact-resistant hand protection), A10.48 (communication structures), ASTM A1023 (stranded carbon steel wire rope): numbers and subjects check out.

cod-nbis-bridge-inspection-term (kept, 38 answers):
- Aliases cut: "bridge rating" (Condition rating; vague, could mean load rating), "hands-on inspection" and "arm's length inspection" (In-depth inspection; hands-on is the NSTM/fracture-critical requirement, not the in-depth definition).
- Retier: Team leader T1 -> T2 (NBIS staffing role, not a first answer for FE students).

Lead reviewer sign-off (2026-12-19): the items the reviewer kept from memory were checked a second time against my own knowledge and all stay. AASHTO titles: Guide for High-Occupancy Vehicle Facilities, Guide for the Design of Park-and-Ride Facilities, and Guide Design Specifications for Bridge Temporary Works. Standards: ANSI/ISEA 121 (dropped-object prevention), ANSI/ISEA 138 (impact-protective gloves), ANSI/ASSP A10.48 (communication structures), ASTM A1023 (stranded steel wire rope) and federal spec RR-C-271 (chain and attachments). SectionFormat headings: Owner-Furnished Products, Installers, Re-Installation and Closeout Activities. The publisher sites could not be reached from this session.
