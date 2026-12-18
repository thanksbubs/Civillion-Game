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
