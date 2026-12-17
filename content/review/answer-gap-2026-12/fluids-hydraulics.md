# Answer gaps: fluids-hydraulics

Totals: 645 → 1111 answers (+466 answers, +135 aliases on existing answers). `content:diff -- HEAD` reports no existing prompt, answer, tier or alias changed.
Checks: `content:validate --topic fluids-hydraulics` 0 errors / 1 warning (pre-existing: flu-gvf-profiles has 17 answers; it is a closed set, so only aliases were added there). `content:sweep --topic fluids-hydraulics` 0 FLAGGED (new legitimate hits: pressure, area, velocity, speed, valve, slope, each the name or alias of a real answer).

## Method
Same as geotechnical: brainstormed inputs per prompt (scratchpad/in/), `content:try --misses`, add / alias / leave out, recheck for regressions.

## Justification
Answers are standard fluid mechanics / hydraulics terms (Cengel & Cimbala, Chow's Open-Channel Hydraulics, FHWA HDS-5 culvert terms, USBR/USACE hydraulic-structure terms, Hydraulic Institute pump terms). Pioneers are people with eponymous laws, numbers or devices in fluid mechanics.

## Facts verified online
None. No code-edition or exam-spec facts were added.

## Changes I made to my own additions while working (for the record)
- Removed "Young-Laplace equation" (sweep word "young" partial-matched it).
- Renamed my "Hand pump" to "Pitcher pump" (sweep word "hand" core-matched it). The coordinator may prefer to allow-list "hand" and restore "Hand pump" (T1), which is the more natural answer.
- Dropped aliases that collided with other answers: "Mbar" (vs millibar), "k" on specific heat ratio (vs K), "Ar" on Archimedes (vs aspect ratio AR), "Q" on discharge (vs q), "z" on side slope (vs Z section factor), "butterfly valve" alias on Outlet valve (Butterfly valve is its own answer).

## Existing answers I think need a look (not changed)
- Partial-match false positives remain where a typed phrase shares a word with an answer, e.g. "fish ladder" → Fish weir (flu-weir-types). Not content errors; matcher behaviour.
- Long prompts now: flu-pioneers 91, flu-open-channel-terms 75, flu-culvert-terms 72, flu-flow-phenomena 71, flu-pumps-turbines 70.

## Sweep hits not resolved
None.

## Per-prompt additions

### flu-fluid-properties (now 45 answers)

Answers added:
- Pressure (T1) aliases "fluid pressure", "static pressure"
- Capillarity (T2) aliases "capillary action", "capillary rise", "capillary effect"
- Boiling point (T2) aliases "boiling temperature"
- Freezing point (T3) aliases "freezing temperature", "melting point"
- Cohesion (T3) aliases "cohesive forces"
- Adhesion (T3) aliases "adhesive forces"
- Latent heat (T4) aliases "heat of vaporization", "latent heat of vaporization", "enthalpy of vaporization"
- Prandtl number (T4) aliases "Pr" — Ratio of momentum to thermal diffusivity; depends only on the fluid and its state.
- Electrical conductivity (T4) aliases "specific conductance"
- Salinity (T4)
- Solubility (T4) aliases "gas solubility"
- API gravity (T4) aliases "degrees API"
- Critical point (T5) aliases "critical temperature", "critical pressure"
- Triple point (T5)
- Mass diffusivity (T5) aliases "diffusion coefficient", "molecular diffusivity"
- Power-law index (T5) aliases "flow behavior index", "flow index"
- Baume gravity (T5) aliases "Baume", "degrees Baume"

Aliases added to existing answers:
- "Bulk modulus" + alias "K", "elasticity", "elastic modulus", "modulus of elasticity"
- "Contact angle" + alias "wettability"
- "Coefficient of thermal expansion" + alias "beta"

### flu-pressure-units (now 37 answers)

Answers added:
- psid (T4) aliases "pounds per square inch differential"
- Millimeters of water (T4) aliases "mmH2O", "mm WC", "millimetres of water", "millimeters of water column"
- barg (T4) aliases "bar gauge", "bar gage"
- bara (T4) aliases "bar absolute"
- Millipascal (T5)
- Micropascal (T5) aliases "μPa"
- Megabar (T5)
- Tonne-force per square meter (T5) aliases "t/m2", "tonnes per square meter", "tf/m2"

Aliases added to existing answers:
- "psi" + alias "pounds/square inch"
- "Kilopascal" + alias "kPag", "kPaa"
- "Megapascal" + alias "N/mm2"
- "Meters of water" + alias "m of water"
- "Technical atmosphere" + alias "kg/cm2"

### flu-pressure-measuring-devices (now 39 answers)

Answers added:
- Tire pressure gauge (T1) aliases "tire gauge", "tyre gauge", "tyre pressure gauge"
- Pitot tube (T2) aliases "pitot", "stagnation tube", "total pressure tube" — Measures stagnation (total) pressure.
- Vacuum gauge (T3) aliases "vacuum gage"
- Differential pressure transmitter (T3) aliases "DP cell", "DP transmitter"
- Sphygmomanometer (T3) aliases "blood pressure cuff", "blood pressure gauge"
- Compound gauge (T4) aliases "compound gage", "compound pressure gauge" — Reads both vacuum and positive gauge pressure.
- Closed-end manometer (T4) aliases "closed manometer"
- Magnehelic gauge (T4) aliases "Magnehelic"
- Barograph (T4)
- Thermocouple gauge (T5) aliases "thermocouple vacuum gauge"
- Penning gauge (T5) aliases "cold cathode gauge"
- MEMS pressure sensor (T5) aliases "MEMS sensor"
- Fiber optic pressure sensor (T5) aliases "optical pressure sensor", "fibre optic pressure sensor"

Aliases added to existing answers:
- "U-tube manometer" + alias "simple manometer", "open manometer", "open-ended manometer", "mercury manometer", "water manometer"
- "Bourdon gauge" + alias "pressure gauge", "pressure gage", "dial gauge", "dial pressure gauge"
- "Inclined manometer" + alias "slant tube manometer", "slant manometer"
- "Pressure transducer" + alias "pressure sensor"

### flu-pipe-materials (now 49 answers)

Answers added:
- Welded steel pipe (T3) aliases "WSP", "welded steel"
- Aluminized steel (T3) aliases "aluminized steel pipe", "aluminized CMP"
- Structural plate pipe (T3) aliases "structural plate", "multi-plate"
- PVCO (T4) aliases "molecularly oriented PVC", "oriented PVC"
- Cured-in-place pipe (T4) aliases "CIPP", "resin liner"
- PEX-AL-PEX (T4) aliases "Kitec", "composite PEX", "PEX aluminum PEX"
- LDPE (T4) aliases "low density polyethylene"
- MDPE (T4) aliases "medium density polyethylene"
- Bronze (T4)
- Bar-wrapped cylinder pipe (T5) aliases "bar wrapped", "bar-wrapped concrete cylinder pipe"
- Reinforced plastic mortar (T5) aliases "RPM pipe", "RPM"
- PVDF (T5) aliases "polyvinylidene fluoride", "Kynar"
- PTFE (T5) aliases "Teflon", "PTFE-lined pipe"
- Titanium (T5)
- Nickel alloy (T5) aliases "Monel", "Inconel", "Hastelloy", "nickel"

Aliases added to existing answers:
- "PVC" + alias "C900", "C900 PVC", "uPVC", "unplasticized PVC"
- "Cast iron" + alias "no-hub cast iron", "no hub"
- "HDPE" + alias "corrugated plastic", "corrugated HDPE"
- "Corrugated metal pipe" + alias "spiral rib pipe"
- "Vitrified clay" + alias "ceramic", "stoneware", "salt-glazed clay"
- "Prestressed concrete cylinder pipe" + alias "concrete cylinder pipe"
- "Fiberglass" + alias "GRE", "glass reinforced epoxy"

### flu-pioneers (now 91 answers)

Answers added:
- Kaplan (T3) aliases "Viktor Kaplan"
- Parshall (T3) aliases "Ralph Parshall", "Ralph L. Parshall"
- Coriolis (T3) aliases "Gaspard-Gustave de Coriolis", "Gaspard Coriolis"
- Kelvin (T3) aliases "Lord Kelvin", "William Thomson"
- Theis (T3) aliases "Charles Theis", "C. V. Theis"
- Dupuit (T3) aliases "Jules Dupuit"
- Herschel (T4) aliases "Clemens Herschel" — Built and named the first practical Venturi meter (1887).
- G. I. Taylor (T4) aliases "Taylor", "Geoffrey Ingram Taylor"
- Bazin (T4) aliases "Henri Bazin"
- Strickler (T4) aliases "Albert Strickler"
- Fanning (T4) aliases "John Fanning", "John Thomas Fanning"
- Lagrange (T4) aliases "Joseph-Louis Lagrange"
- d'Alembert (T4) aliases "Jean le Rond d'Alembert"
- Helmholtz (T4) aliases "Hermann von Helmholtz"
- Kutta (T4) aliases "Martin Kutta", "Wilhelm Kutta"
- Rankine (T4) aliases "William Rankine", "W. J. M. Rankine"
- Cauchy (T4) aliases "Augustin-Louis Cauchy"
- Weber (T4) aliases "Moritz Weber"
- Strouhal (T4) aliases "Vincenc Strouhal"
- Lamb (T4) aliases "Horace Lamb"
- Thiem (T4) aliases "Adolf Thiem", "Gunther Thiem"
- Forchheimer (T4) aliases "Philipp Forchheimer"
- Frontinus (T4) aliases "Sextus Julius Frontinus" — Roman water commissioner who wrote De Aquaeductu.
- Hero of Alexandria (T4) aliases "Heron", "Heron of Alexandria"
- Kutter (T5) aliases "Wilhelm Kutter", "Ganguillet-Kutter"
- Ganguillet (T5) aliases "Emile Ganguillet"
- Gauckler (T5) aliases "Philippe Gauckler", "Gauckler-Manning"
- Allievi (T5) aliases "Lorenzo Allievi" — Developed the theory of water hammer.
- Bidone (T5) aliases "Giorgio Bidone" — First experiments on the hydraulic jump (1820).
- Castelli (T5) aliases "Benedetto Castelli" — Stated the continuity principle for rivers (1628).
- Mariotte (T5) aliases "Edme Mariotte"
- Prony (T5) aliases "Gaspard de Prony"
- Stevin (T5) aliases "Simon Stevin"
- Thoma (T5) aliases "Dieter Thoma"
- Richardson (T5) aliases "Lewis Fry Richardson"
- Lighthill (T5) aliases "James Lighthill"
- Batchelor (T5) aliases "George Batchelor"
- Schlichting (T5) aliases "Hermann Schlichting"
- Ippen (T5) aliases "Arthur Ippen"
- Lane (T5) aliases "Emory Lane", "E. W. Lane"
- Lacey (T5) aliases "Gerald Lacey"
- Meyer-Peter (T5) aliases "Eugen Meyer-Peter", "Meyer-Peter and Muller"
- du Boys (T5) aliases "Paul du Boys"
- Bagnold (T5) aliases "Ralph Bagnold"
- Hjulstrom (T5) aliases "Filip Hjulstrom"
- Keulegan (T5) aliases "Garbis Keulegan"
- Swamee (T5) aliases "Prabhata Swamee", "Swamee-Jain"
- Haaland (T5) aliases "S. E. Haaland"

### flu-dimensionless-numbers (now 61 answers)

Answers added:
- Kinetic energy correction factor (T3) aliases "alpha", "energy correction factor", "Coriolis coefficient"
- Skin friction coefficient (T3) aliases "Cf", "local friction coefficient"
- Specific speed (T3) aliases "Ns" — Dimensionless when written in consistent units.
- Pi group (T3) aliases "Buckingham pi", "pi term", "pi parameter"
- Momentum correction factor (T4) aliases "beta", "Boussinesq coefficient"
- Nusselt number (T4) aliases "Nu"
- Stokes number (T4) aliases "Stk"
- Specific heat ratio (T4) aliases "ratio of specific heats"
- Aspect ratio (T4) aliases "AR"
- Head coefficient (T4) aliases "CH"
- Flow coefficient (T4) aliases "capacity coefficient", "CQ"
- Power coefficient (T4)
- Densimetric Froude number (T4) aliases "internal Froude number"
- Roughness Reynolds number (T4) aliases "shear Reynolds number", "boundary Reynolds number", "Reynolds roughness number"
- Schmidt number (T5) aliases "Sc"
- Sherwood number (T5) aliases "Sh"
- Stanton number (T5)
- Rayleigh number (T5) aliases "Ra"
- Biot number (T5) aliases "Bi"
- Eckert number (T5) aliases "Ec"
- Lewis number (T5) aliases "Le"
- Archimedes number (T5)
- Fourier number (T5) aliases "Fo"
- Jakob number (T5) aliases "Ja"
- Power number (T5) aliases "Np"
- Dean number (T5) aliases "De"
- Deborah number (T5)
- Ekman number (T5) aliases "Ek"
- Ohnesorge number (T5) aliases "Oh"

### flu-flow-meters (now 47 answers)

Answers added:
- Water meter (T1) aliases "residential water meter", "domestic water meter"
- Float method (T2) aliases "float", "floating object", "surface float"
- Stream gage (T2) aliases "stream gauge", "gaging station", "gauging station"
- Paddle wheel meter (T3) aliases "paddle wheel", "paddle wheel flowmeter"
- Wedge meter (T4) aliases "wedge flowmeter"
- V-cone meter (T4) aliases "V-cone", "cone meter"
- Annubar (T4) aliases "averaging pitot tube", "averaging pitot"
- H flume (T4)
- Trapezoidal flume (T4)
- Cutthroat flume (T4)
- Palmer-Bowlus flume (T4) aliases "Palmer-Bowlus"
- Acoustic Doppler velocimeter (T4) aliases "ADV"
- Acoustic velocity meter (T4) aliases "AVM", "index velocity meter"
- Diaphragm gas meter (T4) aliases "gas meter", "diaphragm meter"
- Insertion meter (T4) aliases "insertion flowmeter"
- Radar flowmeter (T4) aliases "radar velocity sensor", "surface velocity radar"
- Target meter (T5) aliases "target flowmeter", "drag plate meter"
- LSPIV (T5) aliases "large-scale particle image velocimetry"

Aliases added to existing answers:
- "Weir" + alias "Cipolletti weir", "Cipolletti", "rectangular weir", "trapezoidal weir"
- "Parshall flume" + alias "flume"
- "Ultrasonic flowmeter" + alias "clamp-on meter", "clamp-on ultrasonic"
- "Positive displacement meter" + alias "oval gear meter"

### flu-pressure-head-kinds (now 39 answers)

Answers added:
- Differential pressure (T2) aliases "pressure difference", "delta P"
- Static suction head (T3) aliases "suction head", "static suction lift", "suction lift"
- Static discharge head (T3) aliases "discharge head"
- Total static head (T3) aliases "static head", "static lift"
- System head (T3)
- Net head (T3) aliases "effective head"
- Gross head (T3)
- Residual pressure (T3)
- Artesian pressure (T3) aliases "artesian head"
- Working pressure (T3) aliases "operating pressure", "line pressure"
- Seepage pressure (T4)
- Partial pressure (T4)

Aliases added to existing answers:
- "Atmospheric pressure" + alias "sea level pressure", "air pressure"
- "Gage pressure" + alias "gauge"
- "Hydrostatic pressure" + alias "water pressure"
- "Vacuum pressure" + alias "suction"
- "Total head" + alias "EGL", "energy grade line"
- "Stagnation pressure" + alias "impact pressure", "ram pressure", "pitot pressure"
- "Piezometric head" + alias "HGL", "hydraulic grade line"
- "Vapor pressure" + alias "saturation pressure"
- "Net positive suction head" + alias "NPSHa", "NPSHr", "NPSH available", "NPSH required"

### flu-flow-classifications (now 58 answers)

Answers added:
- Natural flow (T3) aliases "natural"
- Forced flow (T3) aliases "forced"
- Developing flow (T4) aliases "developing", "entrance region flow", "entrance region"
- Multiphase flow (T4) aliases "multiphase", "two-phase flow", "two phase"
- Single-phase flow (T4) aliases "single phase"
- Stratified flow (T4) aliases "stratified", "density-stratified flow"
- Jet flow (T4) aliases "free jet", "jet"
- Separated flow (T4) aliases "separated", "flow separation"
- Boundary layer flow (T4) aliases "boundary layer"
- Submerged flow (T4) aliases "submerged"
- Choked flow (T4) aliases "choked"
- Radial flow (T4) aliases "radial"
- Axial flow (T4) aliases "axial"
- Swirling flow (T4) aliases "vortex flow", "swirl"
- Periodic flow (T4) aliases "periodic", "oscillating flow"
- Hydraulically smooth (T4) aliases "smooth pipe flow", "smooth"
- Hydraulically rough (T4) aliases "fully rough", "rough", "rough pipe flow", "wholly rough"
- Adiabatic flow (T5) aliases "adiabatic", "Fanno flow"
- Isothermal flow (T5) aliases "isothermal"
- Secondary flow (T5)
- Wake flow (T5) aliases "wake"

Aliases added to existing answers:
- "Laminar" + alias "streamline flow", "layered flow"
- "Viscous" + alias "real flow", "real fluid"
- "Open channel flow" + alias "gravity flow", "partially full flow", "partially full"
- "Pressurized flow" + alias "full flow", "full pipe flow"

### flu-named-equations (now 68 answers)

Answers added:
- Venturi effect (T2) aliases "Venturi"
- Orifice equation (T2) aliases "orifice formula", "orifice flow equation"
- Weir equation (T2) aliases "weir formula"
- Swamee-Jain equation (T3) aliases "Swamee-Jain"
- Similitude (T3) aliases "dynamic similarity", "model similitude", "similarity laws"
- Haaland equation (T4) aliases "Haaland"
- Laplace equation (T4)
- Boyle's law (T4) aliases "Boyle"
- Coanda effect (T4) aliases "Coanda"
- Magnus effect (T4) aliases "Magnus"
- Boundary layer theory (T4) aliases "Prandtl boundary layer theory", "Prandtl boundary layer"
- Saint-Venant equations (T4) aliases "St. Venant equations", "shallow water equations", "de Saint-Venant equations", "St Venant"
- Dupuit equation (T4) aliases "Dupuit", "Dupuit-Forchheimer", "Dupuit assumption"
- Thiem equation (T4) aliases "Thiem"
- Theis equation (T4) aliases "Theis"
- Kozeny-Carman equation (T4) aliases "Kozeny-Carman", "Carman-Kozeny"
- Shields criterion (T4) aliases "Shields", "Shields diagram"
- Cipolletti formula (T4) aliases "Cipolletti weir equation"
- Fanning equation (T4) aliases "Fanning friction equation"
- Lane's balance (T4) aliases "Lane's relation", "Lane's principle"
- Froude similarity (T4) aliases "Froude's law", "Froude scaling", "Froude model law"
- Reynolds similarity (T4) aliases "Reynolds model law", "Reynolds scaling"
- Jurin's law (T5) aliases "Jurin"
- Prandtl-Glauert rule (T5) aliases "Prandtl-Glauert"
- Kolmogorov's theory (T5) aliases "Kolmogorov", "Kolmogorov -5/3 law", "K41"
- Forchheimer equation (T5) aliases "Forchheimer"
- Bresse equation (T5) aliases "Bresse"
- Kindsvater-Carter equation (T5) aliases "Kindsvater-Carter"
- Rehbock formula (T5) aliases "Rehbock"
- Kutter formula (T5) aliases "Ganguillet-Kutter formula", "Ganguillet-Kutter"
- Bazin formula (T5) aliases "Bazin"
- Lacey regime equations (T5) aliases "Lacey regime", "Lacey"
- Allievi equations (T5) aliases "Allievi"

Aliases added to existing answers:
- "Archimedes' principle" + alias "buoyancy", "buoyancy principle", "law of buoyancy"
- "Continuity equation" + alias "Q = VA"
- "Manning's equation" + alias "Gauckler-Manning", "Gauckler-Manning-Strickler", "Manning-Strickler", "Strickler"
- "Moment of momentum" + alias "Euler turbine equation", "Euler pump equation"
- "Belanger equation" + alias "hydraulic jump equation"

### flu-minor-loss-fittings (now 41 answers)

Answers added:
- Long radius elbow (T3) aliases "long sweep", "sweep", "long radius bend"
- Faucet (T3) aliases "tap", "spigot", "hose bib"
- Venturi meter (T4) aliases "venturi"
- Nozzle (T4) aliases "flow nozzle", "spray nozzle"
- Manhole (T4) aliases "junction box", "manhole junction", "access hole" — Junction and manhole losses in storm sewer design (e.g., FHWA HEC-22).
- Corporation stop (T5) aliases "corp stop"
- Curb stop (T5) aliases "curb valve"

Aliases added to existing answers:
- "Elbow" + alias "90 degree bend", "90", "short radius elbow", "standard elbow"
- "Tee" + alias "T"
- "Gate valve" + alias "gate"
- "Check valve" + alias "check"
- "Ball valve" + alias "ball"
- "45 degree elbow" + alias "45"
- "Reducer" + alias "bushing", "reducing bushing"

### flu-open-channel-terms (now 75 answers)

Answers added:
- Flow depth (T0) aliases "depth", "y", "water depth"
- Average velocity (T0) aliases "velocity", "mean velocity", "V"
- Discharge (T0) aliases "flow rate", "volumetric flow rate"
- Uniform flow (T1)
- Subcritical flow (T1) aliases "subcritical", "tranquil flow"
- Supercritical flow (T1) aliases "supercritical", "rapid flow", "shooting flow"
- Critical flow (T1)
- Flow area (T1) aliases "area", "cross-sectional area", "A", "wetted area"
- Trapezoidal channel (T1) aliases "trapezoidal section"
- Rectangular channel (T1) aliases "rectangular section"
- Water surface profile (T2) aliases "GVF profile", "free surface profile", "water surface"
- Critical velocity (T2) aliases "Vc"
- Critical slope (T2) aliases "Sc"
- Stage (T2) aliases "water surface elevation", "WSE", "water level"
- Tailwater (T2) aliases "TW", "tailwater depth"
- Headwater (T2) aliases "HW", "headwater depth"
- Side slope (T2) aliases "side slope ratio"
- Triangular channel (T2) aliases "triangular section", "V-shaped channel"
- Rating curve (T2) aliases "stage-discharge curve", "stage-discharge", "rating"
- Weir (T2) aliases "broad-crested weir", "sharp-crested weir"
- Sluice gate (T2) aliases "underflow gate"
- Gradually varied flow (T3) aliases "GVF"
- Rapidly varied flow (T3) aliases "RVF"
- Hydraulic grade line (T3) aliases "HGL"
- Head loss in jump (T3) aliases "jump energy loss", "energy loss across jump", "head loss across jump", "energy dissipation"
- Drawdown curve (T3) aliases "drawdown", "drawdown profile"
- Stilling basin (T3)
- Channel lining (T3) aliases "lining", "riprap lining", "riprap"
- Circular channel (T3) aliases "partially full pipe", "circular section"
- Invert (T3) aliases "channel invert", "invert elevation"
- Overbank (T3) aliases "overbank flow"
- Channel transition (T3) aliases "transition", "contraction", "expansion"
- Flume (T3) aliases "Parshall flume", "critical depth flume"
- Length of jump (T4) aliases "jump length"
- Thalweg (T4)
- Velocity distribution (T4) aliases "velocity profile"
- Superelevation (T4) aliases "banking"
- Secondary currents (T5) aliases "secondary flow", "helical flow"
- Hydraulic exponent (T5)

Aliases added to existing answers:
- "Hydraulic jump" + alias "jump"
- "Manning's n" + alias "n value", "n"

### flu-gvf-profiles (now 17 answers)


Aliases added to existing answers:
- "Mild slope" + alias "subcritical slope"
- "Steep slope" + alias "supercritical slope"
- "Horizontal slope" + alias "flat slope"
- "Adverse slope" + alias "uphill slope"

### flu-pipe-network-methods (now 57 answers)

Answers added:
- Minor loss coefficients (T1) aliases "minor losses", "K values", "K factor", "loss coefficient", "K method"
- Friction factor (T1) aliases "Darcy friction factor", "f"
- Reynolds number (T1) aliases "Re"
- Relative roughness (T2) aliases "e/D"
- System curve (T2) aliases "system head curve"
- Pump curve (T2) aliases "pump characteristic curve"
- Transient analysis (T3) aliases "surge analysis", "water hammer analysis", "hydraulic transient analysis"
- Fire flow analysis (T3) aliases "fire flow"
- Spreadsheet solver (T3) aliases "Excel", "Excel Solver", "Goal Seek", "spreadsheet"
- Nomograph (T3) aliases "nomogram", "pipe flow nomograph"
- Kirchhoff's laws (T4) aliases "Kirchhoff"
- Hunter's curve (T4) aliases "fixture units", "fixture unit method", "Hunter's method", "WSFU"
- Crane TP-410 (T4) aliases "Crane", "Crane Technical Paper 410", "TP-410" — Standard reference for valve and fitting K values.
- Model calibration (T4) aliases "calibration", "pipe calibration"
- C-factor test (T4) aliases "pipe roughness test"
- Water quality modeling (T4) aliases "water age", "quality modeling", "water quality analysis"
- Fanning friction factor (T4) aliases "Fanning", "Fanning equation"
- InfoWater (T4) aliases "InfoWater Pro"
- SewerGEMS (T4)
- StormCAD (T4)
- AFT Fathom (T5) aliases "Fathom"
- PIPE-FLO (T5)
- Serghides equation (T5) aliases "Serghides"

Aliases added to existing answers:
- "Hazen-Williams equation" + alias "C factor", "Hazen-Williams C"
- "Hardy Cross method" + alias "loop method", "loop equations"
- "Hydrant flow test" + alias "pitot gauge"
- "Node method" + alias "continuity at nodes", "junction equation", "node continuity"

### flu-pump-system-terms (now 66 answers)

Answers added:
- Flow rate (T0) aliases "capacity", "discharge", "Q", "pump capacity"
- Centrifugal pump (T1) aliases "centrifugal"
- Friction head (T2) aliases "friction loss", "head loss", "major losses"
- Minor losses (T2) aliases "fitting losses"
- Pump speed (T2) aliases "rpm", "speed", "rotational speed"
- Motor horsepower (T2) aliases "motor size", "motor power"
- Positive displacement pump (T2) aliases "positive displacement", "PD pump"
- Pump station (T2) aliases "lift station", "pumping station", "booster station"
- Velocity head (T3)
- Vapor pressure (T3) aliases "vapour pressure"
- Discharge head (T3) aliases "static discharge head"
- Suction head (T3) aliases "static suction head", "flooded suction"
- Water hammer (T3) aliases "surge", "hydraulic transient", "pressure surge"
- Check valve (T3)
- Throttling (T3) aliases "throttle valve", "throttling valve", "throttle"
- Motor efficiency (T3)
- Pump selection chart (T3) aliases "coverage chart", "tombstone chart", "selection chart"
- Foot valve (T4)
- Vortexing (T4) aliases "vortex formation", "air-entraining vortex"
- Air binding (T4) aliases "air lock"
- Air entrainment (T4)
- Service factor (T4)
- Mechanical seal (T4) aliases "seal", "shaft seal"
- Volute (T4) aliases "volute casing"
- Eccentric reducer (T4) aliases "flat-on-top reducer"
- Pump intake design (T4) aliases "pump sump", "sump design", "intake design", "intake"
- Cycle time (T4) aliases "starts per hour", "pump cycling"
- Control levels (T4) aliases "pump on level", "pump off level", "float switch"
- Radial thrust (T5)
- Axial thrust (T5)
- Power factor (T5)
- Inducer (T5)

Aliases added to existing answers:
- "Total dynamic head" + alias "head", "pump head"
- "Brake horsepower" + alias "horsepower"
- "Shutoff head" + alias "dead head"
- "Water horsepower" + alias "hydraulic power"
- "Priming" + alias "prime"
- "Wire-to-water efficiency" + alias "overall efficiency"

### flu-weir-types (now 41 answers)

Answers added:
- Fixed weir (T3) aliases "fixed crest weir"
- Effluent weir (T3) aliases "clarifier weir", "clarifier effluent weir", "effluent launder weir"
- Low-head dam (T3) aliases "run-of-river dam"
- Rock weir (T3) aliases "boulder weir"
- Check dam (T3)
- Long-crested weir (T4) aliases "long crested"
- Inflatable weir (T4) aliases "rubber weir", "rubber dam", "inflatable dam"
- Movable weir (T4) aliases "crest gate", "gated weir"
- CSO weir (T4) aliases "combined sewer overflow weir", "sewer overflow weir", "overflow weir"
- Drop structure (T4) aliases "drop weir", "grade control structure"
- Narrow-crested weir (T4) aliases "narrow crested"
- Oblique weir (T4) aliases "skew weir", "skewed weir", "diagonal weir"
- Needle weir (T5) aliases "needle dam"
- W-weir (T5)
- Cross vane (T5)

Aliases added to existing answers:
- "Ogee weir" + alias "Creager profile", "Creager"
- "Circular weir" + alias "morning glory"

### flu-hydraulic-structures (now 67 answers)

Answers added:
- Outlet works (T2) aliases "outlet structure", "outlet"
- Floodwall (T2)
- Detention pond (T2) aliases "detention basin", "retention pond", "stormwater pond"
- Orifice (T2) aliases "orifice plate", "outlet orifice"
- Morning glory spillway (T3) aliases "shaft spillway", "glory hole", "bell-mouth spillway"
- Diversion tunnel (T3) aliases "tunnel"
- Aqueduct (T3)
- Cofferdam (T3)
- Outlet valve (T3) aliases "valve", "gate valve", "needle valve"
- Trash rack (T3) aliases "bar screen"
- Headworks (T3) aliases "canal headworks"
- Cross regulator (T3) aliases "regulator", "check structure", "canal check"
- Turnout (T3) aliases "canal turnout", "farm turnout"
- Riser structure (T3) aliases "riser", "principal spillway riser", "outlet riser"
- Pump station (T3) aliases "pumping station", "pumping plant"
- Wicket gate (T4)
- Crest gate (T4) aliases "spillway crest gate"
- Ski jump (T4) aliases "flip bucket", "ski-jump spillway"
- Plunge pool (T4)
- Baffled chute (T4) aliases "baffled apron drop", "baffled chute drop"
- Impact basin (T4) aliases "USBR Type VI", "impact stilling basin"
- Rock vane (T4) aliases "J-hook vane", "J-hook"
- Training wall (T4) aliases "guide wall"
- Fish screen (T4)
- Butterfly valve (T4)
- Howell-Bunger valve (T5) aliases "fixed cone valve", "Howell Bunger"
- Hollow jet valve (T5)
- Ring follower gate (T5)
- Dentated sill (T5)
- Bendway weir (T5)

Aliases added to existing answers:
- "Sluice gate" + alias "gate"
- "Stilling basin" + alias "hydraulic jump basin"
- "Groin" + alias "wing dam", "wing dike", "spur dike"

### flu-culvert-terms (now 72 answers)

Answers added:
- Corrugated metal pipe (T1) aliases "CMP", "corrugated metal", "corrugated steel pipe"
- Reinforced concrete pipe (T1) aliases "RCP"
- Square-edge inlet (T2) aliases "square edge", "square edged", "square-edged inlet", "headwall square edge"
- HW/D ratio (T2) aliases "HW/D", "headwater-to-diameter ratio"
- HDPE pipe (T2) aliases "HDPE", "corrugated plastic pipe"
- Critical depth (T2) aliases "dc", "yc"
- Normal depth (T2) aliases "yn"
- Culvert slope (T2) aliases "barrel slope", "slope"
- Exit loss (T2) aliases "outlet loss"
- Friction loss (T2) aliases "barrel friction loss"
- Manning's n (T2) aliases "roughness", "n value"
- Submerged inlet (T2) aliases "submerged entrance"
- Outlet velocity (T2) aliases "exit velocity", "velocity"
- Design flow (T2) aliases "design discharge"
- Full flow (T3) aliases "flowing full", "pressure flow"
- Partly full flow (T3) aliases "part full", "partly full", "partially full"
- Unsubmerged inlet (T3) aliases "unsubmerged"
- Submerged outlet (T3)
- Free outlet (T3) aliases "free outfall"
- Weir flow (T3)
- Orifice flow (T3)
- Energy dissipator (T3) aliases "stilling basin", "outlet energy dissipator"
- Outlet scour (T3) aliases "scour hole", "scour", "local scour"
- Culvert length (T3) aliases "barrel length", "length"
- Rise and span (T3) aliases "rise", "span"
- Freeboard (T3)
- End treatment (T3) aliases "safety end treatment", "safety end", "SET"
- Sedimentation (T3) aliases "sediment", "siltation", "silting"
- Drop inlet (T3) aliases "drop inlet culvert"
- Hydraulic grade line (T3) aliases "HGL"
- Energy grade line (T3) aliases "EGL"
- Culvert nomograph (T3) aliases "nomograph", "inlet control nomograph", "HDS-5 nomograph"
- Safety grate (T4) aliases "safety bars"
- Trash rack (T4) aliases "debris rack"
- Low-water crossing (T4) aliases "dip crossing", "vented ford"
- Skew angle (T4) aliases "skew", "culvert skew"
- Fall (T4) aliases "depressed inlet", "inlet depression" — Depression of the inlet below the streambed (FHWA HDS-5).

Aliases added to existing answers:
- "Box culvert" + alias "cast-in-place box", "CIP box"

### flu-pumps-turbines (now 70 answers)

Answers added:
- Pitcher pump (T2) aliases "manual pitcher pump"
- Fire pump (T2)
- Rotary pump (T3) aliases "rotary"
- Radial flow pump (T3) aliases "radial pump"
- Volute pump (T3) aliases "volute"
- Multistage pump (T3) aliases "multistage"
- Double-suction pump (T3) aliases "double suction"
- Inline pump (T3) aliases "vertical inline pump"
- Circulator pump (T3) aliases "circulating pump", "circulator"
- Non-clog pump (T3) aliases "solids handling pump", "non-clog"
- Slurry pump (T3)
- Metering pump (T3) aliases "dosing pump", "chemical feed pump"
- AODD pump (T3) aliases "AODD", "air-operated double diaphragm pump", "double diaphragm pump"
- Concrete pump (T3)
- Single-stage pump (T4) aliases "single stage"
- Vane pump (T4) aliases "sliding vane pump", "rotary vane pump"
- Chopper pump (T4)
- Vortex pump (T4) aliases "recessed impeller pump", "recessed impeller"
- Dredge pump (T4)
- Magnetic drive pump (T4) aliases "mag drive pump", "mag drive"
- Tubular turbine (T4) aliases "S-turbine", "tube turbine"
- Hydrokinetic turbine (T4) aliases "kinetic turbine", "tidal turbine", "in-stream turbine"
- Vacuum pump (T4)
- Wellpoint pump (T4)
- Diffuser pump (T5) aliases "diffuser-type pump"
- Bellows pump (T5)
- Canned motor pump (T5) aliases "canned pump"
- Can pump (T5) aliases "can-type pump"
- Liquid ring pump (T5) aliases "liquid ring vacuum pump"
- Noria (T5)
- Chain pump (T5)

Aliases added to existing answers:
- "Vertical turbine pump" + alias "line shaft turbine", "lineshaft pump"
- "Bulb turbine" + alias "pit turbine"
- "Water wheel" + alias "breastshot wheel"

### flu-flow-phenomena (now 71 answers)

Answers added:
- Erosion (T1) aliases "abrasion", "pipe wear"
- Clogging (T1) aliases "blockage", "plugging", "clog"
- Backflow (T1)
- Head loss (T1) aliases "pressure drop", "friction loss", "friction", "energy loss"
- Flooding (T1)
- FOG buildup (T2) aliases "FOG", "grease buildup", "grease", "fats oils and grease"
- Root intrusion (T2) aliases "roots", "tree roots"
- Infiltration and inflow (T2) aliases "I&I", "I/I", "infiltration", "inflow"
- Low pressure (T2) aliases "low water pressure", "pressure deficiency"
- Surcharging (T2) aliases "surcharge", "sewer surcharge", "surcharged pipe"
- Sewer overflow (T2) aliases "overflow", "SSO", "CSO", "sanitary sewer overflow", "combined sewer overflow"
- Sediment transport (T2) aliases "bed load", "suspended load"
- Exfiltration (T3)
- Back-siphonage (T3) aliases "siphoning"
- Cross connection (T3)
- Choked flow (T3) aliases "choking", "choke"
- Backwater (T3) aliases "backwater effect"
- Pipe vibration (T3) aliases "vibration", "noise", "flow-induced vibration"
- Aggradation (T3)
- Degradation (T3) aliases "channel degradation", "bed degradation", "incision"
- Meandering (T3) aliases "meander"
- Bank erosion (T3)
- Ice jam (T3)
- Debris jam (T3) aliases "debris", "debris accumulation", "drift"
- Eddies (T3) aliases "eddy currents"
- Drawdown (T3) aliases "drawdown curve"
- Negative pressure (T3) aliases "vacuum", "subatmospheric pressure"
- Resonance (T4) aliases "pulsation"
- Stratification (T4) aliases "density stratification", "thermal stratification"
- Short-circuiting (T4)
- Dead zones (T4) aliases "stagnant zones", "stagnation"
- Water age (T4)
- Headcut (T4) aliases "headcutting"
- Pipe flotation (T4) aliases "flotation", "buoyancy", "uplift", "pipe uplift"
- Standing wave (T4) aliases "stationary wave"
- Cross waves (T4) aliases "shock waves", "oblique jump", "oblique hydraulic jump"
- Hydraulic drop (T4)
- Frazil ice (T5)

Aliases added to existing answers:
- "Water hammer" + alias "hammer", "pipe knocking", "hydraulic shock"
- "Biofilm" + alias "fouling"
