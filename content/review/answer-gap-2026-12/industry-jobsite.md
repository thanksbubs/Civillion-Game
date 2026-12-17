# industry-jobsite: answer-gap fill report

Totals: +519 answers, +245 aliases (813 → 1332 answers). Removed exactly one existing alias as instructed: "bosun chair" on "Boatswain's chair" (redundant-alias validator warning). No other existing answer or alias removed or retiered; no prompt fields changed.
Checks: `content:validate --topic industry-jobsite` 0 errors, 0 warnings (the pre-existing warning is fixed). `content:sweep` 0 flagged; both allow-list entries (person → Competent person, chair → Boatswain's chair) still hit, so neither is stale. vitest content/match/sweep pass.

Method: 20 input files (~2,800 brainstormed inputs) run through the real matcher; misses went from 1,332 to 318. The remaining misses are inputs I judged invalid for the prompt, too generic (vague by design), or brand names only.

## Facts verified online
- osha.gov 1926.1415 (crane safety devices): crane level indicator, boom stops, jib stops, foot pedal brake locks, outrigger jack holding valves, rail clamps and rail stops, horn.
- osha.gov 1926.1416 (operational aids): anti two-block, boom hoist limiting device, boom angle or radius indicator, load moment (rated capacity) indicator/limiter, load weighing device, outrigger position sensor, hoist drum rotation indicator.
- osha.gov 1926.1408(b)(4) (power lines): proximity alarm, dedicated spotter, range control warning device, range limiting device, insulating link/device.
- OSHA Subpart P (1926.650–652 and Appendices A–F) terms (protective system, support system, walkways, water accumulation, adjacent structures, emergency rescue equipment, visual and manual tests, granular/cohesive/submerged/saturated/cemented soil, slope ratios 3/4:1 at 53°, 1:1 at 45°, 1½:1 at 34°, trench jacks, pneumatic shoring): from my knowledge of the regulation; I did not re-fetch the 1926.651/652 text this session, so spot-check if desired.
- OSHA 1926.106 (ring buoys), 1926.850(a) (engineering survey before demolition), 1926.1424 (swing radius barricades): regulation knowledge.
- Trade, union and association names and acronyms (AISC, NRCA, NRMCA, PCA, NAPA, IEC, PHCC, ACCA, CFMA, ASPE, CPWR, NTCA, Mason Contractors Association of America, UA Local 669 Road Sprinkler Fitters) and jobsite slang: domain knowledge; none are code facts.

## Sweep fixes on my own additions
- Removed aliases "cell phone" (Distraction; "phone" hit), "company safety program" (core key "company"), "Little Giant" ("little" hit), "A-frame" on the crane-part "Gantry" (normalizes to bare "frame"), "controls" (Control levers; bare "control"), "left"/"right" (Left or right on the staking prompt).

## Left out on purpose
- Equipment prompt: generator, air compressor, light tower, welder (portable, not heavy equipment), semi, flatbed, service truck.
- Unions/associations: ASCE, NSPE, AIA, ACEC, ACI, NFPA, PMI, USGBC, ASSP, ENR (professional societies, publications or safety bodies, not construction industry associations or unions); SEIU (not a construction union).
- Slang: vulgar or derogatory terms; plain technical terms (pour, slump, screed, cold joint) that are jargon but not slang.
- Formwork: rebar, mesh/WWR, curing products (reinforcement or curing, not formwork or rebar accessories).

## Things for the coordinator to decide
- Some bare words are now exact aliases because they genuinely name the answer in that prompt: "water" (Drinking water, Temporary water), "rock" (Sheetrock slang), "concrete" (Cement mason), "pump" (Pump location), "slope" (Slope ratio), "key" (map Legend), "crane" (Crane collapse in the hazard prompt). The sweep lists them as legitimate exact hits.
- Existing prompt job-excavation-trench-safety has "Competent person" (T1) listed last, after the T5 answers, and job-scaffold-ladder-type has "Boatswain's chair" (T4) last; ordering only matters for tie-breaks, so I left them where they are.
- "welding gloves" now fuzzy-matches "Welding leathers" (via "welding sleeves"); it used to partial-match "Gloves". Both are defensible.

## Per-prompt changes
### job-heavy-construction-equipment (40 → 66)
Added answers:
- T2 Plate compactor (vibratory plate; vibratory plate compactor; plate tamper)
- T3 Power shovel (front shovel; steam shovel; electric shovel; mining shovel)
- T3 Dredge (dredger; cutter suction dredge; hydraulic dredge)
- T3 Belly dump (bottom dump; bottom dump trailer; belly dump trailer)
- T3 Lowboy (lowboy trailer; low loader; lowbed trailer)
- T3 Concrete batch plant (batch plant; concrete plant)
- T3 Asphalt plant (hot mix plant; asphalt batch plant; drum mix plant)
- T3 Rock crusher (crusher; jaw crusher; cone crusher; crushing plant; mobile crusher)
- T3 Volumetric mixer (volumetric concrete mixer; volumetric truck)
- T3 Stump grinder
- T3 Fuel truck (fuel and lube truck; lube truck)
- T3 Street sweeper (sweeper; pickup broom; power broom; road sweeper)
- T4 Screening plant (screener; screen plant; trommel; trommel screen)
- T4 Radial stacker (stacker; stacking conveyor; conveyor)
- T4 Material handler (scrap handler)
- T4 Gradall (grade all; telescopic excavator; wheeled excavator) — Brand of excavator with a telescoping boom, common on highway ditch and slope work.
- T4 Forestry mulcher (mulcher; mulching head)
- T4 Feller buncher
- T4 Clamshell (clamshell bucket; clam; clamshell excavator)
- T4 Side dump (side dump trailer; side dump truck)
- T4 Line striper (striping truck; pavement marking truck; line striping machine)
- T4 Curb machine (slipform curb machine; curb and gutter machine; curber)
- T4 Shotcrete rig (shotcrete machine; gunite machine; shotcrete pump)
- T4 Drill jumbo (jumbo; tunnel jumbo) — Multi-boom drilling rig for drilling tunnel faces for blasting.
- T5 Jet grouting rig (jet grout rig; jet grouting)
- T5 Deep soil mixing rig (soil mixing rig; DSM rig; soil mixer)
Aliases added:
- Excavator: hoe; long-reach excavator; hydraulic excavator
- Bulldozer: crawler tractor; crawler dozer; track-type tractor
- Backhoe: TLB; tractor loader backhoe
- Crane: rough terrain crane; mobile crane; crawler crane
- Roller: rubber tire roller; pneumatic roller; pneumatic tire roller; tamping foot roller; walk-behind roller; trench roller
- Scraper: push-pull scraper; elevating scraper
- Pile driver: diesel hammer; impact hammer; vibratory hammer
- Drill rig: auger; auger rig; earth auger; drilled shaft rig; foundation drill; caisson drill

### job-ppe-jobsite-safety-measure (46 → 68)
Added answers:
- T2 Safety signs (signs; warning signs; danger signs; safety signage)
- T2 Shoring (trench shoring; hydraulic shoring)
- T3 Machine guarding (machine guard; guards; guarding; blade guard; saw guard)
- T3 Seat belt
- T3 Life jacket (PFD; personal flotation device; life vest; life preserver; work vest)
- T3 Welding leathers (welding jacket; leathers; welding sleeves; welding apron)
- T3 Flame-resistant clothing (FR clothing; FRC; fire resistant clothing; fire-retardant clothing; FR shirt)
- T3 Stair rails (handrail; stair railing)
- T3 Tag line
- T3 Wheel chocks (chocks; chock blocks)
- T3 Shade (shade tent; sun shade; shade structure; cooling tent)
- T3 Drinking water (water; hydration; water cooler; water station)
- T4 Ring buoy (life ring; life buoy) — OSHA 1926.106 requires ring buoys with line when working over or near water.
- T4 Insulating gloves (rubber insulating gloves; lineman gloves; dielectric gloves; electrical gloves; voltage-rated gloves)
- T4 Arc flash suit (arc flash PPE; arc-rated clothing; arc rated PPE; arc suit)
- T4 Chainsaw chaps (chaps; saw chaps)
- T4 SCBA (self-contained breathing apparatus; air pack; supplied air respirator; SAR)
- T4 Dust collection (dust extraction; vacuum dust collection; HEPA vacuum; dust shroud; shroud and vacuum) — Shroud and vacuum on a saw or grinder: an OSHA Table 1 silica control.
- T4 Warning lights (flashing lights; amber lights; strobe light; beacon; warning beacon)
- T4 Backup camera (rearview camera)
- T5 Proximity warning system (proximity sensor; proximity alarm; proximity detection)
- T5 Falling object protective structure (FOPS) — Overhead guard on equipment cabs against falling rock and debris.
Aliases added:
- Safety vest: high visibility clothing; hi-vis clothing; hi-vis shirt; high-vis shirt
- Steel-toe boots: composite toe boots; composite toes; safety toe boots
- Safety glasses: safety specs; safety eyewear
- Respirator: PAPR; powered air-purifying respirator; half mask; full-face respirator; half-mask respirator
- Personal fall arrest system: fall protection
- Guardrails: midrail; top rail

### job-crane-type (35 → 45)
Added answers:
- T1 Hydraulic crane (telescopic crane; telescopic boom crane; telescoping crane; hydro crane; hydraulic boom crane; tele crane)
- T4 Pedestal crane (offshore crane; offshore pedestal crane; platform crane)
- T4 Ship crane (deck crane; shipboard crane)
- T4 Mobile harbor crane (harbour crane; harbor crane; port crane; mobile harbour crane)
- T4 Rubber-tired gantry crane (RTG; rubber tired gantry; rubber tyred gantry; RTG crane)
- T4 Rail-mounted gantry crane (RMG; rail mounted gantry; RMG crane)
- T4 Underhung crane (underhung bridge crane; under running crane)
- T4 Monorail crane (monorail; monorail hoist)
- T4 City crane (city-type crane; compact mobile crane)
- T5 Wall crane (wall-mounted crane; wall traveling crane; wall jib crane)
Aliases added:
- All-terrain crane: AT
- Floating crane: crane vessel; crane ship; heavy lift vessel; semi-submersible crane vessel; SSCV

### job-crane-part-safety-device (39 → 63)
Added answers:
- T2 Horn (warning horn; crane horn) — Required safety device on cranes (OSHA 1926.1415).
- T3 Main hoist (main line; main hoist line; main drum)
- T3 Auxiliary hoist (aux hoist; auxiliary line; aux line; whip line)
- T3 Swing brake (slew brake)
- T3 Cribbing (blocking; crane cribbing)
- T3 Crane level indicator (level indicator; bubble level; level gauge) — Required safety device on cranes (OSHA 1926.1415).
- T3 Hoist limit switch (limit switch; upper limit switch; upper hoist limit; hoist limit)
- T3 Hook swivel (swivel)
- T3 Control levers (joystick; crane controls)
- T3 Ballast (base ballast; ballast blocks)
- T3 Crane foundation (tower crane foundation; tower crane base; crane base; mast base)
- T4 Swing lock (house lock; slew lock; swing pin)
- T4 Swing motor (slewing motor; slew motor; swing drive; slew drive)
- T4 Swing radius barricade (swing barricade; counterweight barricade; swing radius barrier) — Marks off the counterweight's swing area (OSHA 1926.1424).
- T4 Proximity alarm (power line proximity alarm; power line warning device) — One of the OSHA 1926.1408 power line encroachment measures.
- T4 Range limiting device (range limiter; range control warning device; range control) — Warns or stops the operator before the boom reaches a set limit (OSHA 1926.1408).
- T4 Load weighing device (load indicator; weight indicator; load cell; dynamometer)
- T4 Anti-collision system (anti collision; zoning system; zone limiter; collision avoidance system) — Keeps overlapping tower cranes and their loads from striking each other.
- T4 Gantry (boom gantry; gantry frame) — The frame on a lattice crane's upperworks that carries the boom hoist reeving.
- T4 Travel alarm (swing alarm; motion alarm)
- T5 Hoist drum rotation indicator (drum rotation indicator; drum indicator) — OSHA 1926.1416 Category II operational aid.
- T5 Insulating link (insulated link; insulating device) — Insulator between the load line and the load (OSHA 1926.1408).
- T5 Becket (dead end; rope dead end; becket point) — The fixed anchor point for the dead end of a hoist rope, often on the hook block.
- T5 Rail clamps (rail stops) — Required on rail-mounted equipment (OSHA 1926.1415).
Aliases added:
- Outriggers: outrigger jacks; outrigger beams; outrigger cylinders
- Boom angle indicator: boom angle or radius indicator; radius indicator

### job-rigging-hardware-sling-hitch (39 → 45)
Added answers:
- T3 Fiber rope sling (rope sling; rope; manila rope; synthetic rope sling; fibre rope sling)
- T3 Eye-and-eye sling (eye and eye; EE sling)
- T3 Beam trolley (trolley; geared trolley; plain trolley)
- T4 Self-locking hook (self-closing hook; positive locking hook; locking hook)
- T4 Connecting link (hammerlock; coupling link; Hammerlok)
- T4 Eye splice (hand splice; hand-tucked splice; spliced eye)
Aliases added:
- Shackle: screw pin shackle; round pin shackle; screw-pin anchor shackle
- Chain sling: chain; grade 80 chain; grade 100 chain; alloy chain
- Web sling: polyester sling; polyester web sling
- Basket hitch: single wrap basket; double basket; double wrap basket
- Padeye: lifting eye; lift lug
- Flemish eye: mechanical splice

### job-excavation-trench-safety (44 → 72)
Added answers:
- T2 Protective system
- T2 Soil classification (soil type; classifying soil)
- T2 Underground utilities (underground installations; buried utilities; utility lines)
- T2 Barricades (barriers; warning system)
- T3 Visual test (visual analysis; visual soil test)
- T3 Manual test (manual soil test)
- T3 Water accumulation (standing water; water in trench; seepage; water seepage; seeping water)
- T3 Granular soil (granular; cohesionless soil)
- T3 Cohesive soil (cohesive)
- T3 Walkways (crossover; trench crossing)
- T3 Guardrails
- T3 Trench plate (steel plate; road plate; plating)
- T3 Emergency rescue equipment (rescue equipment; emergency rescue)
- T3 Angle of repose
- T3 Support of excavation (SOE; excavation support; earth retention; support system)
- T3 Soldier pile and lagging (soldier piles; lagging)
- T3 Underpinning
- T4 Adjacent structures (stability of adjacent structures; adjacent buildings)
- T4 Submerged soil (submerged)
- T4 Saturated soil (saturated)
- T4 Trench jack (screw jack)
- T4 Pneumatic shoring (air shoring; pneumatic shores)
- T4 Tiebacks (tieback anchors; ground anchors)
- T4 Soil nail wall (soil nail; soil nailing)
- T4 Cofferdam
- T4 Slurry wall (diaphragm wall)
- T4 Secant pile wall (secant pile; tangent pile wall)
- T5 Cemented soil (cemented)
Aliases added:
- Spoil pile: 2-foot rule; two-foot rule; 2 feet; spoil setback
- Means of egress: 4-foot rule; 25 feet; 25-foot rule; ladder within 25 feet; stairway; stairs
- Type A soil: 3/4:1; 0.75:1; 53 degrees
- Type B soil: 1:1; 45 degrees
- Type C soil: 1.5H:1V; 1.5:1; 34 degrees
- Hazardous atmosphere: oxygen deficient atmosphere; oxygen deficiency; low oxygen
- Dewatering: groundwater
- Cross braces: bracing; trench bracing; cross bracing

### job-construction-trade (42 → 62)
Added answers:
- T2 Surveyor (survey crew; land surveyor; rodman; instrument man; chainman; party chief)
- T2 Flooring installer (floor layer; floor coverer; carpet layer; carpet installer; floor installer; hardwood floor installer)
- T2 Landscaper (landscaping; landscape laborer)
- T2 Demolition worker (demo worker; demolition; demo; wrecker)
- T2 Flagger (flagman; traffic control; traffic control technician)
- T3 Heavy equipment mechanic (diesel mechanic; equipment mechanic; heavy duty mechanic)
- T3 Fence installer (fence builder; fencer)
- T3 Waterproofer (waterproofing)
- T3 Low-voltage technician (low voltage; low voltage electrician; communications technician; data cabler; structured cabling)
- T3 Solar installer (PV installer; solar)
- T3 Siding installer (siding)
- T3 Concrete pump operator (pump operator)
- T3 Driller (well driller; drill operator; drill rig operator)
- T3 Pipe layer (pipe crew; utility pipe layer)
- T4 Acoustical ceiling installer (ceiling installer; acoustical carpenter; ceiling mechanic)
- T4 Cabinetmaker (cabinet installer; millwork installer)
- T4 Fireproofer (fireproofing; spray fireproofing applicator)
- T4 Paperhanger (wallpaper hanger; wallcovering installer)
- T4 Commercial diver (diver; underwater welder)
- T5 Steeplejack — Works on steeples, chimneys and stacks at height.
Aliases added:
- Ironworker: steel erector; structural ironworker
- Laborer: labor; general laborer
- Mason: stonemason; block layer
- Operating engineer: excavator operator
- Cement mason: concrete worker; concrete
- Sheet metal worker: tinsmith
- Glazier: glass installer; glass worker; glazer
- Tile setter: marble setter; tile and marble setter
- HVAC technician: HVAC; refrigeration mechanic; refrigeration
- Rodbuster: rebar worker; rebar installer; rebar ironworker
- Plasterer: stucco; stucco mason; stucco plasterer

### job-construction-union-association (35 → 49)
Added answers:
- T3 AISC (American Institute of Steel Construction)
- T4 NRCA (National Roofing Contractors Association)
- T4 NRMCA (National Ready Mixed Concrete Association)
- T4 PCA (Portland Cement Association)
- T4 NAPA (National Asphalt Pavement Association)
- T4 IEC (Independent Electrical Contractors)
- T4 PHCC (Plumbing-Heating-Cooling Contractors)
- T4 Sprinkler Fitters union (Road Sprinkler Fitters; Local 669; sprinkler fitters) — UA Local 669, the national fire sprinkler fitters' local.
- T5 ACCA (Air Conditioning Contractors of America)
- T5 CFMA (Construction Financial Management Association)
- T5 ASPE (American Society of Professional Estimators)
- T5 CPWR (Center for Construction Research and Training) — Research and training arm of North America's Building Trades Unions.
- T5 NTCA (National Tile Contractors Association)
- T5 Mason Contractors Association (Mason Contractors Association of America; Masonry Contractors Association)
Aliases added:
- NAHB: Home Builders Association; HBA
- Bricklayers union: tile layers union
- Painters union: glaziers union; glaziers

### job-jobsite-slang (40 → 68)
Added answers:
- T1 Heads up — Shouted warning to look out, often for something coming from above.
- T1 Roach coach (gut truck; lunch truck; taco truck) — The food truck that visits the site at break time.
- T1 Bobcat — Any skid steer loader, from the brand name.
- T1 Blacktop — Asphalt pavement.
- T2 Trackhoe (hoe) — A tracked excavator.
- T2 Sheetrock (rock) — Drywall, from the USG brand name.
- T2 Skilsaw (skill saw) — Any handheld circular saw, from the brand name.
- T2 Sawzall (saws all) — Any reciprocating saw, from the Milwaukee brand name.
- T2 Cheater bar (cheater; cheater pipe) — A pipe slipped over a wrench handle for extra leverage.
- T2 Super — The superintendent.
- T2 Greenhorn (greenie; new guy) — A new, inexperienced worker.
- T2 Snap a line (snapping a line) — Mark a straight line with a chalk line.
- T3 Pan — A wheel tractor-scraper.
- T3 Whip line (whip) — A crane's auxiliary hoist line.
- T3 Toenail (toenailing) — Nailing at an angle through the side of one member into another.
- T3 Sister (sistering; sister joist) — Fasten a new member alongside a damaged one.
- T3 Cripple (cripple stud) — A short stud above or below an opening.
- T3 Rocker — A drywall hanger.
- T3 Mudder — A drywall taper and finisher.
- T3 Red tag (red tagged) — Tag marking equipment, a scaffold or work as unsafe or failed.
- T3 Persuader (big hammer) — A big hammer or sledge.
- T3 Pusher — A foreman or lead hand who keeps a crew moving.
- T3 Rained out (rainout; rain day) — Work called off for weather.
- T4 Straw boss — A working foreman or lead hand.
- T4 Walking boss — A general foreman over several crews.
- T4 Bug holes — Small surface voids on formed concrete.
- T4 Fresno (fresno trowel) — A long-handled finishing trowel for slabs.
- T4 Dog everything — Crane hand signal: pause and lock all motions.
Aliases added:
- Porta-john: honey bucket; blue room; porta-jon; Johnny on the spot
- Two-by: 2x4; 2x6; two by four
- Doghouse: job shack; shack; change shack
- Punch out: punch list

### job-hand-power-tool (48 → 103)
Added answers:
- T1 Hand saw (crosscut saw)
- T1 Pliers (lineman's pliers; linesman pliers; channel locks; tongue and groove pliers)
- T2 Framing square (carpenter's square; steel square; square)
- T2 Table saw (jobsite table saw)
- T2 Jigsaw (saber saw; sabre saw)
- T2 Locking pliers (vise grips; vice grips)
- T2 Socket wrench (ratchet; socket set; sockets)
- T2 Post hole digger (clamshell digger)
- T2 Rake (asphalt rake; landscape rake; lute)
- T2 Pickaxe (pick; mattock)
- T2 Broom (push broom)
- T2 Staple gun (stapler; hammer tacker)
- T2 Chisel (cold chisel; wood chisel)
- T2 Mallet (rubber mallet; dead blow hammer)
- T2 Hacksaw
- T2 Cutting torch (torch; oxy-acetylene torch; oxy-fuel torch)
- T2 Welder (welding machine; stick welder; MIG welder)
- T2 Caulk gun (caulking gun)
- T2 Paintbrush
- T2 Chainsaw
- T2 Wire strippers (strippers)
- T2 Wire cutters (diagonal cutters; dikes; side cutters; diagonal pliers)
- T2 String line (mason line; dry line)
- T2 Air compressor (compressor)
- T3 Router
- T3 Power planer (planer; electric planer; hand planer)
- T3 Hex key (allen wrench; allen key)
- T3 Axe (ax; hatchet)
- T3 File (rasp; metal file)
- T3 Rebar cutter (rebar bender; rebar cutter and bender; rebar shear)
- T3 Heat gun
- T3 Paint sprayer (sprayer; airless sprayer)
- T3 Mixing drill (mud mixer; paddle mixer; mixer; drill mixer)
- T3 Power trowel (helicopter; trowel machine; ride-on trowel)
- T3 Edger (concrete edger; edging tool)
- T3 Groover (jointer; concrete groover; jointing tool)
- T3 Hand screed (screed; screed board; straightedge; strike-off)
- T3 Come-along (cable puller)
- T3 Multimeter (voltmeter)
- T3 Voltage tester (non-contact voltage tester; tick tester)
- T3 Crimper (crimping tool)
- T3 Total station
- T3 Transit (builder's transit; transit level)
- T3 Cat's paw (nail puller)
- T3 Tile saw (wet saw)
- T3 Oscillating tool (multi tool; oscillating multi-tool)
- T3 Drywall saw (jab saw; keyhole saw)
- T3 Drywall T-square (T-square; drywall square)
- T3 Taping knife (drywall knife; mud knife)
- T3 Putty knife
- T3 Floor scraper (scraper)
- T4 Darby
- T4 Fresno (fresno trowel)
- T4 Nibbler
- T4 Spiral saw (Rotozip; rotary cutout tool; cutout tool)

### job-concrete-truck-pump-term (37 → 55)
Added answers:
- T1 Pour (pouring; concrete pour; placement; placing)
- T1 Cubic yards (yards; yardage; CY)
- T2 Batching (batch; batched; batch time)
- T2 Batch plant (plant; ready-mix plant; concrete plant)
- T2 Pump operator (pump op; pumper)
- T3 Dispatch (dispatcher; dispatching)
- T3 Remote control (remote; pump remote; boom remote)
- T3 Hoseman (hose handler)
- T3 Pour rate (placement rate; yards per hour; pumping rate)
- T3 Mixing speed (mix speed)
- T3 Segregation (segregated)
- T3 Cold joint
- T4 Pistons (pumping pistons; delivery pistons; rams)
- T4 Gasket (clamp gasket; coupling gasket)
- T4 Pumpability (pumpable mix; pump mix)
- T4 Z-fold boom (Z fold; Z-boom; Z folding boom)
- T5 Roll-and-fold boom (roll and fold; R-fold)
- T5 Water box — Water bath between the hydraulic and material cylinders that cools and flushes the pistons.
Aliases added:
- Chute: fold-over chute
- Priming: priming grout; lubricating slurry; lube slurry
- Agitating speed: rpm; drum rpm

### job-jobsite-hazard (42 → 87)
Added answers:
- T1 Dust (airborne dust; dust exposure)
- T2 Chemical exposure (chemicals; hazardous chemicals; hazardous materials; hazmat; chemical burns)
- T2 Heavy equipment (mobile equipment; moving equipment; struck by equipment)
- T2 Ladder falls (ladders; falls from ladders)
- T2 Cuts (lacerations; sharp objects; sharp edges)
- T2 Burns (hot surfaces)
- T2 Flying debris (flying particles; flying objects; eye injury)
- T2 Power tools (power tool injuries; tool injuries)
- T2 Utility strike (gas line; gas leak; underground utilities; buried utilities; utility line strike; natural gas)
- T2 Poor housekeeping (housekeeping; debris; clutter; uneven ground; uneven surfaces)
- T3 Scaffold collapse (scaffold; scaffold failure)
- T3 Structural collapse (collapse; building collapse)
- T3 Explosions (blast)
- T3 Equipment rollover (rollover; tip-over)
- T3 Amputation
- T3 Compressed gas (compressed gas cylinders; gas cylinders)
- T3 Sun exposure (UV; UV radiation; sunburn; skin cancer)
- T3 Fatigue (worker fatigue)
- T3 High winds (wind)
- T3 Lightning
- T3 Icy surfaces (ice; snow; slippery surfaces; icy conditions)
- T3 Puncture wounds (nails; stepping on nails; puncture; protruding nails)
- T3 Hot work (welding; cutting and welding)
- T3 Unguarded machinery (moving parts; rotating parts; entanglement; loose clothing; unguarded equipment)
- T3 Nail gun injuries (nail gun)
- T3 Diesel exhaust (diesel fumes; exhaust fumes; DPM)
- T3 Solvents (solvent vapors; VOCs)
- T3 Cement burns (concrete burns; alkali burns; wet cement; cement dermatitis)
- T4 Weld flash (arc eye; welder's flash; flash burn)
- T4 Kickback (saw kickback)
- T4 Impairment (drugs; alcohol; drug use; substance abuse)
- T4 Distraction (distracted driving)
- T4 Wood dust
- T4 Mold (mould)
- T4 Lyme disease (ticks; tick bites)
- T4 Snakes (snake bites; venomous snakes)
- T4 Insect stings (bees; wasps; insects; bee stings)
- T4 Poison ivy (poison oak; poisonous plants)
- T4 Whole-body vibration (WBV)
- T5 Workplace violence
- T5 Ionizing radiation (radiation; nuclear gauge) — Nuclear density gauges used for compaction testing carry radioactive sources.
- T5 PCBs (PCB; polychlorinated biphenyls) — Found in old caulk, paint and electrical gear during renovation and demolition.
- T5 Mercury
- T5 Cadmium
- T5 Manganese (manganese fumes)
Aliases added:
- Electrocution: electrical; electricity
- Caught-in or -between: crushed; crush; crushing; crush injury
- Trench collapse: excavation
- Heat stress: heat; dehydration
- Backing vehicles: run over; run over by equipment
- Cold stress: cold
- Crane collapse: crane
- Ergonomic injury: lifting; heavy lifting; back injury; back strain; manual lifting
- Rebar impalement: rebar
- Work zone traffic: traffic
- Hand-arm vibration: vibration

### job-construction-staking-mark (39 → 80)
Added answers:
- T1 Elevation (elev; EL; elevation stake)
- T2 Finished floor elevation (FF; FFE; finished floor; finish floor)
- T2 Slope ratio (2:1; 3:1; 4:1; slope)
- T2 Manhole (MH)
- T3 Top of slope (top of bank; TOB; TOS)
- T3 Top of wall (TW; TOW)
- T3 Top of footing (TF; TOF)
- T3 Top of concrete
- T3 Catch basin (CB)
- T3 Storm drain (SD; storm; storm sewer)
- T3 Sanitary sewer (SS; sanitary; sewer; SAN)
- T3 Water line (water main; WL)
- T3 Inlet (drop inlet; curb inlet)
- T3 Culvert
- T3 Gridline (column line; building line)
- T3 Rough grade (RG)
- T3 Top of pavement (TP; top of asphalt)
- T3 Left or right (LT; RT)
- T3 Radius (R; RAD)
- T3 Crown (crown of road; CR)
- T3 Ditch bottom (ditch; bottom of ditch; DB)
- T3 Monument (survey monument; MON)
- T3 Sidewalk (SW; walk)
- T4 Bottom of wall (BW; BOW)
- T4 Lip of gutter (LG; LOG; gutter line; gutter)
- T4 Gas line (gas main)
- T4 Catch point (catch)
- T4 Superelevation (super; SE)
- T4 Point on tangent (POT)
- T4 Point on curve (POC)
- T4 Fence line
- T4 Easement (ESMT; easement line)
- T4 Limits of disturbance (LOD; limits of construction; construction limits)
- T4 Wetland flag (wetland; wetland boundary)
- T4 Pink survey paint (pink paint; pink) — Pink marks temporary survey points in the APWA uniform color code.
- T5 Point of reverse curvature (PRC; point of reverse curve)
- T5 Point of compound curvature (PCC; point of compound curve)
- T5 Tangent to spiral (TS)
- T5 Spiral to curve (SC)
- T5 Curve to spiral (CS)
- T5 Spiral to tangent (ST)
Aliases added:
- Offset stake: O/S; OS
- Property pin: iron rod; rebar; cap; iron pipe
- Utility locate marks: orange paint; red paint; yellow paint; green paint; purple paint
- Witness stake: guard stake; guard lath
- Whiskers: ribbon; flagging tape
- PK nail: nail

### job-formwork-rebar-accessory (39 → 62)
Added answers:
- T1 Lumber (2x4; dimensional lumber; 2x lumber; form lumber; form board)
- T2 Form panels (forms; wall forms)
- T2 Shoring (shores; post shores; shore posts)
- T2 Edge form (slab edge form)
- T2 Dowel bar (dowel; smooth dowel)
- T2 Vapor retarder (vapor barrier; poly; visqueen; plastic sheeting)
- T2 Rebar caps (mushroom caps; safety caps)
- T2 Column form
- T3 Gang form (ganged forms)
- T3 Steel-ply forms (Symons; steel ply)
- T3 Aluminum forms (aluminum form panels)
- T3 Steel forms
- T3 Reshoring (reshores)
- T3 Falsework
- T3 OSB (oriented strand board)
- T3 Expansion joint filler (expansion joint; expansion joint material; fiber board; isolation joint; joint filler)
- T3 Form clamp (column clamp; form clips)
- T4 Joint former (zip strip; plastic joint former; control joint strip)
- T4 Flying form (table form; flying table)
- T4 Jump form (climbing form; climbing formwork)
- T4 Slip form (slip forming)
- T4 Cone plug (tie hole plug; cone patch)
- T4 Stripping bar (form stripping bar)
Aliases added:
- Rebar chair: rebar support; bar support

### job-safety-program-document (40 → 71)
Added answers:
- T2 Safety manual (safety program; corporate safety manual; safety policy)
- T2 Equipment inspection (daily equipment inspection; pre-use inspection; pre-shift inspection; pre-operation inspection)
- T2 Days without incident (days since last accident; days without an accident; days without injury)
- T3 Safety observation (observation card; observation)
- T3 First aid case (first aid log)
- T3 Man-hours (worker hours; hours worked; exposure hours)
- T3 Sign-in sheet (safety sign in; attendance sheet)
- T3 Training records (training matrix; training log; certifications)
- T3 Annual crane inspection (crane inspection; crane certification; annual inspection)
- T3 Operator certification (NCCCO; CCO; crane operator certification)
- T3 Drug testing (drug test; drug and alcohol policy; drug screen)
- T3 Workers' compensation (workers comp; workers comp claim)
- T3 OSHA inspection
- T3 Hazard assessment (PPE hazard assessment; risk assessment)
- T3 Heat illness prevention plan (heat plan; heat illness plan)
- T4 Rigger qualification (rigger certification; qualified rigger)
- T4 Signal person qualification (signal person certification; qualified signal person)
- T4 Energized electrical work permit (energized work permit; electrical work permit)
- T4 Accident prevention plan (APP) — The site safety plan required on US Army Corps of Engineers jobs (EM 385-1-1).
- T4 IIPP (injury and illness prevention program) — Written safety program required of every California employer.
- T4 Return-to-work program (light duty; modified duty; return to work)
- T4 Safety alert (lessons learned)
- T4 Disciplinary policy (discipline policy)
- T4 OSHA citation (citation)
- T4 Chemical inventory (chemical list)
- T4 Fire prevention plan
- T4 Fire watch
- T4 Safety incentive program (safety incentive; safety award; safety bingo)
- T5 EM 385-1-1 (EM 385; Corps safety manual) — US Army Corps of Engineers Safety and Health Requirements Manual.
- T5 Lagging indicators
- T5 Severity rate (lost workday severity rate)
Aliases added:
- Toolbox talk: safety meeting; weekly safety meeting; pre-shift meeting; huddle; safety huddle
- OSHA 301: 301
- DART rate: days away
- Lost time incident rate: LTI; lost time incident

### job-scaffold-ladder-type (44 → 56)
Added answers:
- T2 Boom lift (aerial lift; manlift; cherry picker; JLG; MEWP; aerial work platform; AWP; mobile elevating work platform)
- T2 Fiberglass ladder (fibreglass ladder)
- T2 Aluminum ladder (aluminium ladder)
- T3 Wood ladder (wooden ladder)
- T3 Telescoping ladder (telescopic ladder)
- T3 Twin stepladder (double-sided stepladder; two-sided stepladder)
- T3 Personnel platform (personnel basket; man basket; crane basket; work basket)
- T5 Orchard ladder (tripod ladder)
- T4 Hop-up (hop-up platform)
- T4 Cantilever scaffold (cantilevered scaffold)
- T4 Birdcage scaffold
- T4 Rope ladder
Aliases added:
- Frame scaffold: pipe scaffold; pipe staging; tubular scaffold
- Rolling scaffold: Perry scaffold; Perry
- Suspended scaffold: hanging scaffold
- Swing stage: gondola
- System scaffold: Kwikstage; modular scaffold
- Articulating ladder: multi purpose ladder; combination ladder
Removed from existing:
- Boatswain's chair: bosun chair

### job-site-logistics-plan-item (42 → 75)
Added answers:
- T1 Building footprint (footprint; building outline)
- T2 North arrow
- T2 Adjacent streets (streets; street names)
- T2 Barricades (barriers; jersey barriers; K-rail; concrete barrier)
- T3 Scale (graphic scale; scale bar)
- T3 Legend (key)
- T3 Phasing (phases; construction phasing; sequence)
- T3 Maintenance of traffic (MOT; traffic control plan; TCP)
- T3 Detour (detour route)
- T3 Lane closure (road closure; street closure)
- T3 Sidewalk closure (sidewalk detour)
- T3 Temporary road (temporary access road; temp road)
- T3 Temporary water (water; temp water; water connection)
- T3 Fire extinguishers
- T3 Site lighting (lighting; light towers; temporary lighting)
- T3 Recycling (recycling bins; recycling area; waste sorting)
- T3 Evacuation route (emergency exit)
- T3 Hand wash station (wash station; handwashing station)
- T3 Adjacent buildings (existing buildings; neighbors; adjacent properties)
- T3 Excavation limits (excavation; limits of excavation)
- T3 Limits of disturbance (LOD; limits of construction; work limits)
- T3 Stormwater controls (stormwater; SWPPP; BMPs; stormwater BMPs)
- T3 Equipment parking (equipment storage; equipment yard)
- T3 Scaffolding (scaffold)
- T3 Existing utilities (underground utilities; gas line; manholes; catch basins; storm drains)
- T4 AED (defibrillator)
- T4 Eyewash station (eyewash)
- T4 Guard shack (gatehouse; security booth; guard booth)
- T4 Sediment basin (sediment trap; sediment pond)
- T4 Check dams
- T4 Dewatering (dewatering wells; discharge point)
- T4 Truck turnaround (turnaround; turnaround area)
- T4 Debris netting (netting; safety netting)
Aliases added:
- Laydown area: material storage
- Gate: ingress; egress; access points
- Tool crib: storage container
- Flagger station: flagman
- Sidewalk shed: overhead protection
- Fuel storage: fuel; fueling station
- Pump location: pump; concrete pump; pump truck; boom pump

### job-fastener-concrete-anchor (43 → 59)
Added answers:
- T1 Nut (hex nut; heavy hex nut)
- T1 Washer (lock washer; flat washer)
- T2 Wood screw (deck screw)
- T2 Joist hanger
- T3 Sheet metal screw (self-tapping screw)
- T3 Hurricane tie (hurricane clip; rafter tie; hurricane strap)
- T3 Hold-down (holdown; HDU)
- T3 Strap tie (strap; metal strap)
- T3 Cotter pin (split pin)
- T4 Direct tension indicator (DTI; load indicating washer; squirter DTI)
- T4 Socket head cap screw (cap screw; SHCS)
- T4 Double-end stud (stud bolt)
- T4 Mudsill anchor (sill anchor)
- T4 Truss plate (gang nail; nail plate; gang nail plate)
- T4 Clevis pin
- T4 Pole barn nail (post frame nail)
Aliases added:
- Anchor bolt: cast-in anchor; cast-in-place anchor; headed anchor bolt
- Wedge anchor: KB-TZ
- Adhesive anchor: rebar dowel
- Concrete screw: Titen; Titen HD
- Powder-actuated pin: Ramset pin; gas-actuated fastener; gas actuated
- Common nail: 16d; 16 penny; 8d; 10d; sixteen penny
- Plastic anchor: rawlplug

### job-demolition-method-equipment (39 → 67)
Added answers:
- T2 Bulldozer (dozer)
- T2 Wheel loader (loader; front-end loader)
- T2 Dump truck
- T2 Dumpster (roll-off; roll off container)
- T2 Crane (crane dismantling)
- T2 Saw cutting (saw cut; concrete sawing; slab saw; flat saw; flat sawing; road saw)
- T2 Concrete saw (cutoff saw; demo saw; quickie saw)
- T2 Pry bar (crowbar; wrecking bar)
- T2 Asbestos abatement (abatement; hazmat abatement)
- T2 Dynamite
- T3 Chainsaw
- T3 Chipping hammer (chipping gun; rivet buster)
- T3 Reciprocating saw (sawzall; recip saw)
- T3 Backhoe
- T3 Material handler (scrap handler)
- T3 Lead abatement
- T3 Hazardous materials survey (hazmat survey; pre-demolition survey; asbestos survey)
- T3 Dust control (water spray; misting cannon; dust suppression; DustBoss)
- T3 Blaster (shotfirer; blaster in charge)
- T3 Drill and blast (drilling and blasting)
- T3 Detonator (blasting cap)
- T3 Concrete recycling (recycling; RCA; recycled aggregate; crushed concrete)
- T4 Engineering survey — OSHA 1926.850(a) requires one by a competent person before any demolition starts.
- T4 Debris netting (netting; containment netting)
- T4 Screening plant (screener; screening)
- T4 Pile extraction (pile pulling; vibratory extractor)
- T4 Hydraulic bursting (bursting; hydraulic burster)
- T5 Nonel (shock tube; nonelectric detonator)
Aliases added:
- Wrecking ball: crane and ball; ball and crane; drop ball
- Hoe ram: impact hammer
- High-reach excavator: long reach excavator; long reach
- Expansive grout: Dexpan; chemical demolition; nonexplosive demolition
- Mobile crusher: impact crusher

### job-construction-permit-inspection (40 → 79)
Added answers:
- T2 Roofing permit (roof permit; reroof permit)
- T2 Gas permit (gas line permit; fuel gas permit)
- T2 Plan review (plan check)
- T3 Fence permit
- T3 Pool permit (swimming pool permit)
- T3 Sign permit
- T3 Gas pressure test (gas line inspection; gas test)
- T3 Solar permit (PV permit)
- T3 Excavation permit (trench permit)
- T3 Crane permit (crane placement permit)
- T3 Lane closure permit (work zone permit; traffic control permit)
- T3 Site plan approval (site plan review)
- T3 Land disturbance permit (erosion control permit; land disturbance)
- T3 Erosion control inspection (SWPPP inspection; stormwater inspection)
- T3 Septic permit
- T3 Masonry inspection (grout inspection)
- T3 Welding inspection
- T3 Concrete inspection
- T3 Subgrade inspection (grade inspection; proof roll; proof rolling)
- T3 Compaction testing (compaction inspection; density testing)
- T3 Soils inspection (geotechnical inspection)
- T3 Pier inspection (drilled pier inspection; drilled shaft inspection; pile inspection)
- T3 Pressure test (hydrostatic test; air test; water test)
- T3 Temporary power inspection (temp pole inspection; temp power)
- T4 Temporary use permit
- T4 Conditional use permit (CUP)
- T4 Coastal permit (CAMA permit; coastal development permit)
- T4 Well permit
- T4 Water heater permit
- T4 Backflow test (backflow inspection)
- T4 Low-voltage permit
- T4 Elevator inspection (elevator permit)
- T4 Boiler inspection (boiler permit)
- T4 Bolting inspection (high-strength bolting inspection)
- T4 Shower pan inspection (pan inspection)
- T4 Grounding inspection (ground inspection; Ufer inspection)
- T4 Accessibility inspection (ADA inspection)
- T4 Health department inspection (health inspection)
- T5 Nationwide permit (NWP) — A general Army Corps Section 404 permit for common minor activities.
Aliases added:
- Right-of-way permit: sidewalk closure permit
- Underground plumbing inspection: underslab inspection
- Stormwater permit: SWPPP
- Section 404 permit: wetland permit
- FAA Form 7460-1: 7460
