# Answer gaps: hydrology-water-resources

Totals: 666 → 1302 answers (+636 answers, +122 aliases on existing answers). `content:diff -- HEAD` reports no existing prompt, answer, tier or alias changed.
Checks: `content:validate --topic hydrology-water-resources` 0 errors / 0 warnings; `content:sweep --topic hydrology-water-resources` 0 FLAGGED.

## Method
Same as the other topics: brainstormed inputs per prompt (scratchpad/in/), `content:try --misses`, add / alias / leave out, recheck for regressions (e.g. "Zone AO", "Zone AH", "Zone AR" used to fuzzy-match "Zone AE"; they are now their own answers. "Muskingum K/X" and "kinematic" became vague after additions and got explicit aliases).

## Justification
Answers are standard US hydrology / water-resources terms (Chow-Maidment-Mays, McCuen, NRCS NEH and TR-55, USGS Bulletin 17C terms, FEMA NFIP mapping terms, USBR Design of Small Dams for spillway/outlet features, state ESC manuals, USDM/NDMC drought index lists, USACE HEC and USGS software lists). Software answers are real, named hydrology/hydraulics/groundwater/water-quality programs.

## Facts verified online
None. The FEMA zone names and NFIP terms added are definitional (no edition numbers); Bulletin 17B/17C and NOAA Atlas 14 are named only, without date claims beyond existing notes.

## Decisions for the coordinator
- Near-duplicate guard: my first pass at hyd-flood-frequency-floodplain pushed its overlap with cod-fema-flood-zone-term to 56% (validator error in content.test.ts). I removed 8 of my FEMA-regulatory additions (Zone B, Zone C, Zone A99, LiMWA, Risk Rating 2.0, Coastal Barrier Resources System, Floodplain administrator, Community Rating System). Overlap is now 23/55 = 42%. Those answers already live in cod-fema-flood-zone-term.
- Left out because of sweep words, needing an allow-list decision if wanted: "Public trust doctrine" (hyd-water-rights; "public" is a sweep word), "Place of use" (hyd-water-rights; "place" partial-matched it). Both are legitimate water-law answers.
- Removed my own "Pearson Type III" and "Probability paper" (flood frequency) because sweep words "person" and "paper" partial-matched them. "Contingent drought" removed because "drought contingency plan" partial-matched it.
- Cross-prompt overlap within hydrology (all under 50%): runoff-methods now shares Snyder/Clark/NRCS dimensionless/IUH/GIUH/Espey/Delmarva unit hydrographs with hydrograph-terms, and HEC-1/HSPF/SWAT/TOPMODEL/Sacramento with modeling-software.
- Generic-word aliases added on purpose because the word is the answer in that prompt: "area", "slope", "shape", "elevation" (watershed characteristics), "volume" (hydrograph terms), "storage" (pond components), "vegetation" (ESC and pond components), "head" (groundwater). Review if any feel too generous.
- Long prompts now: hyd-modeling-software 121, hyd-sediment-transport 107, hyd-flood-frequency-floodplain 103, hyd-spillways-outlets 83, hyd-groundwater-wells 75. Valid answers, but the coordinator may want to cap.

## Existing answers I think need a look (not changed)
- hyd-runoff-methods "Flood frequency analysis" now carries aliases "Bulletin 17C", "Log-Pearson Type III", "Gumbel method" (my additions). Fine here, but those are also separate answers in hyd-flood-frequency-floodplain.
- hyd-routing-reservoirs: existing "Firm yield" has alias "safe yield"; hyd-groundwater-wells and hyd-water-rights now have "Safe yield" as its own answer (different meaning in groundwater law). No collision (different prompts).
- hyd-infiltration-losses: "auger hole method" partial-matches my "Porchet method" (inverse auger hole); the plain auger-hole method is a different (below-water-table) test. Minor.
- "drought contingency plan" and "precipitation deficit" still score via partial/fuzzy on unrelated answers in hyd-drought-indices-types ("precipitation deficit" → Deciles is pre-existing).

## Sweep hits not resolved
None.

## Per-prompt additions

### hyd-water-cycle-processes (now 39 answers)

Answers added:
- Groundwater storage (T3) aliases "aquifer storage"
- Surface water storage (T3) aliases "surface storage", "lake storage"
- Snow accumulation (T3) aliases "snowpack", "snow storage", "ice and snow storage"
- Spring discharge (T3) aliases "springs", "spring flow"
- Soil moisture storage (T3) aliases "soil moisture", "soil water storage"
- Root water uptake (T4) aliases "plant uptake", "root uptake"
- Atmospheric convection (T4) aliases "convection"
- Virga (T5) — Precipitation that evaporates before reaching the ground.

Aliases added to existing answers:
- "Evaporation" + alias "vaporization"
- "Precipitation" + alias "snow", "hail", "sleet", "drizzle"
- "Condensation" + alias "cloud formation", "dew", "dewfall"
- "Snowmelt" + alias "ice melt", "glacial melt", "glacier melt", "melt"
- "Interflow" + alias "lateral flow", "lateral subsurface flow"
- "Streamflow" + alias "river flow"
- "Advection" + alias "transportation", "vapor transport"
- "Deposition" + alias "frost"
- "Hortonian overland flow" + alias "Hortonian flow", "Hortonian"

### hyd-dam-types (now 58 answers)

Answers added:
- Hydroelectric dam (T1) aliases "hydro dam", "hydropower dam"
- Storage dam (T2) aliases "impoundment dam", "storage reservoir dam"
- Barrage (T3)
- Run-of-river dam (T3) aliases "run of river"
- Low-head dam (T3)
- Overflow dam (T3) aliases "spillway dam"
- Non-overflow dam (T3) aliases "nonoverflow"
- Navigation dam (T3) aliases "lock and dam"
- Earth-core rockfill dam (T3) aliases "earth core rockfill", "central core dam", "clay core dam", "ECRD"
- Debris dam (T3) aliases "debris basin", "sediment dam", "sediment retention dam"
- Diaphragm dam (T4) aliases "central diaphragm dam"
- Variable-radius arch dam (T4) aliases "variable radius arch"
- Constant-radius arch dam (T4) aliases "constant radius arch"
- Composite dam (T4) aliases "combination dam"
- Ambursen dam (T5) aliases "Ambursen", "flat slab buttress dam", "flat slab buttress"
- Round-head buttress dam (T5) aliases "round head buttress", "massive head buttress dam"
- Constant-angle arch dam (T5) aliases "constant angle arch"
- Puddle clay core dam (T5) aliases "puddle clay core"
- Wicket dam (T5) aliases "Chanoine wicket dam"
- Needle dam (T5)
- Bear-trap dam (T5)
- Ice dam (T5)

Aliases added to existing answers:
- "Gravity dam" + alias "mass concrete dam"
- "Rockfill dam" + alias "rock dam"
- "Timber crib dam" + alias "log dam"

### hyd-aquifer-types (now 43 answers)

Answers added:
- Sand and gravel aquifer (T2) aliases "sand aquifer", "gravel aquifer", "unconsolidated aquifer", "granular aquifer", "porous media aquifer", "porous aquifer"
- Carbonate aquifer (T3) aliases "limestone aquifer", "dolomite aquifer", "chalk aquifer"
- Consolidated aquifer (T4) aliases "consolidated rock aquifer"
- Crystalline rock aquifer (T4) aliases "crystalline aquifer", "igneous aquifer", "crystalline bedrock aquifer"
- Saline aquifer (T4) aliases "brackish aquifer", "saline groundwater"
- Saltwater wedge (T4) aliases "saltwater interface", "freshwater-saltwater interface"
- Multilayer aquifer system (T4) aliases "multiaquifer", "aquifer system", "multi-aquifer system"
- Recharge zone (T4) aliases "recharge area"
- Discharge zone (T4) aliases "discharge area"
- Semi-unconfined aquifer (T5) aliases "semi-unconfined"
- Homogeneous aquifer (T5) aliases "homogeneous"
- Isotropic aquifer (T5) aliases "isotropic"
- Dual-porosity aquifer (T5) aliases "dual porosity", "double porosity"

Aliases added to existing answers:
- "Saturated zone" + alias "groundwater zone", "groundwater"
- "Fractured rock aquifer" + alias "fissured aquifer"

### hyd-stormwater-bmps (now 59 answers)

Answers added:
- Silt fence (T1)
- Low impact development (T2) aliases "LID"
- Sediment basin (T2) aliases "sediment trap", "sediment pond"
- Inlet protection (T2) aliases "storm drain inlet protection"
- Grassed waterway (T3) aliases "grass waterway"
- French drain (T3)
- Underground infiltration (T3) aliases "infiltration chambers", "infiltration gallery", "leaching chambers", "StormTech chambers", "StormTech"
- Grass pavers (T3) aliases "turf pavers", "grass paving", "turf block"
- Curb extension (T3) aliases "bumpout", "stormwater bump-out", "stormwater curb extension"
- Impervious cover reduction (T3) aliases "reduce impervious", "impervious area reduction"
- Stream restoration (T3) aliases "stream rehabilitation"
- Stormwater education (T3) aliases "education", "outreach", "community outreach"
- Good housekeeping (T3) aliases "pollution prevention"
- Curb cut (T4) aliases "curb opening"
- Cluster development (T4) aliases "conservation design", "conservation development", "cluster design"
- Wet vault (T4)
- Compost filter sock (T4) aliases "filter sock", "compost sock"
- Baffle box (T4)
- Gross pollutant trap (T4) aliases "GPT", "trash capture device", "trash capture", "trash rack"
- Catch basin cleaning (T4) aliases "catch basin", "catch basin sump", "inlet cleaning"
- Storm drain marking (T4) aliases "storm drain stenciling", "drain marking"
- Pet waste management (T4) aliases "pet waste", "pet waste stations"
- Illicit discharge detection (T4) aliases "IDDE", "illicit discharge"

Aliases added to existing answers:
- "Detention pond" + alias "stormwater pond"
- "Permeable pavement" + alias "porous concrete", "pervious pavers"
- "Vegetated filter strip" + alias "buffer strip"
- "Dry well" + alias "infiltration well", "injection well"
- "Alum injection" + alias "alum"

### hyd-water-rights (now 59 answers)

Answers added:
- Clean Water Act (T1) aliases "CWA" — Federal law regulating discharges to waters of the United States.
- Groundwater rights (T2) aliases "groundwater law"
- Water right permit (T2) aliases "water permit", "appropriation permit"
- Acre-foot (T2) aliases "acre-feet", "acre ft" — Volume unit used to quantify water rights.
- Consumptive use (T2) aliases "consumptive water use"
- Safe Drinking Water Act (T2) aliases "SDWA"
- NPDES (T2) aliases "NPDES permit", "National Pollutant Discharge Elimination System"
- Water banking (T3) aliases "water bank"
- Water market (T3) aliases "water trading", "water marketing"
- Point of diversion (T3) aliases "diversion point"
- Non-consumptive use (T3)
- Section 404 (T3) aliases "404 permit", "Section 404 permit" — CWA permit for discharge of dredged or fill material.
- Waters of the United States (T3) aliases "WOTUS"
- Water court (T3)
- Safe yield (T3) aliases "sustainable yield"
- Groundwater overdraft (T3) aliases "overdraft", "groundwater mining"
- Interbasin transfer (T3) aliases "transbasin diversion", "interbasin diversion"
- Storage right (T3) aliases "storage water right"
- Littoral rights (T3) aliases "littoral" — Rights of owners bordering a lake or sea.
- Curtailment (T3)
- Prohibition of waste (T4) aliases "waste of water"
- State engineer (T4) aliases "state water engineer"
- Groundwater management district (T4) aliases "GMD"
- Shortage sharing (T4)
- Exempt well (T4) aliases "domestic well exemption"
- Sporhase v. Nebraska (T5) aliases "Sporhase" — 1982: groundwater is an article of interstate commerce.
- Arizona v. California (T5)
- Appurtenancy (T5) aliases "appurtenance"
- Developed water (T5)
- Salvaged water (T5)

Aliases added to existing answers:
- "Federal reserved water rights" + alias "tribal water rights", "Winters v. United States"
- "Priority date" + alias "seniority"

### hyd-precipitation-measurement (now 47 answers)

Answers added:
- IDF curve (T1) aliases "intensity-duration-frequency curve", "IDF"
- Recording rain gauge (T2) aliases "pluviograph", "recording gauge"
- NOAA Atlas 14 (T2) aliases "Atlas 14", "PFDS"
- Probable maximum precipitation (T3) aliases "PMP"
- Rainfall frequency analysis (T3) aliases "precipitation frequency analysis"
- ASOS (T3) aliases "Automated Surface Observing System"
- Areal reduction factor (T4) aliases "ARF", "depth-area reduction"
- PRISM (T4) — Oregon State's elevation-aware gridded precipitation climatology.
- COOP network (T4) aliases "Cooperative Observer Program", "COOP"
- Mesonet (T4)
- Snow depth sensor (T4) aliases "ultrasonic snow depth sensor"
- Snow stake (T4)
- Grid method (T4) aliases "gridded interpolation"
- Spline interpolation (T5) aliases "spline"
- Quadrant method (T5)
- Reanalysis (T5) aliases "reanalysis data"
- Microwave links (T5) aliases "commercial microwave links"
- Present weather sensor (T5)

Aliases added to existing answers:
- "Rain gauge" + alias "precipitation gauge", "pluviometer", "ombrometer"
- "Weather radar" + alias "dual-pol", "dual polarization radar"
- "Thiessen polygon method" + alias "Voronoi"
- "Arithmetic mean method" + alias "station average"
- "Inverse distance weighting" + alias "reciprocal distance squared"

### hyd-watershed-characteristics (now 57 answers)

Answers added:
- Vegetative cover (T2) aliases "vegetation", "ground cover", "forest cover", "percent forest"
- Infiltration rate (T3) aliases "infiltration"
- Geology (T3) aliases "surficial geology"
- Mean annual precipitation (T3) aliases "annual precipitation", "MAP"
- Drainage pattern (T3) aliases "dendritic", "trellis drainage", "radial drainage"
- Basin perimeter (T3) aliases "perimeter", "watershed perimeter"
- Basin length (T3) aliases "watershed length"
- Watershed divide (T3) aliases "drainage divide", "divide", "ridge line", "watershed boundary"
- Pour point (T3) aliases "watershed outlet", "outlet point"
- Travel time (T3)
- Manning's n (T3) aliases "roughness", "Manning roughness"
- Urbanization (T3) aliases "development"
- Climate (T3)
- Aspect (T4) aliases "slope aspect"
- Basin storage (T4) aliases "surface storage", "lakes and wetlands", "percent lakes", "percent wetlands"
- Antecedent moisture condition (T4) aliases "AMC", "antecedent runoff condition"
- Soil depth (T4) aliases "depth to bedrock"
- Basin width (T4) aliases "watershed width"
- Soil permeability (T4) aliases "permeability", "hydraulic conductivity"
- Base flow index (T5) aliases "BFI"
- Horton's laws (T5) aliases "law of stream numbers"
- Length ratio (T5) aliases "stream length ratio"
- Shreve magnitude (T5) aliases "Shreve order"
- Clark storage coefficient (T5) aliases "Clark R"
- Snyder Ct (T5) aliases "Ct"
- Snyder Cp (T5) aliases "Cp"
- Basin development factor (T5) aliases "BDF" — USGS urban regression index of drainage development (0 to 12).

Aliases added to existing answers:
- "Drainage area" + alias "area"
- "Watershed slope" + alias "slope"
- "Soil type" + alias "soils"
- "Watershed shape" + alias "shape"
- "Mean basin elevation" + alias "elevation"

### hyd-runoff-methods (now 45 answers)

Answers added:
- NRCS dimensionless unit hydrograph (T2) aliases "SCS dimensionless unit hydrograph", "SCS unit hydrograph", "NRCS unit hydrograph"
- Snyder unit hydrograph (T3) aliases "Snyder"
- Clark unit hydrograph (T3) aliases "Clark", "ModClark"
- HEC-1 (T3)
- Stream gauge records (T3) aliases "gauged data", "stream gauging", "gage records"
- Espey method (T4) aliases "Espey unit hydrograph", "Espey"
- CUHP (T4) aliases "Colorado Urban Hydrograph Procedure"
- HSPF (T4)
- SWAT (T4)
- Instantaneous unit hydrograph (T4) aliases "IUH"
- Delmarva unit hydrograph (T5) aliases "Delmarva"
- TOPMODEL (T5)
- Sacramento model (T5) aliases "Sacramento soil moisture accounting", "SAC-SMA"
- ILLUDAS (T5)
- Burkli-Ziegler formula (T5) aliases "Burkli-Ziegler"
- McMath formula (T5) aliases "McMath"
- Fuller formula (T5) aliases "Fuller"
- Cypress Creek formula (T5) aliases "Cypress Creek"
- Geomorphologic IUH (T5) aliases "GIUH", "geomorphologic instantaneous unit hydrograph"

Aliases added to existing answers:
- "Flood frequency analysis" + alias "Bulletin 17C", "Bulletin 17B", "Log-Pearson Type III", "LP3", "Gumbel method"

### hyd-hydrograph-terms (now 54 answers)

Answers added:
- Flood hydrograph (T1) aliases "storm hydrograph", "hydrograph"
- Time of concentration (T2) aliases "Tc"
- Runoff volume (T2) aliases "hydrograph volume", "volume", "runoff depth"
- Attenuation (T2) aliases "peak attenuation"
- Interflow (T2) aliases "subsurface stormflow"
- Overland flow (T2) aliases "surface runoff", "sheet flow"
- Inflow hydrograph (T2)
- Outflow hydrograph (T2)
- Design hydrograph (T2)
- Unit hydrograph duration (T3) aliases "unit duration", "D-hour unit hydrograph"
- Convolution (T3) aliases "discrete convolution"
- Initial abstraction (T3) aliases "Ia", "abstraction"
- Stage hydrograph (T3)
- Flow duration curve (T3) aliases "FDC"
- Annual hydrograph (T3)
- Superposition (T4) aliases "principle of superposition"
- Linearity (T4) aliases "proportionality"
- Time to equilibrium (T4) aliases "equilibrium discharge"
- Snyder Ct (T5) aliases "Ct"
- Snyder Cp (T5) aliases "Cp"

Aliases added to existing answers:
- "Recession limb" + alias "depletion curve"
- "Time to peak" + alias "time of rise", "rise time"
- "Peak rate factor" + alias "peaking factor"
- "Gray unit hydrograph" + alias "Gray"

### hyd-infiltration-losses (now 43 answers)

Answers added:
- Initial abstraction (T2) aliases "Ia"
- Interception loss (T2) aliases "interception"
- Depression storage (T2) aliases "depression storage loss"
- Falling head test (T3) aliases "falling-head infiltration test"
- Constant head test (T3) aliases "constant-head infiltration test"
- Modified Philip-Dunne infiltrometer (T4) aliases "MPD infiltrometer", "Modified Philip Dunne", "MPD"
- Constant percentage loss (T4) aliases "percent loss", "proportional loss", "constant fraction loss"
- Basin flooding test (T4) aliases "flooding basin test", "infiltration basin test", "ponded infiltration test"
- Lysimeter (T4)
- Amoozemeter (T5) aliases "compact constant head permeameter"
- Porchet method (T5) aliases "inverse auger hole method", "inverse auger hole", "Porchet"
- Air-entry permeameter (T5)
- Huggins-Monke (T5) aliases "Huggins-Monke equation"
- Swartzendruber (T5) aliases "Swartzendruber equation"
- Morel-Seytoux (T5) aliases "Morel-Seytoux and Khanji"
- Mezencev (T5) aliases "Mezencev equation"
- Cornell infiltrometer (T5) aliases "Cornell sprinkle infiltrometer"
- Hood infiltrometer (T5)

Aliases added to existing answers:
- "Initial and constant loss" + alias "initial and uniform loss", "uniform loss rate", "constant loss"
- "Borehole permeameter test" + alias "Glover solution"

### hyd-evapotranspiration-methods (now 45 answers)

Answers added:
- Budyko curve (T4) aliases "Budyko", "Budyko framework", "Fu equation", "Zhang curve"
- CIMIS (T4) aliases "California Irrigation Management Information System"
- Christiansen (T5) aliases "Christiansen pan formula", "Christiansen method"
- Rohwer formula (T5) aliases "Rohwer"
- Lake Hefner equation (T5) aliases "Lake Hefner", "Marciano-Harbeck", "Harbeck"
- Isotope mass balance (T5) aliases "stable isotopes", "isotope method"
- Romanenko (T5) aliases "Romanenko method"
- Ivanov (T5) aliases "Ivanov method"
- Abtew (T5) aliases "Abtew method"
- Papadakis (T5) aliases "Papadakis method"
- Baier-Robertson (T5)
- Stephens-Stewart (T5)
- GGI-3000 pan (T5) aliases "GGI-3000"
- Symons tank (T5) aliases "British standard tank"
- AgriMet (T5)

Aliases added to existing answers:
- "Evaporation pan" + alias "pan", "US Weather Bureau pan"
- "Penman-Monteith" + alias "ASCE standardized Penman-Monteith", "ASCE standardized"
- "Eddy covariance" + alias "flux tower"
- "Atmometer" + alias "ETgage"
- "Remote sensing ET" + alias "SSEBop", "ALEXI", "OpenET"
- "Complementary relationship" + alias "Granger-Gray", "Szilagyi"

### hyd-flood-frequency-floodplain (now 103 answers)

Answers added:
- FEMA (T1) aliases "Federal Emergency Management Agency"
- 10-year flood (T1) aliases "10% annual chance flood", "10-year"
- Levee (T1) aliases "dike"
- Freeboard (T2) aliases "freeboard requirement"
- Flood frequency curve (T2) aliases "frequency curve"
- Storm surge (T2)
- Flood stage (T2)
- 2-year flood (T2) aliases "2-year"
- 25-year flood (T2) aliases "25-year"
- 50-year flood (T2) aliases "50-year"
- HEC-RAS (T2) aliases "RAS"
- Elevation Certificate (T3) aliases "EC", "FEMA elevation certificate"
- Substantial improvement (T3) aliases "50% rule"
- Substantial damage (T3)
- Floodplain ordinance (T3) aliases "floodplain management ordinance"
- Zone V (T3) aliases "V zone"
- Zone AO (T3) aliases "AO zone"
- Zone AH (T3) aliases "AH zone"
- Residual risk (T3)
- Flood depth (T3) aliases "depth of flooding"
- Flood of record (T3)
- Regional regression equations (T3) aliases "regional regression", "regression equations"
- StreamStats (T3)
- Encroachment analysis (T3) aliases "encroachment", "encroachment method", "Method 4", "equal conveyance reduction"
- Flood profile (T3) aliases "water surface profile"
- Shallow flooding (T3)
- Dam breach inundation map (T3) aliases "dam break", "inundation map", "dam breach analysis"
- Mean annual flood (T3) aliases "2.33-year flood"
- Bankfull discharge (T3) aliases "bankfull", "bankfull flow"
- 2D hydraulic model (T3) aliases "2D model", "two-dimensional model"
- 1D hydraulic model (T3) aliases "1D model", "one-dimensional model"
- Levee accreditation (T4) aliases "accredited levee", "levee certification"
- Coastal A Zone (T4) aliases "CAZ"
- Zone D (T4) aliases "D zone"
- Risk MAP (T4) aliases "Risk Mapping Assessment and Planning"
- Base Level Engineering (T4) aliases "BLE"
- Physical map revision (T4) aliases "PMR"
- Detailed study (T4) aliases "limited detailed study", "detailed flood study"
- Hazus (T4) aliases "HAZUS-MH"
- Depth-damage curve (T4) aliases "depth damage function"
- Expected annual damage (T4) aliases "EAD"
- Stage-frequency curve (T4) aliases "stage frequency"
- Confidence limits (T4) aliases "confidence interval", "confidence bounds"
- High outlier (T4) aliases "high outlier test"
- Historical flood (T4) aliases "historical information", "historic flood"
- PeakFQ (T4)
- HEC-SSP (T4)
- Normal distribution (T4) aliases "Gaussian distribution"
- Nonstationarity (T4) aliases "nonstationary"
- Future conditions (T4) aliases "future conditions flood"
- Ice jam flooding (T4) aliases "ice jam"
- Alluvial fan flooding (T4) aliases "alluvial fan"
- Levee breach (T4) aliases "levee failure"
- Zone AR (T5) aliases "AR zone"
- Expected probability (T5) aliases "expected probability adjustment"
- Mixed population (T5) aliases "mixed population analysis"
- Paleoflood (T5) aliases "paleoflood analysis", "paleoflood hydrology"
- Cunnane plotting position (T5) aliases "Cunnane"
- Blom plotting position (T5) aliases "Blom"
- California plotting position (T5) aliases "California method"
- Kolmogorov-Smirnov test (T5) aliases "Kolmogorov-Smirnov", "K-S test"
- Exponential distribution (T5)
- Weibull distribution (T5)
- MT-2 (T5) aliases "MT-2 forms"
- MT-1 (T5) aliases "MT-1 forms"

Aliases added to existing answers:
- "Zone A" + alias "unnumbered A zone", "approximate A zone"

### hyd-groundwater-wells (now 75 answers)

Answers added:
- Flow net (T1)
- Hydraulic head (T1) aliases "head", "total head", "piezometric head"
- Water table (T1) aliases "phreatic surface"
- Laplace equation (T2)
- Equipotential line (T2) aliases "equipotential"
- Flow line (T2) aliases "streamline"
- Potentiometric surface (T2) aliases "piezometric surface"
- Recharge (T2) aliases "recharge rate", "groundwater recharge"
- Safe yield (T3) aliases "sustainable yield"
- Well efficiency (T3)
- Hazen formula (T3) aliases "Hazen", "Hazen equation" — Estimates K from the effective grain size D10.
- Anisotropy (T3) aliases "anisotropy ratio", "Kx/Ky"
- Packer test (T3) aliases "Lugeon test", "Lugeon"
- Constant rate test (T3) aliases "constant-rate pumping test"
- Constant head test (T3) aliases "constant head permeability test"
- Falling head test (T3) aliases "falling head", "falling head permeability test"
- Well interference (T3) aliases "interference"
- Reynolds number (T4) — Darcy's law holds for Re below about 1 to 10.
- Heterogeneity (T4)
- Boussinesq equation (T4) aliases "Boussinesq"
- Richards equation (T4) aliases "Richards"
- Partial penetration (T4) aliases "partially penetrating well"
- Screen entrance velocity (T4) aliases "entrance velocity"
- Advection (T4)
- Dispersion (T4) aliases "dispersivity", "hydrodynamic dispersion"
- Retardation factor (T4) aliases "retardation"
- Tracer test (T4)
- Time of travel (T4) aliases "travel time"
- Hydraulic diffusivity (T4) aliases "diffusivity"
- Saltwater intrusion (T4) aliases "seawater intrusion"
- Stream depletion (T4) aliases "Glover-Balmer", "stream depletion factor", "SDF"
- Moench (T5) aliases "Moench solution"
- Walton method (T5) aliases "Walton"
- Upconing (T5)

Aliases added to existing answers:
- "Darcy's law" + alias "Q = KiA"
- "Radius of influence" + alias "zone of influence"
- "Capture zone" + alias "zone of contribution"

### hyd-routing-reservoirs (now 67 answers)

Answers added:
- Continuity equation (T2) aliases "storage equation", "I - O = dS/dt"
- Channel routing (T2) aliases "streamflow routing", "river routing"
- Reservoir sedimentation (T2) aliases "sedimentation"
- Flood wave (T2)
- Freeboard (T2)
- Muskingum K and X (T3) aliases "K and X", "Muskingum K", "Muskingum X"
- Routing coefficients (T3) aliases "C0 C1 C2", "Muskingum coefficients"
- Travel time (T3)
- Linear reservoir routing (T3) aliases "linear reservoir"
- Wave celerity (T3) aliases "celerity", "kinematic wave celerity"
- Unsteady flow routing (T3) aliases "unsteady flow"
- Maximum water surface (T3) aliases "MWS", "maximum pool"
- Spillway crest (T3) aliases "spillway crest elevation"
- Reservoir operation (T3) aliases "operating rules", "release schedule"
- Multipurpose reservoir (T3) aliases "multipurpose storage"
- Evaporation loss (T3) aliases "reservoir evaporation"
- Reservoir drawdown (T3) aliases "drawdown"
- Nonlinear reservoir routing (T4) aliases "nonlinear reservoir"
- Method of characteristics (T4) aliases "characteristics method"
- Finite difference routing (T4) aliases "finite difference"
- Reservoir reliability (T4) aliases "reliability"
- Seepage loss (T4)
- Joint use pool (T4) aliases "joint-use storage"
- HEC-ResSim (T4) aliases "ResSim"
- Kalinin-Milyukov (T5) aliases "Kalinin"
- Nash cascade (T5) aliases "cascade of reservoirs"
- SSARR (T5)
- Tatum method (T5) aliases "Tatum"
- Working R&D (T5)
- Progressive average lag (T5)
- Variable storage coefficient (T5) aliases "VSC", "Williams method"
- Preissmann scheme (T5) aliases "Preissmann", "four-point implicit"
- Area-reduction method (T5) aliases "empirical area-reduction method" — Borland and Miller method for distributing reservoir sediment.

Aliases added to existing answers:
- "Level pool routing" + alias "pond routing"
- "Kinematic wave routing" + alias "kinematic"
- "Dynamic wave routing" + alias "St Venant", "St. Venant equations"
- "Stage-storage curve" + alias "elevation-area-capacity"
- "Normal pool" + alias "normal water level"
- "Storage-outflow curve" + alias "storage indication function", "2S/dt + O"
- "Lag routing" + alias "translation"
- "Trap efficiency" + alias "Churchill curve", "Brown curve"

### hyd-spillways-outlets (now 83 answers)

Answers added:
- Energy dissipator (T2) aliases "dissipator", "energy dissipation structure"
- Sluice gate (T2)
- Vertical lift gate (T3) aliases "lift gate"
- Slide gate (T3)
- Butterfly valve (T3)
- Gate valve (T3)
- Flashboards (T3)
- Outlet conduit (T3) aliases "conduit", "outlet pipe"
- Penstock (T3)
- Gatehouse (T3) aliases "gate chamber", "gate shaft"
- Baffle blocks (T3) aliases "baffle piers"
- Training wall (T3)
- Riprap apron (T3) aliases "riprap", "outlet protection"
- USBR Type III basin (T4) aliases "USBR Type III", "Type III basin", "Type III stilling basin"
- USBR Type II basin (T4) aliases "USBR Type II", "Type II basin", "Type II stilling basin"
- Fixed-wheel gate (T4) aliases "wheel gate"
- Flap gate (T4) aliases "flap valve"
- Inflatable dam (T4) aliases "rubber dam"
- Box inlet drop spillway (T4) aliases "box inlet"
- Air vent (T4) aliases "air vent pipe"
- Chute blocks (T4)
- End sill (T4)
- Control section (T4) aliases "crest structure"
- Discharge channel (T4)
- Terminal structure (T4)
- Cutoff wall (T4) aliases "cutoff"
- RCC overtopping protection (T4) aliases "RCC spillway", "overtopping protection"
- ACB spillway (T4) aliases "articulated concrete block", "ACB"
- Gate hoist (T4) aliases "hoist"
- Guard gate (T4) aliases "emergency gate"
- Regulating gate (T4) aliases "regulating valve"
- Sluiceway (T4) aliases "sediment sluice"
- Orifice spillway (T4) aliases "orifice"
- USBR Type IV basin (T5) aliases "USBR Type IV", "Type IV basin"
- Dentated sill (T5)
- Ring follower gate (T5)
- Jet flow gate (T5)
- Needle valve (T5)
- Ring gate (T5)
- Roller gate (T5)
- Bascule gate (T5)
- Hood inlet spillway (T5) aliases "hood inlet"
- Duckbill spillway (T5) aliases "duckbill"
- Chute aerator (T5) aliases "aeration ramp", "aerator"
- Wedge blocks (T5) aliases "wedge-shaped blocks"
- WES standard spillway shape (T5) aliases "WES spillway", "WES standard crest"
- Creager profile (T5) aliases "Creager"

Aliases added to existing answers:
- "Stilling basin" + alias "hydraulic jump basin"
- "Free overfall spillway" + alias "drop spillway"

### hyd-pond-components (now 66 answers)

Answers added:
- Side slopes (T2) aliases "pond side slopes"
- Storage volume (T2) aliases "storage", "detention volume"
- Headwall (T2) aliases "endwall"
- Outfall (T2)
- Pond bottom (T3) aliases "bottom", "pond floor"
- Water quality volume (T3) aliases "WQv", "water quality pool"
- Extended detention (T3) aliases "ED", "extended detention orifice"
- V-notch weir (T3) aliases "triangular weir"
- Sharp-crested weir (T3)
- Flared end section (T3) aliases "FES"
- Manhole (T3) aliases "junction box"
- Stilling basin (T3)
- Grate (T3) aliases "top grate", "riser grate"
- Wetland plantings (T3) aliases "wetland plants", "plantings", "vegetation"
- Sediment storage (T3) aliases "sediment storage zone"
- Embankment crest (T3) aliases "crest", "top of embankment", "top of berm"
- Broad-crested weir (T4)
- Wingwall (T4)
- Level spreader (T4)
- Plunge pool (T4)
- Gravel jacket (T4)
- Cleanout (T4)
- Sluice gate (T4)
- Flap gate (T4) aliases "tide gate"
- Check valve (T4) aliases "backflow preventer"
- Anti-vortex device (T4) aliases "vortex plate", "anti-vortex plate"
- Clay core (T4) aliases "core"
- Observation well (T4) aliases "monitoring well", "piezometer"
- Warning sign (T4) aliases "signage"
- Aerator (T4) aliases "fountain", "pond aerator"
- Turf reinforcement mat (T4) aliases "TRM"
- Erosion control blanket (T4) aliases "ECB"

Aliases added to existing answers:
- "Emergency spillway" + alias "emergency overflow"
- "Riser" + alias "drop inlet"
- "Permanent pool" + alias "dead storage"
- "Trash rack" + alias "debris barrier"
- "Aquatic bench" + alias "littoral zone"
- "Safety bench" + alias "maintenance bench"
- "Cutoff trench" + alias "keyway"

### hyd-erosion-sediment-control (now 63 answers)

Answers added:
- Vegetative stabilization (T2) aliases "vegetation", "vegetative cover"
- Grassed swale (T2) aliases "swale", "grass channel", "temporary swale", "vegetated swale"
- Concrete washout (T2) aliases "washout"
- Street sweeping (T2) aliases "sweeping"
- Preserve existing vegetation (T2) aliases "preserving vegetation", "preservation of existing vegetation"
- Sandbags (T3) aliases "gravel bags", "sandbag barrier"
- Geotextile (T3) aliases "geotextile fabric"
- Jute netting (T3) aliases "jute mesh", "jute mat"
- Lined channel (T3) aliases "lined ditch"
- Terracing (T3) aliases "terraces", "slope benching", "benching"
- Bonded fiber matrix (T3) aliases "BFM", "flexible growth medium", "FGM"
- Stockpile management (T3) aliases "stockpile cover", "stockpile protection"
- Tree protection (T3) aliases "tree protection fencing"
- Topsoiling (T3) aliases "topsoil"
- Rumble plate (T3) aliases "shaker plate", "rumble strip", "rumble grate"
- Rock filter (T4) aliases "rock filter dam", "rock berm"
- Soil cement (T4)
- Shotcrete (T4)
- Soil bioengineering (T4) aliases "bioengineering"
- Live staking (T4) aliases "live stakes"
- Cellular confinement (T4) aliases "geoweb", "geocells"
- Articulated concrete block (T4) aliases "ACB"
- Triangular silt dike (T4) aliases "silt dike", "triangle dike"
- Settling tank (T4) aliases "Baker tank", "frac tank", "weir tank", "sediment tank"
- Brush layering (T5)
- Live fascines (T5) aliases "fascines"

Aliases added to existing answers:
- "Erosion control blanket" + alias "excelsior", "erosion control matting"
- "Check dam" + alias "ditch check"
- "Mulch" + alias "wood chips"
- "Inlet protection" + alias "inlet filter", "block and gravel"
- "Diversion dike" + alias "interceptor dike"
- "Compost filter sock" + alias "silt sock"
- "Outlet protection" + alias "energy dissipator", "stone outlet", "stabilized outlet"
- "Dust control" + alias "dust suppression"
- "Construction phasing" + alias "limit disturbance", "minimize disturbance"

### hyd-sediment-transport (now 107 answers)

Answers added:
- Erosion (T1)
- Deposition (T1) aliases "sediment deposition"
- Sediment yield (T2)
- Bank erosion (T2) aliases "bank failure", "streambank erosion"
- Pier scour (T2)
- Grain size (T2) aliases "D50", "median grain size", "particle size"
- Entrainment (T2)
- Dissolved load (T2) aliases "solution load", "solute load"
- Sediment concentration (T2) aliases "suspended sediment concentration", "SSC"
- Bed shear stress (T2) aliases "boundary shear stress"
- Bedforms (T2)
- Meandering (T2) aliases "meander"
- Sheet erosion (T2) aliases "sheet wash"
- Abutment scour (T3)
- General scour (T3)
- Traction (T3) aliases "traction load", "rolling and sliding"
- Headcut (T3) aliases "knickpoint", "headcutting"
- Braided channel (T3) aliases "braiding", "braided"
- Channel migration (T3) aliases "lateral migration"
- Total suspended solids (T3) aliases "TSS"
- Specific gravity (T3) aliases "2.65"
- Angle of repose (T3)
- Shear velocity (T3) aliases "u*", "friction velocity"
- Stream power (T3)
- Transport capacity (T3) aliases "sediment transport capacity"
- Riffle-pool sequence (T3) aliases "riffle", "riffle-pool", "pool-riffle"
- Thalweg (T3)
- Point bar (T3)
- River delta (T3) aliases "delta"
- Reservoir sedimentation (T3)
- Trap efficiency (T3) aliases "Brune curve"
- Cohesive sediment (T3)
- Critical velocity (T3) aliases "incipient velocity"
- Permissible velocity (T3) aliases "Fortier and Scobey", "allowable velocity"
- Permissible shear stress (T3) aliases "allowable shear stress"
- HEC-18 (T3)
- CSU pier scour equation (T3) aliases "CSU equation"
- Gully erosion (T3)
- Rill erosion (T3)
- Splash erosion (T3) aliases "raindrop impact", "raindrop erosion"
- Competence (T4)
- Supply-limited (T4)
- Transport-limited (T4)
- Regime theory (T4) aliases "regime equations"
- Lacey regime equations (T4) aliases "Lacey", "Lacey's regime theory"
- Sediment budget (T4)
- Alluvial fan (T4)
- Flocculation (T4)
- Bagnold (T4) aliases "Bagnold's equation"
- Froehlich equation (T4) aliases "Froehlich"
- DH-48 sampler (T4) aliases "DH-48", "depth-integrated sampler"
- Helley-Smith sampler (T4) aliases "Helley-Smith", "bedload sampler"
- Hysteresis (T4) aliases "clockwise hysteresis"
- MUSLE (T4) aliases "Modified Universal Soil Loss Equation"
- Rainfall erosivity (T4) aliases "R factor", "erosivity"
- Soil erodibility (T4) aliases "K factor", "erodibility"
- LS factor (T4) aliases "topographic factor", "slope length factor"
- C factor (T4) aliases "cover management factor", "cover factor"
- P factor (T4) aliases "support practice factor"
- Kennedy's theory (T5) aliases "Kennedy"
- Partheniades equation (T5) aliases "Partheniades"
- Krone equation (T5) aliases "Krone"
- Colby method (T5) aliases "Colby"
- Parker bedload equation (T5) aliases "Parker"
- Brownlie (T5) aliases "Brownlie equation"
- Karim-Kennedy (T5)
- HIRE (T5) aliases "HIRE equation"
- WEPP (T5) aliases "Water Erosion Prediction Project"

Aliases added to existing answers:
- "Degradation" + alias "long-term degradation"

### hyd-drought-indices-types (now 68 answers)

Answers added:
- Severe drought (T2) aliases "D2"
- NDVI (T3) aliases "Normalized Difference Vegetation Index"
- Soil moisture percentile (T3) aliases "soil moisture", "soil moisture index", "soil moisture anomaly"
- Aridity Index (T3) aliases "aridity"
- Abnormally dry (T3) aliases "D0"
- Moderate drought (T3) aliases "D1"
- Extreme drought (T3) aliases "D3"
- Exceptional drought (T3) aliases "D4"
- Multi-year drought (T3) aliases "long-term drought"
- Short-term drought (T3)
- Seasonal drought (T3)
- Standardized Streamflow Index (T4) aliases "SSI", "SSFI"
- Reconnaissance Drought Index (T4)
- GRACE groundwater drought (T4) aliases "GRACE"
- Objective Blends (T4) aliases "OBDI", "objective blend of drought indicators"
- Permanent drought (T4)
- Anthropogenic drought (T4) aliases "human-induced drought"
- Consecutive dry days (T4) aliases "CDD"
- Run theory (T4) aliases "drought run analysis"
- 7Q10 (T4) aliases "7-day 10-year low flow"
- Streamflow Drought Index (T5) aliases "SDI"
- Standardized Groundwater Index (T5) aliases "SGI"
- Standardized Snowmelt and Rain Index (T5) aliases "SMRI"
- Standardized Water-Level Index (T5) aliases "SWI"
- Bhalme-Mooley Drought Index (T5) aliases "BMDI", "Bhalme-Mooley"
- China Z Index (T5) aliases "CZI"
- Agricultural Reference Index for Drought (T5) aliases "ARID"
- Crop Specific Drought Index (T5) aliases "CSDI"
- Water Requirement Satisfaction Index (T5) aliases "WRSI"
- Temperature Condition Index (T5) aliases "TCI"
- Enhanced Vegetation Index (T5) aliases "EVI"
- NDWI (T5) aliases "Normalized Difference Water Index"
- Combined Drought Indicator (T5) aliases "CDI"
- Invisible drought (T5)
- Herbst method (T5) aliases "Herbst"
- Foley index (T5) aliases "Foley"
- Lawn and Garden Moisture Index (T5) aliases "LGMI"

Aliases added to existing answers:
- "Deciles" + alias "Gibbs and Maher"
- "Palmer Z-index" + alias "Palmer Moisture Anomaly Index", "moisture anomaly index"

### hyd-modeling-software (now 121 answers)

Answers added:
- PondPack (T2) aliases "Bentley PondPack"
- FlowMaster (T2)
- CivilStorm (T3)
- CulvertMaster (T3)
- Storm and Sanitary Analysis (T3) aliases "SSA", "Autodesk Storm and Sanitary Analysis"
- InfoSWMM (T3)
- InfoWater (T3)
- HEC-6 (T4) aliases "HEC-6T"
- InfoSewer (T4)
- Delft3D (T4)
- ADCIRC (T4)
- SMS (T4) aliases "Surface-water Modeling System"
- GMS (T4) aliases "Groundwater Modeling System"
- FEFLOW (T4)
- MT3DMS (T4) aliases "MT3D"
- MODPATH (T4)
- Groundwater Vistas (T4) aliases "GW Vistas"
- AQTESOLV (T4)
- EFH-2 (T4)
- WEAP (T4)
- RiverWare (T4)
- QUAL2K (T4) aliases "QUAL2E"
- WASP (T4) aliases "Water Quality Analysis Simulation Program"
- CE-QUAL-W2 (T4)
- BASINS (T4)
- National Stormwater Calculator (T4)
- WinSLAMM (T4) aliases "SLAMM"
- RUSLE2 (T4)
- National Water Model (T4) aliases "NWM"
- Arc Hydro (T4)
- Hydrology Studio (T4)
- SEEP/W (T4) aliases "SEEPW"
- FLOW-3D (T4) aliases "FLOW-3D HYDRO"
- HEC-GeoRAS (T5) aliases "GeoRAS"
- HEC-WAT (T5)
- HEC-EFM (T5)
- SOBEK (T5)
- TELEMAC (T5) aliases "TELEMAC-MASCARET"
- SWAN (T5)
- CMS (T5) aliases "Coastal Modeling System"
- STWAVE (T5)
- FESWMS (T5)
- RMA2 (T5)
- SEAWAT (T5)
- SUTRA (T5)
- SITES (T5)
- WinDAM (T5)
- NWS BREACH (T5) aliases "BREACH"
- DL Breach (T5)
- DAMBRK (T5)
- FLDWAV (T5)
- MODSIM (T5)
- CalSim (T5)
- StateMod (T5)
- OASIS (T5)
- AQUATOX (T5)
- LSPC (T5)
- SUSTAIN (T5)
- P8 (T5)
- 12d Model (T5) aliases "12d"
- DRAINS (T5)
- ANUGA (T5)
- LISFLOOD-FP (T5) aliases "LISFLOOD"
- CAESAR-Lisflood (T5) aliases "CAESAR"
- Iber (T5)
- WEPP (T5)
- AGNPS (T5) aliases "AnnAGNPS"
- APEX (T5)
- EPIC (T5)
- VIC (T5) aliases "Variable Infiltration Capacity"
- WRF-Hydro (T5)
- Sacramento model (T5) aliases "SAC-SMA"
- TOPMODEL (T5)
- SHETRAN (T5)
- ParFlow (T5)
- HydroGeoSphere (T5)
- HYCHL (T5)
- HYDRAIN (T5)
- TauDEM (T5)
- OpenFOAM (T5)
- ANSYS Fluent (T5) aliases "Fluent"

Aliases added to existing answers:
- "SWMM" + alias "SWMM5"
- "XPSWMM" + alias "XPStorm"
- "InfoWorks ICM" + alias "ICM"
- "MIKE" + alias "MIKE URBAN", "MOUSE"
