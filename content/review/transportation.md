# Review log: transportation

Skeptical-PE review of all 20 prompts in `content/topics/transportation.json`.
Answers: 760 before, 761 after (1 cut, 2 additions). No retiers were needed. No prompt needs retiring.
`validate-content.ts --topic transportation`: 0 errors, 0 warnings. `sweep.ts --topic transportation`: FLAGGED 0.

- **FIX** `tra-traffic-control-device` / "Pedestrian hybrid beacon": note corrected to the full sequence: dark, flashing yellow, steady yellow, steady red, alternating flashing red. The old note skipped the flashing yellow.
- **FIX** `tra-road-functional-class` / "Low-volume road": note made precise. AASHTO's *Guidelines for Geometric Design of Low-Volume Roads* (2nd ed., 2019) covers local and minor collector roads with ADT ≤ 2,000.
- **FIX** `tra-traffic-calming` / "Speed bump": added a note separating parking-lot speed bumps from street speed humps (ITE usage).
- **FIX** `tra-traffic-flow-parameter` / "Clearance": the old note defined clearance in terms of "gap" (circular). It now reads: spacing minus vehicle length, rear bumper to front bumper.
- **FIX** `tra-signal-timing-term` / "Dilemma zone": the old note described only the Type I zone, yet the existing alias "option zone" names the Type II zone. The note now covers both types, and alias "indecision zone" was added.
- **FIX** `tra-curve-element` / "Spiral curve": the old note said the radius changes linearly with length; it is the curvature (1/R) that does.
- **FIX** `tra-roundabout-feature` / "Fastest path": removed alias "R1 radius". R1 is one radius of the fastest path, not the path itself.
- **FIX** `tra-roundabout-feature` / "Circulating speed": renamed to "Circulating path radius". R2 is a radius, not a speed. Aliases are now R2, R2 radius, circulating speed and circulating radius, and the note was revised.
- **FIX** `tra-roundabout-feature` / "Entry path radius": added as tier 4 (aliases R1, R1 radius) to complete the NCHRP 672 R1 to R5 set.
- **FIX** `tra-airport-airside` / "PAPI": removed alias "VASI", which is a different (older) visual glide slope indicator.
- **FIX** `tra-airport-airside` / "VASI": added as tier 3 with a note, so a player who types VASI still scores.
- **CUT** `tra-railroad-track-component` / "Catenary": overhead electrification, not part of the track structure the prompt asks for.

Checked and kept, with no change:
- MUTCD 11th edition (Dec 2023, effective Jan 18, 2024): it incorporates the RRFB (Chapter 4L), green colored pavement for bike lanes and red colored pavement for transit lanes, so those notes are accurate.
- ICAO ACR-PCR replaced ACN-PCN on 28 Nov 2024, so the "PCN" note is accurate.
- Tarmac patented by Edgar Purnell Hooley in 1902.
- Green Book values: 3.5 ft driver eye; 2.0 ft (SSD) and 3.5 ft (PSD) object heights; 11.2 ft/s² deceleration; 10-mph critical grade-length criterion.
- BPR function 0.15 and power 4.
- HCM 7 follower density versus older PTSF and ATS.
- 1,500-ft ramp influence area; the 30th-highest-hour definition; AASHTO 93 S0 ≈ 0.45 for flexible pavements.

Allow-list proposals: none.

Not independently re-verified online, but standard textbook material left unchanged: interchange ramp-terminal spacings (TUDI 200–400 ft) and PCI distress names (ASTM D6433).

Sources checked:
- Federal Register Vol. 88 No. 242 (Dec 19, 2023), MUTCD 11th edition final rule: govinfo.gov/content/pkg/FR-2023-12-19/html/2023-27178.htm
- FHWA MUTCD interim approvals summary (IA-14 green, IA-22 red, IA-11/IA-21 RRFB incorporated into the 11th edition), via search results; mutcd.fhwa.dot.gov itself was not reachable from this session.
- California MUTCD 2026, Chapter 4L (RRFB text adapted from the 11th edition): dot.ca.gov
- AASHTO *Guidelines for Geometric Design of Low-Volume Roads*, 2nd ed. (2019), scope ADT ≤ 2,000: aashtojournal.transportation.org; NYSDOT HDM Ch. 4
- en.wikipedia.org/wiki/ACR-PCR_method; ICAO SAM ACR/PCR page (28 Nov 2024 applicability)
- en.wikipedia.org/wiki/Tarmacadam (Hooley, 1902)

## Verification pass
Verify-or-cut pass over the Green Book, HCM, BPR and AASHTO 93 values the review kept without a cited source, the two items it marked "not independently re-verified" (TUDI spacing, ASTM D6433 distress names), plus a spot check of 10 tier-4/5 answers. No cuts.

- **FIX** `tra-traffic-calming` / "Watts profile hump": note no longer calls it a "circular-arc" hump (sources disagree on the profile: parabolic, circular and sinusoidal are all cited) and now credits G. R. Watts's 1970s work at the Transport and Road Research Laboratory (TRL's predecessor) with the 3 to 4 in height.

Verified:
- "Driver eye height" (3.5 ft), "Object height" (2.0 ft SSD, 3.5 ft PSD), "Deceleration rate" (11.2 ft/s^2): https://www.txdot.gov/manuals/des/rdw/chapter-4--basic-design-criteria/4-11-sight-distance.html and https://wsdot.wa.gov/publications/manuals/fulltext/m22-01/1260.pdf
- Critical length of grade (10 mph reduction criterion): https://www.txdot.gov/manuals/des/rdw/chapter-4--basic-design-criteria/4-8-vertical-alignment/4-8-1-grades.html
- "30th highest hour" (design hour volume): https://en.wikipedia.org/wiki/K_factor_(traffic_engineering)
- "BPR function" (alpha 0.15, beta 4; Bureau of Public Roads 1964): https://www.nap.edu/read/13678/chapter/119
- "Follower density" (HCM two-lane service measure replacing PTSF/ATS) and "Influence area" (1,500 ft, lanes 1 and 2): https://mctrans.ce.ufl.edu/two-lane-highways-analysis-a-look-ahead-at-the-upcoming-release-of-the-hcm-from-a-practitioners-perspective/ and https://nap.nationalacademies.org/read/22891/chapter/6
- "Overall standard deviation" (S0 about 0.45 for flexible): https://www.fhwa.dot.gov/engineering/geotech/pubs/05037/06a.cfm
- "Tight urban diamond" (200-400 ft between ramp-terminal signals): https://www.fhwa.dot.gov/publications/research/safety/09060/009.cfm
- PCI distress names (ASTM D6433 / PAVER): "Weathering" (split from raveling), "Swell" (asphalt distress 18), "Shrinkage cracks", "Linear cracking", "Shattered slab"/divided slab: https://transportation.erdc.dren.mil/paver/Documents/Road%20Asphalt%20Distress%20Manual.pdf and https://transportation.erdc.dren.mil/triservice/downloads/PAVER/Road%20Concrete%20Distress%20Manual.pdf
- Spot check: "Watts profile hump" (12 ft, 3-4 in; G. R. Watts, TRRL): https://arlingtonma.gov/home/showpublisheddocument/2300/635367831264800000 and https://trid.trb.org/View/139512 (note fixed above)
- Spot check: "Edie's generalized definitions" (flow and density over a time-space region): https://its.berkeley.edu/node/4148
- Spot check: "Enoscope" (mirror box for manual spot speed studies): https://www.rcet.org.in/uploads/academics/regulation2021/rohini_91065862865.pdf
- Spot check: "Windmill interchange": https://en.wikipedia.org/wiki/Windmill_interchange
- Spot check: "Gussasphalt" (poured, void-free, steel deck surfacing): https://nippo-c.co.jp/en/tech_info/general/SG02033_g.html
- Spot check: "Braess's paradox" (Braess 1968): https://en.wikipedia.org/wiki/Braess%27s_paradox
- Spot check: "Fratar method" (growth-factor trip distribution): https://en.wikipedia.org/wiki/Trip_distribution
- Spot check: "Super 2" (Texas two-lane highway with periodic passing lanes): https://en.wikipedia.org/wiki/2%2B1_road
- Spot check: "Exclusive pedestrian phase" / "Barnes dance" (Henry Barnes): https://en.wikipedia.org/wiki/Pedestrian_scramble
- Spot check: "Telford base" (hand-pitched large stones under smaller stone): https://www.ice.org.uk/what-is-civil-engineering/what-do-civil-engineers-do/telfords-roads

## Answer-gap pass, December 2026 (review)

Reviewed 395 added answers and 213 added aliases: 8 answers cut, 1 renamed, 0 retiered, 7 aliases cut.

- tra-pavement-type-layer, "Fog seal": cut. A diluted emulsion spray is a preservation treatment (already on tra-pavement-preservation-rehab), not a pavement type or layer.
- tra-traffic-control-device, "No left turn sign": renamed "Turn prohibition sign". It carried "no right turn" and "no U-turn" as aliases, so the old display name was wrong for those inputs (MUTCD R3-1 to R3-4 are one family). Added "no left turn sign" as an alias.
- tra-traffic-control-device, "Street name sign" alias "street sign name": cut as a garbled phrase.
- tra-road-functional-class, "Avenue": cut. It is a street-name suffix, not a functional class or road type.
- tra-road-functional-class, "Connector": cut. A freeway connector is a ramp (already listed), and bare "connector" is vague next to "Collector".
- tra-traffic-flow-parameter, "Per-lane flow rate": cut. It is a near-synonym of "Flow rate".
- tra-hcm-concept, "Heavy vehicles": cut. It is a near-synonym of the existing "Heavy vehicle adjustment factor", which partial matching already reaches.
- tra-hcm-concept, "Space mean speed" alias "speed": cut. Bare "speed" is a vague guess.
- tra-signal-timing-term, "Conflict monitor": cut. The MMU is cabinet hardware, not a timing term.
- tra-pavement-distress, "D-cracking" alias "freeze-thaw damage": cut. Freeze-thaw also causes scaling, so the alias is broader than D-cracking.
- tra-traffic-study, "Location-based services data" alias "big data": cut as too generic.
- tra-travel-demand, "Time-of-day factor" alias "peak hour factor": cut. The PHF is a different HCM quantity (hourly volume over 4 x peak 15-minute volume).
- tra-crash-safety-term, "Driver error", "Crash data": cut as padding on a 91-answer prompt. "Driver error" is a near-synonym of "Human factors" and "Contributing factor"; "Crash data" is generic.
- tra-roundabout-feature, "Design speed" alias "speed": cut. Bare "speed" is a vague guess.
- tra-railroad-track-component, "Elastic fastener" alias "fastener": cut. Spikes and direct-fixation fasteners are fasteners too.
- Verified: "Michigan urban diamond" is in FHWA's Alternative Intersections/Interchanges report (FHWA-HRT-09-060) as an interchange form evolved from the median U-turn.

## Obvious-answer pass review (2026-12-18)

Reviewed 15 added answers, 76 added aliases and 22 retiers (Freeway 0 → 1, the rest 1 → 2). 1 answer cut, 0 retiers, 5 alias changes.

- tra-sight-distance-geometric-design, "Line of sight" (alias "sight line"): cut. It is not a sight distance type or a geometric design control; the design quantity is already "Horizontal sightline offset".
- tra-pavement-type-layer, "Base course" aliases "aggregate", "crushed rock": cut. They are materials, used in subbase and gravel surfacing too, not a layer; "aggregate base", "crushed rock base", "rock base", "road base" stay.
- tra-road-functional-class, "Urban street" alias "street": cut. Bare "street" names no class (local, residential, city street…); it is now vague.
- tra-intersection-type-control, "Intersection control beacon" alias "flashing yellow": cut. Bare "flashing yellow" more often means the flashing yellow arrow left-turn display. (It still reaches the beacon by partial match on "flashing yellow beacon"; acceptable in this prompt.)
- tra-hcm-concept, alias "pcphgpl" moved from "Flow rate" to "Saturation flow rate". pc/h/g/ln (per hour of green per lane) is the unit of saturation flow, not of flow rate.
- Checked and kept: all other added answers and aliases (Channelizing device per MUTCD Part 6, Unsignalized intersection, Cracking at tier 0, airside ATCT/gate/hangar/ARFF, track fastening system, drainage, geotextile, rail weld, gauge 4 ft 8.5 in = 56.5 in = 1435 mm, Cd as the AASHTO 93 rigid drainage coefficient, passage time "max gap", Exposure/VMT, approach half-width, desire lines, crash-term aliases), and the 22 retiers (all forced by the tier-0/1 caps; none moved down). Spot-checked with content:try.

## New prompts review (2026-12-18)
Sign facts checked against the MUTCD sign tables on Wikipedia (the FHWA MUTCD site isn't reachable from here). These signs were questioned and confirmed: W3-5c Truck Speed Zone Ahead, W9-4 Lanes Merge, W13-20 Speed Feedback, W8-19 Depth Gauge, CW21-2 Fresh Oil, R4-12/13/14 turnouts, R4-10, R6-3, R7-10, R9-13/15/16, R10-12a, R10-28, R11-1, R16-3/5/15.
- tra-transit-mode: 0 cuts / 0 retiers / 0 added. Added "train" and "passenger train" as aliases on Commuter rail ("train" was vague and scored nothing).
- tra-warning-sign: 0 cuts / 0 retiers / 0 added. Aliases: construction, construction zone (Road work ahead); kids, children (Children at play). Added a note that Children at play isn't an MUTCD sign but is common. Zipper merge is kept as a state-specific sign. Known matcher limit: "stop sign" and "yield sign" (regulatory) partial-match Stop ahead and Yield ahead because "sign" is a prompt word. Removing aliases doesn't fix it.
- tra-regulatory-sign: 0 cuts / 0 retiers / 1 added. Added Bicycle passing clearance (T4, R4-19).
- tra-pavement-marking: 1 cut / 0 retiers / 0 added. Cut Pedestrian safety zone (couldn't confirm it as an MUTCD marking).
- tra-bike-ped-facility: 0 cuts / 0 retiers / 1 added. Added Traffic calming (T3: speed hump/bump/table, chicane), a FHWA pedestrian countermeasure. "speed bump" scored nothing before.
- tra-parking-term: 0 cuts / 0 retiers / 1 added. Added Parking ratio (T3); "parking ratio" had fuzzed to Parking fee. Alias: permit (Residential permit parking).
- tra-its-device-application: 0 cuts / 0 retiers / 0 added. Aliases: transit app, bus tracker (Real-time passenger information).
- tra-roadside-safety-hardware: 0 cuts / 0 retiers / 1 added. Added Delineator posts (T3).

## New prompts review, round 2 (2026-12-18)
- tra-roadway-cross-section-element: 0 cuts / 0 retiers / 2 added. Added Side slope (T2, roadside/embankment slope) and Embankment (T3, fill section). Bare "side slope" and "embankment" had scored nothing. "fill" now scores Embankment via core (fine).
- tra-freight-mode-facility: 5 cuts / 0 retiers / 1 added. Cut TEU (a unit), Bill of lading (a document), Jones Act (a law), Oversize/overweight permit (a permit), and Freight forwarder (a broker, not a mode, vehicle or facility). Moved "well car" off Flatcar (a well car is a different car, with a depressed deck) and added Well car (T4).
- tra-traffic-signal-hardware: 0 cuts / 2 retiers / 1 added. Checked: NEMA TS 2 is the NEMA traffic controller assembly standard (TS2 cabinets, BIUs; TS1 is the older one). The Type 170 controller and the Model 2070 are the Caltrans/NY-family controllers (332/336 cabinets; the 2070 is the Caltrans ATC-family successor of the 170). Retier: Model 2070 controller T5 to T4 (as common as the 170 today). Signal cable T4 to T3 (bare "wire" scores it via core). Cut the "incandescent lamp" alias from LED module (wrong) and added Incandescent lamp (T3). Aliases: red light on Signal head ("red light" had partial-matched Confirmation light at T5); radar sensor on Radar detector (a bare "sensor" is now vague instead of scoring Thermal camera at T4).
- tra-work-zone-ttc-term: 0 cuts / 0 retiers / 1 added. Added Crash cushion (T3, MUTCD Part 6 device; impact attenuator, sand/Fitch barrels). Judged "warning sign" scoring Work zone warning sign as correct: in a TTC prompt the orange warning signs are the core device family (MUTCD Part 6 warning signs). Taper-length formula note checked (L = WS at 45 mph or more, WS²/60 below).

## Review: round 3 additions (2026-12-18)

Reviewed 4 new draft prompts (tra-vehicle-on-road, tra-congestion-cause, tra-crash-cause, tra-along-interstate; all kept) and the additions to 13 existing prompts (4 added answers, ~35 added aliases). 1 answer cut, 1 retier, 6 aliases cut, 2 answers fixed (1 renamed, 1 split out), 2 sweep allow-list entries resolved.

Existing prompts (content/topics/transportation.json):
- tra-road-functional-class, "Avenue": cut again. It is a street-name suffix, not a functional class or road type (same ruling as the earlier review). "Main street" is kept at T3 (a recognised context/design type for town centres).
- tra-airport-airside, "Passenger boarding bridge": retier T3 to T2. Nearly everyone knows a jet bridge; it sits with Hangar and Aircraft parking position.
- tra-traffic-control-device, "School zone sign" alias "school": kept. Without it, "school" still scores the sign by partial match and the sweep flags it; making it explicit is the honest form.
- Checked and kept: tar (the common lay word for an asphalt road), soil/native soil (Subgrade), top coat, traffic lite, PCU/passenger car unit (the non-US name for the PCE), curb bulb, planters, speed survey, GPS data, jetway, busses, truck restriction, walking path, semis, flagperson.

Drafts (content/drafts/transportation.json):
- tra-vehicle-on-road, "Farm tractor" alias "combine": cut (a combine harvester is not a tractor). "Sports car" alias "race car": cut (race cars are not road vehicles). "Bucket truck" alias "boom truck": cut (a boom truck is a crane truck).
- tra-vehicle-on-road, "School bus" alias "school": kept for the same sweep reason as above.
- tra-along-interstate, "On-ramp" carried "off-ramp" and "exit ramp": renamed the answer "Ramp" so every alias means it.
- tra-along-interstate, "HOV lane" aliases "express lanes", "HOT lane": cut; HOT and express lanes are priced managed lanes, not HOV. Added "Express lanes" (T3; HOT lane, managed lanes, toll lanes).
- tra-along-interstate, "Wildlife crossing" alias "deer crossing sign": cut (a sign, not the crossing structure).
- Sweep allow-list: "young|tra-crash-cause" was stale; replaced by explicit alias "young" on Inexperienced drivers.
- Spot-checked: Enhanced reference location sign (MUTCD 2D.55), capacity drop, edge drop-off, inadequate superelevation, bobtail, autocycle, pilot car. OK.

## Review: round 4 prompts (2026-12-18)

Reviewed 6 draft prompts: 6 kept, 0 cut, 0 reworded. 2 answers cut, 0 retiers, 4 aliases cut.

- tra-airport-landside-terminal, "Federal Inspection Services area": cut. A duplicate of Customs, which already carries "federal inspection services" and "fis"; moved "fis area" and "fis facility" onto Customs.
- tra-lane-type, "Pocket lane": cut. A storage lane / storage bay is a turn lane (Turn lane already has "turn bay", "turn pocket"); not a separate type.
- tra-lane-type, "Open road tolling lane" alias "express toll lane": cut (that is an express/managed lane, already its own answer).
- tra-grade-crossing-feature, "Flashing lights" alias "signal": cut (vague; could mean a pre-signal or queue cutter signal).
- tra-transit-operations-term, "Spread time" alias "split shift": cut (a split shift is a kind of run, not spread time). "Linked trips" alias "trip chaining": cut (a travel-behaviour concept, not a linked trip).
- Verified (flagged as written from memory): MUTCD Part 8 covers railroad and light rail transit grade crossings; W10-1 is the round yellow grade-crossing advance warning sign; EXEMPT (R15-3P / W10-1aP), LOOK (R15-8) and the blue Emergency Notification Sign (ENS) are Part 8 signs; STOP or YIELD with a crossbuck at passive crossings is allowed. Kept. "Unit terminal" is a real terminal concept (several separate, nearly independent terminals, e.g. DFW, Toronto Pearson; Wikipedia "Airport terminal", citing Britannica); kept at T5 alongside linear, pier, satellite and transporter (mobile lounge) concepts.
- tra-road-closure-reason, tra-highway-drainage-feature: no changes.
- Spot check: renamed "Detention pond" to "Detention or retention pond" in tra-highway-drainage-feature, since its "retention pond" alias names a different kind of pond that is also a valid answer.

## Review: round 5 prompts (2026-12-18)

Reviewed 6 draft prompts: 6 kept, 0 cut, 0 reworded. 0 answers cut, 0 retiers, 1 answer renamed, 2 aliases cut or replaced.

- tra-transportation-pioneer: checked every person on en.wikipedia.org or from standard references. All are real and tied to roads, traffic, transit, rail or vehicles. Checked notes: Garrett Morgan's traffic signal patent (US1475024, 1923), Lester Wire (Salt Lake City, 1912), Edward N. Hines (first painted centerline, River Road, Trenton, Wayne County, 1911), Thomas MacDonald (BPR chief Apr 1919 to Mar 1953), Francis Turner (BPR deputy commissioner and chief engineer, later Federal Highway Administrator), J. P. Knight (1868 Westminster signal), Wardrop (1952), Braess (1968), LWR (1955-56). No changes. Telford and Brunel also appear in his-structural-engineer, and Lincoln in sur-famous-surveyors, but the prompts ask different questions.
- tra-transit-station-feature, "Kiosk": renamed "Kiosk or shop" so that its aliases "convenience store" and "coffee shop" (not kiosks) fit. Added "shops". "Lighting" alias "street light": cut (a different fixture).
- tra-slippery-road-cause: checked for overlap with tra-crash-cause (Icy roads, Wet roads, Hydroplaning, Slippery pavement), tra-road-closure-reason and the statics draft sta-reduce-friction-slide. They share only a handful of answers and ask a different question, so no cut. All causes check out. The deicer-residue and fog-seal entries are real friction-loss cases.
- tra-winter-road-maintenance: no changes. No live prompt covers winter maintenance. It shares only Ice and Snow with tra-slippery-road-cause.
- tra-highway-plan-sheet: no changes. It shares a few title-block items (seal, scale, north arrow, revision block, project number) with the ethics draft eth-title-block-item, but they are valid in a plan set and it is a small share of 54 answers.
- tra-highway-tunnel-system: no changes. No overlap with his-famous-tunnel or geo-tunneling-trenchless (those are about names and construction methods).

## Review: round 6 prompts (2026-12-19)

Reviewed 6 draft prompts: 6 kept, 0 cut, 1 reworded. 2 answers cut, 2 retiers, 1 answer added (split out), 1 answer renamed, 2 aliases moved, 1 note fixed.

- tra-stopping-distance-factor, "Deceleration rate": note fixed. The 11.2 ft/s² (3.4 m/s²) value comes from NCHRP Report 400 (1997) and the AASHTO Green Book adopted it; the note now says so (checked on Wikipedia, citing NCHRP 400 p. I-13).
- tra-stopping-distance-factor, "Tire temperature" renamed "Tire or pavement temperature" so its "pavement temperature" alias fits (pavement temperature is a different thing from tire temperature); added "tire temperature", "cold pavement".
- tra-pavement-condition-evaluation: retier Pavement Condition Index T1 to T0 (the standard rating most people name first) and Ground penetrating radar T0 to T1 (a less common first answer than PCI). Cut "Nuclear density gauge" (a construction compaction QA test, not a condition evaluation of an existing pavement). Moved "rolling wheel deflectometer"/"rwd" off "Traffic speed deflectometer" (a different device) to a new answer "Rolling wheel deflectometer" (T5).
- tra-pavement-condition-evaluation, PASER: confirmed. Pavement Surface Evaluation and Rating, a 1–10 visual rating from the University of Wisconsin–Madison Transportation Information Center (Wikipedia).
- tra-speed-limit-factor: USLIMITS2 confirmed as FHWA's web-based speed-limit tool (cited to FHWA on Wikipedia "Speed limit"). The "multiples of 5 mph" note is kept: MUTCD 2009 Section 2B.13 (11th edition Section 2B.21) requires posted speed limits in multiples of 5 mph. The FHWA MUTCD site is not reachable from this session, so this one is from memory, backed by the state rules on Wikipedia that round to the nearest 5 mph.
- tra-night-weather-visibility-feature: reworded to "Name a road feature that helps drivers see or follow the road at night or in bad weather" so that rumble strips, Botts' dots and profiled markings (felt and heard more than seen) fit. Cut "Road weather information system" (a sensor station for road maintenance crews; it does not help drivers see or follow the road).
- tra-night-weather-visibility-feature, "fog lights" scoring Street lights (T0): accepted and logged. Fog lights are a vehicle part, not a road feature, so a decoy answer would be wrong. The partial match comes from the word "lights", which correctly scores Street lights on its own. Narrowing Street lights' aliases does not help. Low cost (T0, 10 pts).
- tra-early-pavement-failure-cause, tra-transit-late-reason: no changes. Checked: low-air-voids note (~3%), sulfate heave note, Amtrak host-railroad note (most of its route miles run on freight railroads).
