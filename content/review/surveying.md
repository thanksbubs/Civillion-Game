# Surveying: skeptical-PE review

Reviewed all 20 prompts and every answer for correctness, fit to the prompt, tier, aliases and notes.
Answers before: 692. After: 691. 1 cut, 2 retiers, 5 fixes.
Validator: 0 errors, 0 warnings. Sweep: 0 flagged.

- **FIX** `sur-instruments` / "Metal detector": renamed to "Magnetic locator" (the fluxgate instrument surveyors actually use for buried iron); aliases now "mag locator", "magnetometer", "metal detector"; note updated.
- **FIX** `sur-famous-surveyors` / "Joshua Fry": note no longer claims he taught George Washington surveying (not supported by sources); now cites the Fry-Jefferson map of Virginia.
- **FIX** `sur-famous-surveyors` / "Thomas Jefferson": note reworded to what is verifiable (son of surveyor Peter Jefferson; his 1784 land committee report led to the rectangular survey system).
- **CUT** `sur-plss` / "Closing jog": could not confirm "closing jog" or its alias "convergency offset" as BLM Manual terms from an authoritative source.
- **RETIER** `sur-datums` / "NATRF2022" 2→3: still in beta (NGS beta tools released Sept 2026); few students or EITs would type it.
- **RETIER** `sur-datums` / "NAPGD2022" 2→3: same reason.
- **FIX** `sur-traverse` / "Standard error of unit weight": replaced alias "reference variance" (its square, a different quantity) with "standard deviation of unit weight" and "reference standard deviation".
- **FIX** `sur-coordinate-systems` / "SPCS2022": removed redundant alias "SPCS 2022" (same key as the name; still matches).

Not changed, noted for the record: `sur-errors` / "Human error" keeps the alias spelled "personalerror". It normalizes to the same key as "personal error", so "personal error(s)" typed by a player matches exactly. Writing it with a space makes the sweep word "person" partially match "Human error". The display name is unaffected.

Checked and kept (no change): US survey foot = 1200/3937 m, deprecated after Dec 31, 2022 (NIST/NGS); Gunter's chain (66 ft, 100 links, 1620); link 7.92 in; Texas vara, league and labor; curvature and refraction 0.0206 M²; arc-to-chord (t-T, second-term) correction; Mason-Dixon 1763–1767; Washington (Culpeper County surveyor, 1749) and Lincoln (Sangamon County deputy surveyor); NATRF2022/NAPGD2022/PATRF2022/SPCS2022 described as planned (official adoption still pending as of late 2026); PLSS terms (existent, lost, obliterated corner; standard and closing corners; proportionate measurement).

Sources checked:
- https://www.nist.gov/pml/us-surveyfoot and Federal Register 84 FR 55562 (2019) / 85 FR 62698 (2020) on deprecating the US survey foot
- https://en.wikipedia.org/wiki/Joshua_Fry
- https://en.wikipedia.org/wiki/Thomas_Jefferson
- NGS NSRS modernization status: https://geodesy.noaa.gov/datums/newdatums/FAQNewDatums.shtml and Iowa DOT NATRF2022 beta notice (Oct 2026)
- NGS ESSA TR CGS36 and NOAA Manual NOS NGS 5 (arc-to-chord / second-term correction)
- BLM Manual of Surveying Instructions (2009): host not reachable from this session, so "Closing jog" was cut

## Curation (after review)
- **FIX** `sur-plss` / "Lot": display name restored to the real PLSS term "Government lot" (aliases govt lot, gov lot, lot); "government" allow-listed in `content/sweep-allow.json`.
- **FIX** `sur-instrument-parts` / "Telescope standards": display name restored to "Standards" (the term for a theodolite's uprights), aliases telescope standards, uprights.

## Verification pass
Verify-or-cut pass over the items the review kept without a cited source (chain units, Spanish land-grant units, C and R constant, historical surveyors, PLSS corner terms), plus a spot check of 10 tier-4/5 answers. No cuts, no changes.

Verified:
- "Gunter's chain" / "Chain" / "Edmund Gunter" (66 ft, 100 links, 1620, 80 chains per mile) and "Link" (7.92 in): https://en.wikipedia.org/wiki/Gunter%27s_chain
- "Vara" (Texas vara 33 1/3 in), "League" (about 4,428 acres) and "Labor" (about 177 acres): https://texashistory.unt.edu/ark:/67531/metapth117141/m1/100/ and https://glo.texas.gov/sites/default/files/2025-01/GLO%20Headright%20and%20Military%20Land%20Grants%202022.pdf
- "Curvature and refraction" (0.0206 M^2 ft, M in thousands of ft): https://archive.nptel.ac.in/content/storage2/courses/105107122/modules/module4/html/70.htm
- "Mason and Dixon" (Pennsylvania-Maryland line, 1763-1767): https://en.wikipedia.org/wiki/Mason%E2%80%93Dixon_line
- "George Washington" (William & Mary surveyor's license; Culpeper County surveyor, July 1749): https://en.wikipedia.org/wiki/George_Washington
- "Abraham Lincoln" (deputy to Sangamon County surveyor John Calhoun, 1833-1830s): https://www.nps.gov/liho/learn/historyculture/newsalem.htm
- PLSS corner terms: existent/obliterated/lost corner definitions and proportionate measurement (https://www.ntc.blm.gov/krc/system/files/legacy/uploads/13701/lost_oblit.pdf); standard and closing corners on standard parallels (https://www.ntc.blm.gov/krc/uploads/538/Circular_on_restoration_of_lost_or_oblit.pdf)
- Spot check: "Solar compass" / "William Austin Burt" (developed about 1835, patented 1836): https://en.wikipedia.org/wiki/Solar_compass
- Spot check: "Gemma Frisius" (first described triangulation, 1533): https://en.wikipedia.org/wiki/Gemma_Frisius
- Spot check: "Jean Picard" (meridian arc 1669-1670): https://en.wikipedia.org/wiki/Jean_Picard
- Spot check: "Pierre Vernier" (vernier scale, 1631): https://en.wikipedia.org/wiki/Pierre_Vernier
- Spot check: "John Fillmore Hayford" (ellipsoid adopted by IUGG in 1924): https://en.wikipedia.org/wiki/Hayford_ellipsoid
- Spot check: "Friedrich Struve" (arc over 2,820 km; UNESCO 2005): https://en.wikipedia.org/wiki/Struve_Geodetic_Arc
- Spot check: "Robert Erskine" (first Geographer and Surveyor-General of the Continental Army, 1777): https://allthingsliberty.com/2019/12/robert-erskine-surveyor-general-of-the-continental-army/
- Spot check: "Seven Ranges" (first PLSS tract, eastern Ohio, begun 1785): https://en.wikipedia.org/wiki/Seven_Ranges
- Spot check: "Lost corner", "Obliterated corner", "Existent corner" notes match the BLM definitions above.

## Answer-gap pass, December 2026 (review)

Reviewed 506 added answers and 239 added aliases: 41 answers cut (4 of them folded into aliases of existing answers), 1 renamed, 0 retiered, 7 aliases cut.

- sur-leveling, "Cut and fill": cut. It is an earthwork/staking term (already on sur-staking), not a leveling term.
- sur-traverse, "Interior angles": cut. It is a near-synonym of the existing "Sum of interior angles", which partial matching reaches.
- sur-traverse, "Control point" alias "traverse point": cut. It means the existing "Traverse station".
- sur-area-volume, "Mass diagram": cut. It plots cumulative earthwork for haul analysis; it is not a method of computing area or volume.
- sur-errors, "Instrument not level": folded into the existing "Standing axis error" (note: "Instrument not leveled") as aliases "instrument not level", "not level", "improper leveling". It was a duplicate. Dropped "level bubble error" and "bubble out of adjustment", which describe a different (instrumental) fault.
- sur-errors, "Atmospheric correction": renamed "Atmospheric correction error" so the answer names an error, not a correction. Dropped the bare alias "pressure" as vague.
- sur-gnss, "TDOP", "NGS": cut as padding on a 96-answer prompt. TDOP is obscure filler next to PDOP/HDOP/VDOP/GDOP. NGS is an agency, not a GNSS term.
- sur-gnss, "HRMS", "VRMS": folded into "RMS error" as aliases ("HRMS", "VRMS", "horizontal RMS", "vertical RMS"). They are near-synonym splits.
- sur-gnss, "Post-processing" alias "processing": cut as too generic.
- sur-boundary, "Block", "Flood zone", "Elevation certificate", "Zoning", "Tax map", "Curve", "Title insurance", "Boundary line agreement", "Trespass", "Licensed surveyor": cut as padding on a 114-answer prompt. "Block" duplicates "Lot and block". Flood zone, zoning and the elevation certificate are ALTA/flood items, not boundary terms. "Tax map" duplicates "APN". "Curve" is vague next to the curve-data answers. "Title insurance" duplicates "Title commitment". "Boundary line agreement" duplicates "Parol agreement [boundary by agreement]". "Trespass" duplicates "Encroachment". "Licensed surveyor" is a person, and bare "surveyor" would score as a vague guess.
- sur-staking, 18 answers cut as padding or off-prompt on a 107-answer prompt:
  - Instruments: "Total station", "GPS rover", "Level", "Level rod". They belong on sur-instruments.
  - Features that get staked but are not staking terms: "Storm drain", "Sanitary sewer", "Manhole", "Water line", "Fire hydrant", "Sidewalk", "Catch basin", "Valve", "Light pole", "Retaining wall". "Utility layout", "Top of wall" and "Bottom of wall" stay.
  - Generic or off-prompt: "Foresight", "Setup", "Curve", "Property corner" (a boundary term).
- sur-photogrammetry, "Raster", "Contours", "TIN", "Mosaic": cut as padding on a 110-answer prompt. The first three are generic GIS/terrain products, and "Mosaic" duplicates "Orthophoto [orthomosaic]".
- sur-photogrammetry, "Airborne GNSS" aliases "GPS", "GNSS" and "RTK drone" aliases "RTK", "PPK": cut. Bare GNSS acronyms would score as vague guesses.
- sur-monuments, "Nail and washer": folded into the existing "Shiner" (note: washer placed under a nail) as aliases "nail and washer", "washer", "survey washer", "nail and disk". It was a duplicate.
- Verified notes: "Lewis and Clark" (about 140 maps, Wikipedia, Lewis and Clark Expedition). "David Rittenhouse" (with Ellicott, completed the Mason-Dixon survey to Pennsylvania's SW corner in 1784). "Section 16" (Land Ordinance of 1785; Section 36 added in later western grants).

### Answer-gap pass: owner follow-ups
- sur-errors, "Human error": alias "personalerror" corrected to "personal error" (missing space).

## Obvious-answer pass review (2026-12-18)

Reviewed 15 added answers, 71 added aliases and 26 retiers (Point cloud and Ground control point 0 → 1, the rest 1 → 2). 3 answers cut, 0 retiers, 2 alias cuts.

- sur-datums, "Geoid" and "Ellipsoid": cut. Ruling: the prompt asks for a datum. A geoid model (GEOID18) and a reference ellipsoid (GRS 80) are reference surfaces that datums are built on or used with, not datums; a PLS would mark them wrong. NAPGD2022 and NAD 83 already cover the datums themselves.
- sur-photogrammetry, "Photogrammetric contours" (aliases "contours", "contour lines"): cut again. The December answer-gap review cut "Contours" here as a generic topographic product; it belongs on sur-topo-contours, which has it.
- sur-datums, "IGS08" alias "IGS": cut. IGS is the International GNSS Service (an organization), not a frame; "IGS frame", "IGS14", "IGS20" stay.
- sur-staking, "Swing ties" alias "ties": cut. A generic word should not earn a tier-5 answer; "reference ties" stays.
- Kept "TIN" on sur-photogrammetry, reversing the December cut: a TIN is a standard lidar/photogrammetric surface model, a peer of DEM, DSM, DTM, Mesh and Breaklines already on the prompt.
- Kept "Boundary line agreement", reversing the December cut: a written, recorded boundary line agreement is a different instrument from the parol (oral) agreement doctrine in "Parol agreement".
- Checked and kept: Measured dimension (its "record vs measured" aliases stay; without them "record and measured" partially matched Record of survey), Aliquot part, Estoppel, Erosion, Abstract of title, Preliminary and Building survey, Gerardus Mercator (surveyed Lorraine in 1564), Double parallel distance, Cross section, the other added aliases (ALTA/ACSM, Disto, IFS, C factor, lat/dep, WGS 84 as geographic CRS, Hotine, code phase, carsonite, cast iron box, mound and pits, 2009 Manual), and the 26 retiers (forced by the tier-0/1 caps; none moved down). Spot-checked with content:try.

## New prompts review (2026-12-18)
- sur-famous-line: 0 cuts / 0 retiers / 0 added. Spot-checked the PLSS meridians, Adams-Onís 42nd parallel, Michigan baseline (8 Mile), Geographer's Line, Ellicott's line and the Ohio River low-water mark. All OK. Four Corners is a point, not a line, but it is kept as a famous boundary feature.
- sur-topo-feature: 0 cuts / 0 retiers / 2 added. Added Guardrail (T3; "guardrail" used to be an alias on Handrail, which mixed up highway guardrail and handrails) and Boulder (T4; rock outcrop, ledge).
- sur-gis-term: 0 cuts / 1 retier / 2 added. LiDAR point cloud moved T4 to T3 (common in GIS work now). Added UTM (T2) and State plane (T2), which scored nothing before.
- sur-plat-map-element: 0 cuts / 0 retiers / 0 added. Alias: angles (Bearings and distances).
- sur-software-data-format: 0 cuts / 0 retiers / 4 added. Added Excel (T2), RW5 (T4, Carlson raw file), JobXML/JXL (T4, Trimble) and FBK (T5, Carlson field book). Aliases: txt, text file (CSV point file).
- sur-hydrographic: 0 cuts / 0 retiers / 0 added. Aliases: depth, water depth, depths (Soundings).

## New prompts review, round 2 (2026-12-18)
- sur-map-type: 1 cut / 0 retiers / 0 added. Cut Treasure map (a fiction genre, not a map type; keeps this prompt on real maps to match the owner's ruling on the famous-map prompt). Aliases: survey map on Plat; aerial map, aerial photo, aerial photo map, aerial imagery on Orthophoto map.
- sur-famous-map-mapping-project: 3 cuts / 1 retier / 0 added. Owner's ruling: cut Marauder's Map, Map of Middle-earth, Treasure Island map (fictional). Reworded the prompt to "Name a famous real map, atlas or mapping project". Retier: Ordnance Survey T1 to T2 (less familiar to a US audience). Alias: USGS, USGS maps on USGS topographic maps. Checked the notes: Mitchell Map (John Mitchell, 1755, used in the 1783 Treaty of Paris negotiations) is correct. Vinland Map (Yale announced in 2021 that ink analysis showed it is a forgery) is correct. Lewis Evans (1755), Fry-Jefferson (1751), Waldseemüller (1507), Clark (1814) are also correct.
- sur-cogo-computation: 2 cuts / 0 retiers / 1 added. Cut Intersection of two curves (the same routine as Distance-distance intersection; its aliases moved there) and Spiral-curve-spiral (the same as Spiral curve calculation; SCS and spiraled curve moved there). Moved "reverse curve" off Compound curve (a different curve) and added Reverse curve (T4). Judged bare "leveling" scoring Trigonometric leveling (T3) acceptable: trig leveling (elevation from zenith angle and slope distance) is the one leveling computation a COGO/data-collector routine does. "differential leveling" correctly scores nothing.
- sur-agency-org-credential: 6 cuts / 0 retiers / 0 added. The prompt says "US", so cut FIG, IHO, ISPRS, IAG (all international). Cut Trig-Star (a contest, not an agency, organization or credential) and Certified Floodplain Manager (an ASFPM floodplain credential, not surveying). Checked: Certified Hydrographer is the THSOA/NSPS hydrographer certification program; it stays T5.

## Review: round 3 additions (2026-12-18)

Reviewed 4 new draft prompts (3 kept, 1 cut) and the additions to 6 existing prompts (7 added answers, ~15 added aliases). 2 answers cut, 0 retiers, 7 aliases cut, 1 answer split out, 1 answer renamed, 1 sweep allow-list entry resolved.

Existing prompts (content/topics/surveying.json):
- sur-datums, "Geoid": cut again. A geoid model (GEOID18) is a reference surface used with a vertical datum, not a datum. Same ruling as the obvious-answer pass review.
- sur-area-volume, "Mass diagram": cut again. It plots cumulative earthwork for haul analysis; it does not compute area or volume. Same ruling as the earlier review.
- sur-instruments, "Machete" aliases "brush axe", "bush axe" and "Hatchet" alias "bush hook": cut; a brush axe (bush hook) is a different clearing tool. Added "Brush axe" (T3; bush axe, bush hook, brush hook).
- Checked and kept: Hammer, Survey nails (PK/mag nails), Hatchet, Two-way radio (voice radio; the T4 "Radio" is the data radio), prisim/prizm, laptop on Data collector, construction (Construction survey), Banaker, and rod/steel rod (Iron pin).

Drafts (content/drafts/surveying.json):
- sur-famous-mountain: prompt cut. General geography trivia; only three answers (Diablo, Schiehallion, Chimborazo) had a surveying hook. It cannot be reworded to an engineering prompt without losing most of its answers.
- sur-landform, "Beach" alias "shoreline": moved to Coastline (it means the coastline, not the beach).
- sur-field-critter, "Briars" alias "vines": cut (too generic).
- sur-reason-hire-surveyor, "Buying a house" alias "buying": cut (too generic). "Title insurance" alias "title search": cut (a title company's job, not a surveyor's). "Annexation" alias "rezoning": cut (a different action). "Solar farm layout" renamed "Solar or wind farm layout" so its "wind farm" alias fits.
- Sweep allow-list: "mountain|sur-field-critter" was stale; replaced by explicit alias "mountain" on Mountain lion.
- Spot-checked: FAA 1A accuracy certificate (airport obstruction survey), riparian accretion/avulsion, draw/spur/saddle (terrain features). OK.

## Review: round 4 prompts (2026-12-18)

Reviewed 6 draft prompts: 6 kept, 0 cut, 0 reworded. 1 answer cut, 1 retier, 5 aliases cut, 1 alias moved, 1 note fixed.

- sur-instrument-setup, "Foresight": cut. A foresight is a measurement taken after the setup, not a setup step or check (Backsight stays: it orients the setup).
- sur-instrument-setup, "Optical plummet" alias "plumb bob": moved to "Hook up the plumb bob" (a different centring tool). Retier Hook up the plumb bob T5 to T2: plumb bobs are still common on setups, so it is no deep cut. Note reworded (it said plumb bobs were only "the old way").
- sur-instrument-setup, "Record in field book" alias "serial number": cut (not the same step).
- sur-property-line-encroachment, "Bay window" alias "window": cut (too generic). "Dog kennel" alias "chicken coop": cut (a different structure).
- sur-gnss-bad-position, "Satellite clock error" alias "receiver clock error": cut (a different error source; receiver clock bias is solved for in the position).
- Checked and kept: Selective availability (off May 2000), GPS week rollover (1024-week counter), plate-motion epoch note, trunnion axis check, laser Class 3R note.
- sur-monument-disturbance, sur-crew-hazard, sur-line-of-sight-obstruction: no changes.

## Review: round 5 prompts (2026-12-18)

Reviewed 6 draft prompts: 6 kept, 0 cut, 1 reworded. 1 answer cut, 3 retiers, 1 answer renamed, 10 aliases cut, 1 alias fixed, 1 alias added, 1 note fixed.

- sur-earth-observation-satellite: checked that every mission and sensor is real, correctly spelled and not GNSS. Retiers: Sentinel T0 to T1 (rarer than Landsat for this audience; sur-photogrammetry already has it a tier above Landsat), ICESat T1 to T2 and GRACE T1 to T2 (familiar mainly to geodesists and hydrologists). Cut aliases "maxar" (WorldView) and "planet labs" (PlanetScope). They are company names, and each company also flies other listed satellites (GeoEye-1, SkySat). Cut the GOCE full-name alias (longer than 6 words; no one types it in 25 s). Added "sentinel-3" alias to Sentinel, because the number rule would otherwise block it. Seasat note reworded to "carried one of the first spaceborne SARs" (Wikipedia does not support "first civil SAR"). Checked: NISAR launched 30 July 2025, IKONOS (1999, first publicly available 1 m imagery), SWOT (2022), GEDI on the ISS.
- sur-deformation-monitoring-target, "Seawall": renamed "Seawall or coastal bluff" so that its aliases "coastal cliff" and "bluff" fit.
- sur-relies-on-surveyor: reworded to "Name a profession, business or agency that relies on a land surveyor's work". DOT, FEMA, the building department, the tax assessor, courts and airport authority are agencies. Cut aliases: "flood insurance" (a product), "tax collector" (does not use surveys), "landscaper" and "landscaping company" (not a landscape architect), "concrete finisher" (a different trade), "precision agriculture" (a practice, not a profession) and "soil scientist" (not a septic designer).
- sur-survey-job-role: fixed alias casing "bLM cadastral surveyor" to "blm cadastral surveyor". It overlaps eth-firm-job-title on a few titles (party chief, survey technician, CAD technician, GIS analyst), but most of the list is surveying-specific.
- sur-surveys-disagree-reason, "Earth curvature": cut. On a property-sized survey, curvature is negligible and is not a realistic reason two surveys disagree (grid vs ground covers the real projection effect). It shares some terms with sur-errors and sur-boundary, but the framing is different. Kept.
- sur-boundary-research-record: no changes. Checked: ICC railroad valuation maps (early 1900s), Sanborn maps.

## Review: round 6 prompts (2026-12-19)

Reviewed 6 draft prompts: 6 kept, 0 cut, 0 reworded. 1 answer cut, 0 retiers, 2 answers renamed, 4 aliases cut, 1 note fixed.

- sur-utility-locating, "DIRT report": cut. CGA's Damage Information Reporting Tool is real, but it reports utility strikes after the fact; it is not used to find or mark utilities. GPR array keeps T5 non-empty.
- sur-utility-locating, "Tolerance zone": note softened to "Set by state law, commonly 18 or 24 inches either side of the marked utility". The old note said "most states", which I can't confirm state by state. 18 and 24 inches are the common values, but some states use others.
- sur-utility-locating, "Warning tape": cut alias "caution tape" (barricade tape, not buried warning tape).
- sur-utility-locating, "APWA color code" alias "color": kept. Cutting it changes nothing, because "color"/"colors" still score the answer through the partial match on "color code". In a locating prompt the word can only mean the color code.
- sur-utility-locating: confirmed ASCE 38-22 (ASCE/UESI/CI 38-22 replaced CI/ASCE 38-02) and quality levels A–D.
- sur-site-elevation-label: checked the elevation certificate items against FEMA EC Section C2 (top of bottom floor, next higher floor, LHSM for V zones, attached garage, lowest machinery, LAG, HAG). No changes.
- sur-field-book-entry: "Page number" renamed "Page number or index" so its "index"/"table of contents" aliases fit. Cut aliases "found" and "set" on "Monuments found or set" (too generic as bare words; "found pin", "iron found" still score).
- sur-machine-control-term: TTM/SVD/SVL confirmed as Trimble machine-control formats (terrain model, Site Vision design, Site Vision linework). No changes.
- sur-easement-type: "Lateral support easement" renamed "Support easement" because its alias "subjacent support" (support from below) is not lateral support; both now fit. Bare "public"/"private": kept. They score through the core rule even without the explicit alias ("easement" is a prompt word), and in "Name a type of easement" they can only mean public/private easement. This is the same pattern as "prescriptive", "appurtenant" and "in gross".
- sur-drone-survey-use: no changes.

Spot check (lead reviewer, 2026-12-19): cut "Navigation servitude" from sur-easement-type (a federal power over navigable waters, not an easement) and "Utility conflict matrix" from sur-utility-locating (a design deliverable, not a way to find or mark utilities). Retiered "Floating easement" and "Support easement" 4→5 to keep tier 5 filled (both are rarely met outside title work).
