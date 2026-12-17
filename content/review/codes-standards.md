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
