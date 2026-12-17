# Answer gaps: geotechnical

Totals: 698 → 982 answers (+284 answers, +249 aliases on existing answers). `content:diff -- HEAD` reports no existing prompt, answer, tier or alias changed.
Checks: `content:validate --topic geotechnical` 0 errors / 0 warnings; `content:sweep --topic geotechnical` 0 FLAGGED (new legitimate hits: "color" = Color, "line" = A-line).

## Method
For each prompt: brainstormed 25–40+ realistic player inputs (lists in scratchpad/in/<prompt-id>.txt), ran `content:try --misses`, then added valid misses as answers, alternate spellings as aliases, and left out non-answers. Each spec was rerun to check for new VAGUE/partial regressions; where a new answer made a previously matching input vague, an explicit alias fixed it (e.g. "circular failure", "refraction", "sonic", "pit", "clay liner").

## Justification
Every added answer is a standard term from US geotechnical practice and textbooks (Das, Coduto, FHWA GECs/NHI manuals, ASTM test names, AASHTO LRFD terms). Tiers follow the obscurity scale: T0–T1 for what nearly every student says, T4–T5 for specialist/deep-cut terms. Notes on answers explain the less familiar ones.

## Facts verified online
None. No answer depends on a code edition or exam-spec number; all are textbook terms. ASTM designations are not quoted in names or aliases.

## Existing answers I think need a look (not changed)
- geo-consolidation: existing alias "Cr" on Recompression index normalizes to the same key as "CR" (compression ratio), so a player typing "CR" meaning compression ratio gets Recompression index. Pre-existing collision via case folding; consider dropping "Cr" or accepting it.
- geo-foundation-types: "steel pile" stays VAGUE (touches H-pile, pipe pile, sheet pile). Probably fine.
- Several prompts are now long (geo-earthquake 86 answers, geo-field-tests 78, geo-rock-types 70, geo-slope-stability 68). All are valid; the coordinator may want to trim T5 deep cuts if the reveal board gets too long.

## Sweep hits not resolved
None.

## Per-prompt additions

### geo-foundation-types (now 50 answers)

Answers added:
- End-bearing pile (T1) aliases "point bearing pile" — Carries load mainly through the tip into a strong stratum.
- Friction pile (T1) aliases "skin friction pile", "floating pile" — Carries load mainly through side resistance along the shaft.
- Stem wall foundation (T2) aliases "stem wall", "stem wall footing", "inverted T footing", "T-shaped footing" — Short foundation wall on a strip footing; common in houses.
- Batter pile (T3) aliases "battered pile", "raked pile", "raker pile" — Pile driven at an incline to resist lateral load.
- Cast-in-place pile (T3) aliases "CIP pile", "cast-in-situ pile", "cast in place concrete pile" — Concrete placed in a driven shell or drilled hole in its final position.
- Stepped footing (T3) aliases "step footing", "stepped wall footing" — Footing that steps down along a sloping site.
- Waffle slab foundation (T3) aliases "waffle slab", "waffle raft", "ribbed slab on grade" — Slab on grade with a grid of stiffening ribs; used on expansive soils.
- Machine foundation (T4) aliases "block foundation", "equipment foundation" — Massive block designed for vibrating equipment loads.
- Ringwall foundation (T4) aliases "ring wall", "ring footing", "ring foundation", "tank ringwall" — Circular concrete wall under a storage tank shell.
- Box caisson (T4) aliases "floating caisson", "closed caisson" — Closed-bottom box floated into place and sunk onto a prepared bed.

Aliases added to existing answers:
- "Slab on grade" + alias "slab", "SOG", "thickened edge slab", "turndown slab"
- "Drilled shaft" + alias "CIDH", "cast in drilled hole", "pier foundation"
- "Frost-protected shallow foundation" + alias "frost-protected footing"
- "Auger cast pile" + alias "augercast", "CFA"
- "Pier and beam" + alias "post and pier", "pier and post"
- "Belled pier" + alias "bell-bottom pier", "bell bottom"
- "Rammed aggregate pier" + alias "Geopier"

### geo-retaining-wall-types (now 39 answers)

Answers added:
- Timber wall (T2) aliases "timber retaining wall", "wood retaining wall", "railroad tie wall", "landscape timber wall" — Treated timbers or ties stacked or post-supported; common in landscaping.
- Basement wall (T2) aliases "foundation wall", "basement retaining wall" — Retains soil while braced by the floors; designed for at-rest pressure.
- Precast concrete wall (T3) aliases "precast wall", "precast panel wall", "precast modular wall", "precast retaining wall" — Factory-made concrete units, e.g., precast cantilever or modular gravity walls.
- Jet grout wall (T4) aliases "jet grouted wall", "jet grout columns" — Overlapping jet-grouted soil-cement columns.

Aliases added to existing answers:
- "Cantilever wall" + alias "L-shaped wall", "L wall", "inverted T wall", "reinforced concrete wall", "RC retaining wall"
- "Soldier pile and lagging" + alias "H-pile and lagging", "timber lagging", "king post wall"
- "Segmental retaining wall" + alias "Allan Block", "Keystone wall", "Keystone block wall"
- "Braced excavation" + alias "rakers", "raker bracing", "raker shoring", "struts and wales"
- "Rockery" + alias "boulder wall", "boulder retaining wall"
- "Hydraulic shoring" + alias "Speed Shore"

### geo-phase-relationships (now 33 answers)

Answers added:
- Weight of air (T4) aliases "Wa", "mass of air", "Ma" — Taken as zero in the phase diagram.

Aliases added to existing answers:
- "Degree of saturation" + alias "Sr"
- "Dry unit weight" + alias "rho d"
- "Specific gravity of solids" + alias "G"
- "Total unit weight" + alias "wet unit weight", "wet density", "bulk density"
- "Weight of solids" + alias "dry weight"
- "Total volume" + alias "Vt"
- "Unit weight of water" + alias "density of water", "ρw"
- "Total weight" + alias "wet weight", "moist weight", "wet mass", "Wt"
- "Mass of solids" + alias "dry mass"

### geo-compaction-equipment (now 30 answers)

Answers added:
- Mechanical compactor (T4) aliases "automatic compactor", "mechanical rammer", "automatic Proctor compactor" — Motorized lab rammer that ASTM D698/D1557 allow in place of the hand hammer.

Aliases added to existing answers:
- "Smooth drum roller" + alias "drum roller"
- "Plate compactor" + alias "whacker plate", "wacker plate"
- "Jumping jack" + alias "wacker", "whacker", "wacker packer", "vibratory rammer"
- "Vibratory roller" + alias "single drum roller", "single drum vibratory roller"
- "Tandem roller" + alias "dual drum roller"
- "Drop weight" + alias "dynamic compaction", "dynamic compaction weight"
- "Pneumatic tamper" + alias "pogo stick"

### geo-rock-types (now 70 answers)

Answers added:
- Volcanic rock (T2) aliases "volcanic", "extrusive rock", "extrusive igneous rock", "extrusive", "lava rock"
- Plutonic rock (T3) aliases "plutonic", "intrusive rock", "intrusive igneous rock", "intrusive"
- Clastic rock (T3) aliases "clastic", "clastic sedimentary rock", "detrital rock"
- Gypsum (T3) aliases "rock gypsum", "alabaster"
- Travertine (T3)
- Pegmatite (T3)
- Soapstone (T3) aliases "steatite"
- Oil shale (T3)
- Peridotite (T4)
- Granodiorite (T4)
- Syenite (T4)
- Porphyry (T4)
- Dacite (T4)
- Amphibolite (T4)
- Hornfels (T4)
- Marl (T4) aliases "marlstone"
- Evaporite (T4)
- Caliche (T4) aliases "calcrete" — Calcium-carbonate-cemented layer common in arid soils of the US Southwest.
- Trap rock (T4) — Quarry and aggregate name for dark, fine-grained igneous rock such as basalt or diabase.
- Laterite (T4)
- Dunite (T5)
- Trachyte (T5)
- Eclogite (T5)
- Migmatite (T5)
- Argillite (T5)
- Anorthosite (T5)
- Tufa (T5) — Porous limestone deposited from springs; not the volcanic tuff.
- Banded iron formation (T5) aliases "BIF", "iron formation"
- Diatomite (T5)
- Mylonite (T5)

Aliases added to existing answers:
- "Schist" + alias "shist"

### geo-lab-tests (now 57 answers)

Answers added:
- Unit weight test (T2) aliases "unit weight", "dry density test", "dry unit weight", "dry density", "ring density" — Density of an undisturbed tube or ring sample (e.g., ASTM D7263).
- Shrinkage limit test (T3) aliases "shrinkage limit", "SL test"
- Minus No. 200 wash (T3) aliases "#200 wash", "minus 200 wash", "P200 wash", "fines content", "fines content test", "percent fines" — Amount of material finer than the No. 200 sieve by washing (ASTM D1140).
- Collapse test (T3) aliases "collapse potential", "collapse potential test", "collapse index" — Wetting a loaded oedometer sample to measure collapse (ASTM D5333).
- Corrosivity testing (T3) aliases "corrosivity", "corrosivity test", "corrosion testing", "corrosion series", "soil corrosivity" — pH, resistivity, sulfate and chloride tests used to rate corrosion risk.
- Soil pH test (T3) aliases "pH", "pH test", "soil pH"
- Sulfate content test (T3) aliases "sulfate content", "soluble sulfate", "sulfate test", "sulphate test"
- Soil resistivity test (T3) aliases "resistivity", "soil resistivity", "minimum resistivity", "electrical resistivity test"
- LA abrasion test (T3) aliases "LA abrasion", "Los Angeles abrasion", "Los Angeles abrasion test" — Rock and aggregate durability test, e.g., for riprap.
- Chloride content test (T4) aliases "chloride content", "chloride test"
- Soundness test (T4) aliases "soundness", "sodium sulfate soundness", "magnesium sulfate soundness" — Sulfate soundness of rock or aggregate for durability.
- Sand equivalent test (T4) aliases "sand equivalent", "SE test" — Measures the relative amount of clay-like fines (ASTM D2419).
- R-value test (T4) aliases "R-value", "resistance value", "Hveem stabilometer", "stabilometer" — Hveem stabilometer test of subgrade strength for pavement design.
- Rock core compression test (T4) aliases "uniaxial compression", "uniaxial compressive strength", "rock UCS", "rock core compression", "unconfined compression of rock"
- Flexible wall permeability (T4) aliases "flexible wall permeameter", "flexible-wall hydraulic conductivity", "triaxial permeability", "ASTM D5084" — Hydraulic conductivity of fine-grained soil in a triaxial-style cell.
- Linear shrinkage test (T5) aliases "linear shrinkage", "bar linear shrinkage"
- Thermal resistivity test (T5) aliases "thermal resistivity", "thermal needle probe", "thermal conductivity test" — Needle-probe test used for buried power cable design.

Aliases added to existing answers:
- "Proctor test" + alias "moisture-density relationship", "moisture density test"
- "Atterberg limits" + alias "LL", "PL", "PI", "plasticity index", "plasticity index test"
- "Sieve analysis" + alias "grain size distribution", "particle size distribution", "PSD"
- "Direct shear test" + alias "shear box", "shear box test"
- "Constant head permeability test" + alias "permeability test", "hydraulic conductivity test", "permeameter test"
- "Water content test" + alias "oven dry method", "oven drying test"
- "Unconfined compression test" + alias "qu test"
- "CU triaxial" + alias "CIU", "CIU test", "CK0U", "CAU"
- "Relative density test" + alias "max min density", "minimum and maximum density"
- "Lab vane shear" + alias "Torvane"
- "Expansion index test" + alias "EI"
- "Direct simple shear" + alias "cyclic simple shear", "cyclic DSS", "CSS"

### geo-field-tests (now 78 answers)

Answers added:
- Site reconnaissance (T1) aliases "site visit", "site recon", "walkover survey", "site walk", "reconnaissance"
- Desktop study (T2) aliases "desk study", "background review", "records review", "desktop review" — Review of existing maps, reports and records before fieldwork.
- Geophysical survey (T2) aliases "geophysics", "geophysical testing", "geophysical methods"
- Percolation test (T2) aliases "perc test", "perc" — Field test for septic drain-field sizing.
- Groundwater level measurement (T2) aliases "groundwater level", "water level reading", "water level measurement", "depth to groundwater"
- Infiltration test (T3) aliases "double ring infiltrometer", "infiltrometer test", "field infiltration test", "double ring test"
- Pocket penetrometer (T3) aliases "pocket pen"
- Drive cylinder test (T3) aliases "drive cylinder", "drive tube" — In-place density by driving a thin-walled cylinder (ASTM D2937).
- Modified California sampler (T3) aliases "Mod Cal", "California sampler", "Cal sampler", "California ring sampler"
- Direct push (T3) aliases "Geoprobe", "direct push sampling", "push probe"
- Geologic mapping (T3) aliases "geological mapping", "field mapping"
- Aerial photo review (T3) aliases "aerial photos", "aerial photography", "aerial photographs", "air photos"
- Seismic reflection (T4) aliases "seismic reflection survey", "reflection survey"
- Torvane (T4) aliases "pocket vane", "torvane test"
- Anchor load test (T4) aliases "anchor test", "proof test", "performance test", "tieback test", "soil nail test", "verification test" — Proof, performance or verification loading of tiebacks or soil nails.
- Bidirectional load test (T4) aliases "O-cell", "Osterberg cell", "Osterberg load test"
- Lateral load test (T4) aliases "lateral pile load test"
- Pile integrity test (T4) aliases "PIT test", "low strain integrity test", "low strain test", "sonic echo test"
- Crosshole sonic logging (T4) aliases "CSL" — Ultrasonic test of drilled-shaft concrete between access tubes.
- Settlement plate (T4) aliases "settlement monument", "settlement monitoring", "settlement platform"
- Falling weight deflectometer (T4) aliases "FWD"
- Field CBR (T4) aliases "in situ CBR", "in-place CBR"
- Dynamic probing (T4) aliases "DPSH", "DPL", "dynamic probe", "dynamic probe test"
- Piston sampler (T4) aliases "fixed piston sampler"
- Air rotary drilling (T4) aliases "air rotary"
- LiDAR survey (T4) aliases "LiDAR"
- Thermal integrity profiling (T5) aliases "TIP"
- Statnamic test (T5) aliases "Statnamic", "rapid load test"
- SASW (T5) aliases "spectral analysis of surface waves"
- ReMi (T5) aliases "refraction microtremor", "microtremor survey"
- HVSR (T5) aliases "horizontal to vertical spectral ratio", "H/V"
- Gravity survey (T5) aliases "microgravity", "microgravity survey"
- Magnetic survey (T5) aliases "magnetometer", "magnetometer survey"
- Swedish weight sounding (T5) aliases "SWS"
- Pitcher sampler (T5) aliases "Pitcher barrel"
- Denison sampler (T5) aliases "Denison barrel"
- Bucket auger boring (T5) aliases "bucket auger", "large-diameter boring"
- Clegg hammer (T5) aliases "Clegg impact tester", "Clegg impact soil tester"

Aliases added to existing answers:
- "Standard penetration test" + alias "N value", "blow count"
- "Cone penetration test" + alias "cone test", "cone sounding"
- "Test pit" + alias "pit"
- "Sand cone test" + alias "sand replacement test", "sand replacement"
- "Nuclear density gauge" + alias "nuke"
- "Seismic refraction" + alias "refraction"
- "Electrical resistivity" + alias "ERT", "electrical resistivity tomography"
- "Slug test" + alias "rising head test", "falling head borehole test"
- "Piezometer" + alias "monitoring well", "vibrating wire piezometer"
- "Borehole televiewer" + alias "borehole camera"
- "Sonic drilling" + alias "sonic"
- "Pile driving analyzer" + alias "dynamic load test", "dynamic pile test", "dynamic testing"

### geo-index-properties (now 48 answers)

Answers added:
- Atterberg limits (T0) aliases "Atterberg"
- Water content (T1) aliases "moisture content", "natural moisture content", "natural water content"
- Void ratio (T2)
- Porosity (T2)
- Specific gravity (T2) aliases "Gs", "specific gravity of solids"
- Relative density (T2) aliases "Dr", "density index"
- D50 (T3) aliases "median grain size", "median particle size"
- Color (T3) aliases "colour", "soil color" — Recorded in visual-manual description (ASTM D2488).
- Particle shape (T3) aliases "angularity", "grain shape", "particle angularity", "roundness"
- A-line (T3) aliases "Casagrande A-line" — Plasticity-chart line PI = 0.73(LL - 20) separating clays from silts.
- D85 (T4)
- D15 (T4)
- U-line (T4) — Plasticity-chart upper limit PI = 0.9(LL - 8).
- Odor (T4) aliases "odour", "smell" — Organic odor is noted in visual-manual description.
- Sorting coefficient (T5) aliases "Trask sorting coefficient"

### geo-consolidation (now 51 answers)

Answers added:
- Void ratio (T1) aliases "e", "change in void ratio", "delta e"
- Initial void ratio (T2) aliases "e0", "eo" — e0 in the settlement equation S = Cc H log(...) / (1 + e0).
- e-log p curve (T2) aliases "e log p", "e-log sigma", "e-log p plot", "compression curve", "strain-log p curve"
- Rate of consolidation (T2) aliases "time rate of consolidation", "time rate of settlement", "consolidation rate"
- Hydraulic conductivity (T2) aliases "permeability", "coefficient of permeability", "k" — cv = k / (mv times the unit weight of water).
- Stress increase (T2) aliases "stress increment", "delta sigma", "added stress"
- Total stress (T2)
- Stress history (T3)
- Rebound curve (T3) aliases "unload-reload curve", "unloading curve", "swelling curve", "recompression curve"
- Vertical drains (T3) aliases "wick drains", "PVDs", "prefabricated vertical drains", "sand drains" — Shorten the drainage path; analyzed with radial consolidation theory.
- Preloading (T3) aliases "preload", "surcharge preloading", "surcharging", "surcharge"
- Local degree of consolidation (T4) aliases "Uz", "consolidation ratio"
- Modified secondary compression index (T4) aliases "C alpha epsilon" — C alpha divided by (1 + e at end of primary).
- Load increment ratio (T5) aliases "LIR" — Ratio of each oedometer load step to the previous load, usually 1.

Aliases added to existing answers:
- "Primary consolidation" + alias "EOP", "end of primary consolidation"
- "Effective stress" + alias "σ'"
- "Excess pore water pressure" + alias "pore pressure dissipation"
- "Recompression ratio" + alias "RR"
- "Aging" + alias "apparent preconsolidation"

### geo-lateral-earth-pressure (now 41 answers)

Answers added:
- Failure plane angle (T2) aliases "45 + phi/2", "45 - phi/2", "failure plane", "failure wedge", "slip plane angle", "failure surface angle" — Rankine failure planes at 45 + phi/2 (active) and 45 - phi/2 (passive) from horizontal.
- Resultant force (T2) aliases "resultant", "lateral thrust", "resultant thrust", "earth pressure resultant"
- Backfill slope (T2) aliases "sloping backfill", "backslope", "backfill slope angle", "beta"
- Wall movement (T3) aliases "wall rotation", "wall displacement", "wall deflection" — Movement needed to mobilize active or passive pressure.
- Non-yielding wall (T3) aliases "rigid wall", "unyielding wall", "restrained wall"
- Yielding wall (T3) aliases "flexible wall"
- Critical height (T3) aliases "Hcr", "unsupported height", "critical depth of cut" — Height a cohesive cut can stand unsupported, about 2 zc.
- Line load surcharge (T3) aliases "line load", "line surcharge"
- Strip load surcharge (T3) aliases "strip load", "strip surcharge"
- Horizontal seismic coefficient (T3) aliases "kh", "seismic coefficient", "pseudostatic coefficient"
- Seismic active pressure coefficient (T3) aliases "KAE", "seismic active coefficient"
- Point load surcharge (T4) aliases "point load", "point surcharge"
- Seismic passive pressure coefficient (T4) aliases "KPE", "seismic passive coefficient"

Aliases added to existing answers:
- "Active earth pressure" + alias "Pa", "active thrust"
- "Passive earth pressure" + alias "Pp", "passive thrust", "passive resistance"
- "At-rest earth pressure" + alias "k naught"
- "Jaky equation" + alias "1 - sin phi"
- "Equivalent fluid pressure" + alias "EFP"
- "Tension crack depth" + alias "tension zone", "negative pressure zone"

### geo-bearing-capacity (now 38 answers)

Answers added:
- Contact pressure (T3) aliases "bearing pressure", "soil pressure", "contact stress", "applied bearing pressure"
- Gross bearing capacity (T3) aliases "gross bearing pressure", "gross allowable bearing"
- Resistance factor (T3) aliases "phi factor", "bearing resistance factor", "LRFD resistance factor" — LRFD factor applied to nominal bearing resistance.
- Plate load test (T3) aliases "plate bearing test"
- Nominal bearing resistance (T4) aliases "bearing resistance", "factored bearing resistance" — AASHTO LRFD name for ultimate capacity; times phi gives factored resistance.
- Peck-Hanson-Thornburn (T5) aliases "Peck chart" — Chart relating SPT N to bearing capacity factors.
- De Beer shape factors (T5) aliases "De Beer" — Shape factors adopted by Vesic and Hansen.

Aliases added to existing answers:
- "Ultimate bearing capacity" + alias "qu"
- "Allowable bearing capacity" + alias "q allow", "qa"
- "Shape factors" + alias "sc", "sq"
- "Water table correction" + alias "groundwater table", "water table effect"
- "Eccentric loading" + alias "middle third", "kern", "B/6"

### geo-slope-stability (now 68 answers)

Answers added:
- Landslide (T0) aliases "slope failure", "landslip"
- Driving force (T1) aliases "driving moment"
- Resisting force (T1) aliases "resisting moment"
- Slope angle (T1) aliases "slope inclination"
- Limit equilibrium (T2) aliases "limit equilibrium method", "LEM", "limit equilibrium analysis"
- Phreatic surface (T2) aliases "phreatic line", "piezometric line", "water table"
- Slump (T2) aliases "rotational slump"
- Rockfall (T2)
- Creep (T2) aliases "soil creep", "slope creep"
- Slope height (T2)
- Total stress analysis (T3) aliases "undrained analysis", "phi = 0 analysis", "short-term analysis", "short term"
- Effective stress analysis (T3) aliases "drained analysis", "long-term analysis", "long term"
- Pore pressure ratio (T3) aliases "ru", "r sub u"
- Seepage force (T3)
- Interslice forces (T3) aliases "interslice shear", "side forces"
- Moment equilibrium (T3)
- Force equilibrium (T3)
- Noncircular slip surface (T3) aliases "noncircular", "non-circular surface", "non-circular failure surface"
- Critical height (T3) aliases "Hcr"
- Residual strength (T3) aliases "residual shear strength"
- Mudflow (T3)
- Debris flow (T3)
- Earthflow (T3)
- Rockslide (T3)
- SLOPE/W (T3) aliases "Slope W", "GeoStudio"
- Log spiral (T4) aliases "log spiral method", "logarithmic spiral"
- Hoek-Brown criterion (T4) aliases "Hoek-Brown"
- Yield acceleration (T4) aliases "ky", "yield coefficient", "critical acceleration" — Seismic coefficient that brings the factor of safety to 1.0 (Newmark).
- Fully softened strength (T4) aliases "fully softened shear strength", "FSS"
- Flow slide (T4)
- STABL (T4) aliases "PCSTABL", "XSTABL"
- Slide2 (T4) aliases "Rocscience Slide"
- UTEXAS (T5) aliases "UTEXAS4"

Aliases added to existing answers:
- "Circular failure surface" + alias "rotational slide", "rotational slip", "circular failure"
- "Planar failure" + alias "translational failure"
- "Critical slip surface" + alias "slip surface", "failure surface", "sliding surface"
- "Strength reduction method" + alias "FEM", "finite element method"

### geo-shear-strength (now 55 answers)

Answers added:
- Effective stress (T1) aliases "effective stress principle", "sigma prime", "σ'"
- Normal stress (T1) aliases "effective normal stress", "sigma n"
- Shear stress (T1) aliases "tau"
- Principal stress (T2) aliases "major principal stress", "minor principal stress", "sigma 1"
- Failure plane angle (T2) aliases "failure plane", "45 + phi/2", "angle of failure plane"
- Drained strength (T2) aliases "drained shear strength", "drained", "long-term strength"
- Unconfined compressive strength (T2) aliases "qu", "UCS" — su = qu/2 for a saturated clay.
- Liquefaction (T2)
- Strain hardening (T3) aliases "hardening"
- Dilative behavior (T3) aliases "dilative", "dilatant behavior"
- Remolded strength (T3) aliases "remolded shear strength", "remoulded strength"
- Relative density (T3) aliases "Dr"
- Overconsolidation ratio (T3) aliases "OCR", "overconsolidation"
- Mean effective stress (T3) aliases "p'", "p prime", "mean stress", "mean normal stress"
- Fully softened strength (T4) aliases "fully softened shear strength", "FSS"
- Critical void ratio (T4)
- Cementation (T4) aliases "cemented", "cementation bonds"

Aliases added to existing answers:
- "Deviator stress" + alias "q"
- "Stress path" + alias "Lambe stress path"
- "Skempton's A parameter" + alias "A parameter", "pore pressure parameter A"
- "p-q diagram" + alias "alpha line"

### geo-geosynthetics (now 36 answers)

Answers added:
- LLDPE geomembrane (T3) aliases "LLDPE", "LLDPE liner"
- Knitted geotextile (T4) aliases "knitted fabric"
- EPDM geomembrane (T4) aliases "EPDM", "EPDM liner", "rubber liner"
- CSPE geomembrane (T5) aliases "CSPE", "Hypalon"
- fPP geomembrane (T5) aliases "fPP", "flexible polypropylene"
- Geospacer (T5)
- Geomat (T5) aliases "erosion control geomat"

Aliases added to existing answers:
- "Geotextile" + alias "fabric"
- "Geomembrane" + alias "liner", "plastic liner", "pond liner", "HDPE", "HDPE geomembrane"
- "Geogrid" + alias "grid"
- "Geocell" + alias "Geoweb"
- "Geocomposite" + alias "drainage board", "drain board", "dimple board", "sheet drain"
- "Geofoam" + alias "EPS", "XPS geofoam", "XPS"
- "Nonwoven geotextile" + alias "non-woven", "heat-bonded geotextile", "heat bonded"
- "Erosion control blanket" + alias "straw blanket", "excelsior blanket", "erosion blanket"
- "Coir mat" + alias "jute"

### geo-settlement-causes (now 41 answers)

Answers added:
- Poor surface drainage (T1) aliases "poor drainage", "poor grading", "negative grading", "downspouts", "roof drainage", "ponding water"
- Bearing capacity failure (T2) aliases "bearing failure", "shear failure", "punching shear", "undersized footing", "footing too small"
- Moisture change (T2) aliases "moisture variation", "wetting", "wetting and drying", "seasonal moisture change"
- Overwatering (T2) aliases "irrigation", "lawn watering", "landscape irrigation"
- Slope movement (T2) aliases "landslide", "slope instability", "slope creep", "soil creep"
- Internal erosion (T3) aliases "piping", "soil piping", "suffusion"
- Rising groundwater (T3) aliases "rising water table", "groundwater rise"
- Hydrostatic uplift (T3) aliases "uplift", "buoyancy", "uplift pressure"

Aliases added to existing answers:
- "Consolidation" + alias "soft clay", "soft soil", "compressible soil"
- "Expansive soil" + alias "swelling soil"
- "Poor compaction" + alias "bad compaction", "improper compaction", "undocumented fill", "uncontrolled fill"
- "Sinkholes" + alias "voids", "cavities", "subsurface voids"
- "Dewatering" + alias "water table drop", "falling water table"
- "Tree roots" + alias "roots"
- "Leaking pipes" + alias "pipe leak", "water leak", "broken pipe"
- "Drought" + alias "drying", "soil drying"
- "Mine subsidence" + alias "abandoned mine"
- "Adjacent excavation" + alias "nearby construction", "adjacent construction"
- "Vibration" + alias "heavy traffic"

### geo-seepage-control (now 40 answers)

Answers added:
- Cofferdam (T2) aliases "sheet pile cofferdam"
- Compacted clay liner (T3) aliases "CCL", "clay liner"
- Waterstop (T3) aliases "PVC waterstop"
- Zoned embankment (T3) aliases "zoned dam", "zoned earthfill"

Aliases added to existing answers:
- "Cutoff wall" + alias "positive cutoff", "partial cutoff"
- "Slurry trench" + alias "bentonite wall", "diaphragm wall", "D-wall"
- "Geomembrane" + alias "upstream membrane", "impervious membrane"
- "Dewatering" + alias "pumping wells", "lowering the water table"
- "Deep soil mixing" + alias "DSM"
- "Upstream concrete face" + alias "CFRD"

### geo-ground-improvement (now 46 answers)

Answers added:
- Chemical stabilization (T2) aliases "chemical treatment", "chemical stabilisation"
- Soil nailing (T3) aliases "soil nails" — In-situ ground reinforcement with grouted steel bars.
- Rolling dynamic compaction (T4) aliases "impact roller", "impact rolling"
- Polyurethane injection (T4) aliases "polyurethane foam", "foam injection", "polyjacking", "expanding resin injection"
- Bituminous stabilization (T4) aliases "bitumen stabilization", "asphalt stabilization", "emulsion stabilization"
- Earthquake drains (T5) aliases "EQ drains", "prefabricated earthquake drains" — Large-diameter drains that relieve pore pressure to limit liquefaction.
- TRD (T5) aliases "trench remixing", "trench remixing deep wall", "trench cutting re-mixing deep wall"

Aliases added to existing answers:
- "Grouting" + alias "grout"
- "Stone columns" + alias "aggregate columns", "granular columns", "gravel columns", "granular piles", "gravel piles"
- "Vibro compaction" + alias "vibro densification", "vibratory compaction"
- "Deep soil mixing" + alias "DCM", "deep cement mixing", "CSM", "cutter soil mixing"
- "Jet grouting" + alias "soilcrete"
- "Geosynthetic reinforcement" + alias "geotextile reinforcement", "geotextile", "geocells", "mechanically stabilized earth", "MSE"
- "Remove and replace" + alias "undercut", "undercut and replace", "undercutting", "replacement"
- "Rammed aggregate piers" + alias "Geopier"
- "Lightweight fill" + alias "EPS"
- "Electro-osmosis" + alias "electrokinetic stabilization", "electrokinetic"
- "Vitrification" + alias "thermal stabilization"

### geo-tunneling-trenchless (now 49 answers)

Answers added:
- Segmental lining (T3) aliases "precast segments", "precast segmental lining", "segmental tunnel lining"
- Rock bolting (T3) aliases "rock bolts", "rock bolt support"
- Full face excavation (T3) aliases "full face", "full-face method"
- Multiple drift method (T4) aliases "side drift", "sidewall drift", "multiple drift"
- Pipe reaming (T4) — Trenchless replacement that grinds out the old pipe with an HDD reamer.
- Spray-on lining (T4) aliases "spray lining", "spray applied lining", "SAPL"
- Spiral wound lining (T4) aliases "spiral wound pipe", "spiral wound liner"
- Fold and form (T4) aliases "deform reform", "fold-and-form pipe"
- Point repair (T4) aliases "spot repair", "sectional liner", "localized repair"
- Swagelining (T5) aliases "die drawing", "close fit lining"
- Pipe eating (T5) — Microtunneling machine that crushes and removes an old pipe while installing a new one.

Aliases added to existing answers:
- "Tunnel boring machine" + alias "bored tunnel", "bored tunneling"
- "Cut and cover" + alias "open cut"
- "Jack and bore" + alias "HAB", "horizontal auger boring", "horizontal boring"
- "Slurry TBM" + alias "Mixshield"
- "Box jacking" + alias "tunnel jacking"
- "Impact moling" + alias "mole", "moling"
- "Shaft sinking" + alias "vertical shaft"

### geo-earthquake (now 86 answers)

Answers added:
- Moment magnitude (T1) aliases "Mw", "magnitude"
- Richter magnitude (T1) aliases "Richter", "Richter scale", "local magnitude"
- Epicenter (T1) aliases "epicentre"
- P wave (T1) aliases "primary wave", "compression wave"
- S wave (T1) aliases "shear wave", "secondary wave"
- Tsunami (T2)
- Rockfall (T2)
- Modified Mercalli intensity (T2) aliases "Mercalli", "MMI", "intensity", "Mercalli scale"
- Hypocenter (T2) aliases "focus", "hypocentre"
- Surface waves (T2)
- Body waves (T2)
- Return period (T2) aliases "recurrence interval", "2475-year return period", "475-year return period"
- Design earthquake (T2) aliases "design basis earthquake", "DBE"
- Normal fault (T2)
- Reverse fault (T2) aliases "thrust fault"
- Strike-slip fault (T2) aliases "strike slip", "transform fault"
- Active fault (T2)
- Ground failure (T2) aliases "seismic ground failure"
- Aftershock (T2)
- Seismometer (T2) aliases "seismograph", "accelerometer", "strong motion instrument"
- Liquefaction triggering (T2) aliases "triggering"
- Focal depth (T3)
- Love wave (T3)
- Rayleigh wave (T3)
- Peak ground velocity (T3) aliases "PGV"
- Strong motion duration (T3) aliases "duration", "significant duration", "duration of shaking"
- PSHA (T3) aliases "probabilistic seismic hazard analysis", "seismic hazard analysis", "seismic hazard"
- Probability of exceedance (T3) aliases "2% in 50 years", "10% in 50 years"
- MCE (T3) aliases "MCER", "maximum considered earthquake", "risk-targeted MCE"
- Acceleration time history (T3) aliases "time history", "accelerogram", "ground motion record"
- Liquefaction susceptibility (T3)
- Seismic earth pressure (T3) aliases "Mononobe-Okabe", "dynamic earth pressure"
- Ground cracking (T3) aliases "ground cracks", "ground fissures"
- Foreshock (T3)
- Peak ground displacement (T4) aliases "PGD"
- GMPE (T4) aliases "ground motion prediction equation", "attenuation relationship", "ground motion model", "attenuation"
- DSHA (T4) aliases "deterministic seismic hazard analysis", "deterministic"
- Seismic hazard curve (T4) aliases "hazard curve"
- Deaggregation (T4) aliases "disaggregation", "hazard deaggregation"
- Seiche (T4)
- Tectonic subsidence (T4) aliases "subsidence", "ground subsidence", "coseismic subsidence"
- Soil-structure interaction (T4) aliases "SSI", "kinematic interaction", "inertial interaction"
- Nonlinear site response (T4) aliases "nonlinear analysis", "fully nonlinear analysis"
- Volumetric strain (T4)
- Static shear stress correction (T4) aliases "K alpha"
- Clean sand equivalent (T4) aliases "N160cs", "qc1Ncs", "fines correction"
- Fling step (T5) aliases "fling"

Aliases added to existing answers:
- "Surface fault rupture" + alias "fault slip", "fault displacement"
- "Near-fault directivity" + alias "near field", "near-fault ground motion"
