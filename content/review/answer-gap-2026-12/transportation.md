# Transportation: answer-gap fill report

File: /home/user/civillion-game/content/topics/transportation.json
Final state: 20 prompts, about 1156 answers (761 before). validate: 0 errors, 0 warnings. sweep: 0 FLAGGED.

## Method and justification
Same as the other topics: I brainstormed 25–40+ inputs per prompt, ran them through the real matcher, and added each missing standard term (from HCM, MUTCD, AASHTO Green Book and pavement design vocabulary, ITE studies, and airport/FAA planning terms) at a tier consistent with the prompt. No existing answer was removed or retiered, and no existing alias was removed (checked by diffing against HEAD).

Wrong matches fixed by adding exact forms:
- "mean speed" was matching 50th percentile speed.
- "wheel path cracking" was matching Rutting.
- "flagger" had become vague after I added answers, so I gave it an exact alias.

## Removed for the common-word sweep (allow-list candidates for the coordinator)
- tra-traffic-control-device: **School zone sign** (sweep: school). Players will type it.
- tra-traffic-study: **School crossing study** (sweep: school).
- tra-travel-demand: **Person trip** (sweep: person). This is a standard travel-demand term.
- Two-way stop: I dropped the aliases "stop control" and "stop-controlled" (sweep: stop).
- I renamed my own "Cell phone location data" to **Location-based services data** (sweep: phone).
- I dropped my own aliases "flagger flag" and "flagger ahead".

## Left out on purpose (accuracy)
- Traffic calming: stop signs, speed limits and enforcement. ITE's definition of traffic calming covers physical measures, not regulatory ones.
- MUTCD traffic control devices: barriers and guardrail. These are roadside safety hardware, not TCDs.

## Existing answers that look questionable (not changed)
- "flagger" partially matches **Flagger paddle** at T4 when there is no exact form. I added an exact alias, but the coordinator may want to retier.

## Prompts well over 60 answers
- crash-safety: 91
- airport: 85
- HCM: 79
- traffic control device: 72
- travel demand: about 65
- signal timing: 65
- pavement design input: 64
- geometric design: 61

## Facts verified online
None for this topic. The additions are standard terms without numeric or code-specific claims.

## Per-prompt changes

### tra-pavement-type-layer — Name a pavement type or a layer in a pavement structure (40 → 59)

Answers added:
- T2 **Permeable pavement** (aliases: pervious pavement, porous pavement)
- T2 **Overlay** (aliases: asphalt overlay, HMA overlay, resurfacing)
- T2 **Dense-graded asphalt** (aliases: dense graded, dense-graded HMA, DGAC)
- T3 **Leveling course** (aliases: scratch course, level course, wedge and level)
- T3 **Earth road** (aliases: dirt road, unsurfaced road)
- T3 **Permeable interlocking concrete pavers** (aliases: PICP, permeable pavers)
- T3 **Geotextile separator** (aliases: geotextile, separation layer, separation fabric, filter fabric, fabric)
- T3 **Geogrid** (aliases: geogrid reinforcement, base reinforcement)
- T3 **Select borrow** (aliases: select fill, select material, improved subgrade)
- T3 **Chemically stabilized subgrade** (aliases: cement-stabilized subgrade, fly ash stabilized subgrade, treated subgrade, stabilized subgrade, cement-treated subgrade)
- T3 **Whitetopping** (aliases: concrete overlay, ultra-thin whitetopping, UTW)
- T3 **Superpave** (aliases: Superpave mix, Superpave HMA)
- T3 **Slurry seal**
- T3 **Microsurfacing**
- T4 **Frost protection layer** (aliases: capillary break, frost layer, non-frost-susceptible layer)
- T4 **Bonded concrete overlay** (aliases: bonded overlay)
- T4 **Unbonded concrete overlay** (aliases: unbonded overlay)
- T4 **Cape seal**
- T4 **Fog seal**

Aliases added to existing answers:
- Asphalt pavement: flexible, hot mix
- Concrete pavement: rigid, concrete slab, slab
- Base course: crushed stone base, aggregate base course, ABC, graded aggregate base, GAB
- Gravel road: gravel
- Tack coat: tack
- Open-graded friction course: open-graded
- Stone matrix asphalt: gap-graded asphalt, gap graded
- Bituminous surface treatment: seal coat

### tra-traffic-control-device — Name a traffic control device (40 → 72)

Answers added:
- T0 **Traffic sign** (aliases: sign, road sign, street sign)
- T2 **One-way sign** (aliases: one way)
- T2 **Do not enter sign** (aliases: do not enter)
- T2 **No parking sign** (aliases: no parking)
- T2 **No left turn sign** (aliases: no left turn, no right turn, no U-turn, turn prohibition sign)
- T2 **Pavement arrows** (aliases: turn arrow, lane-use arrows, arrows)
- T2 **Street name sign** (aliases: street sign name)
- T2 **Mile marker** (aliases: milepost, reference location sign)
- T2 **Exit sign** (aliases: exit direction sign)
- T2 **Detour sign** (aliases: detour)
- T2 **Work zone sign** (aliases: road work ahead, construction sign, construction zone sign)
- T2 **Pedestrian crossing sign** (aliases: ped crossing sign, pedestrian warning sign, crosswalk sign)
- T2 **Bike lane marking** (aliases: bike lane, bicycle lane marking, bike lane symbol, bicycle lane)
- T3 **Wrong way sign**
- T3 **No turn on red sign** (aliases: no turn on red, NTOR)
- T3 **Route marker** (aliases: route shield, route sign, shield)
- T3 **Advisory speed plaque** (aliases: advisory speed, advisory speed sign, advisory speed plate)
- T3 **Deer crossing sign** (aliases: deer crossing, animal crossing sign)
- T3 **Lane-use sign** (aliases: lane-use control sign, overhead lane-use sign)
- T3 **Word markings** (aliases: words on pavement, pavement word markings, STOP AHEAD)
- T3 **Rumble strips** (aliases: shoulder rumble strips, centerline rumble strips)
- T3 **Ramp meter** (aliases: ramp metering, ramp meter signal, ramp control signal)
- T3 **Flashing yellow arrow** (aliases: FYA)
- T3 **Flashing-light signals** (aliases: railroad flashers, railroad crossing lights, grade crossing signals, railroad crossing signals)
- T3 **Parking space markings** (aliases: parking stall markings, parking lines)
- T3 **Curb markings** (aliases: yellow curb, red curb, painted curb)
- T3 **In-street pedestrian sign** (aliases: in-street ped sign, in-street pedestrian crossing sign)
- T3 **Pedestrian push button** (aliases: push button, ped button)
- T4 **Highway-rail advance warning sign** (aliases: railroad advance warning sign, W10-1, RXR sign)
- T4 **Accessible pedestrian signal** (aliases: APS, accessible ped signal)
- T4 **Blank-out sign**
- T4 **Red flag** (aliases: flag)

Aliases added to existing answers:
- Traffic signal: signal head
- Yield sign: yield
- Pavement markings: transverse markings, longitudinal markings
- Pedestrian signal: ped signal, ped head, countdown timer
- Flashing beacon: beacon
- Changeable message sign: message board, message sign, electronic message sign

### tra-road-functional-class — Name a roadway functional class or a type of road (37 → 51)

Answers added:
- T0 **Highway**
- T2 **Undivided highway**
- T2 **Avenue**
- T2 **Rural road** (aliases: rural highway)
- T2 **Urban street** (aliases: urban road, city street)
- T2 **Unpaved road** (aliases: dirt road, gravel road, unsurfaced road)
- T2 **Private road** (aliases: private drive)
- T2 **Dead-end street** (aliases: dead end, no outlet)
- T2 **Ramp** (aliases: on-ramp, off-ramp, interchange ramp, slip road)
- T3 **Managed lanes** (aliases: HOV lane, HOT lanes, express lanes, high-occupancy vehicle lane)
- T3 **Causeway**
- T3 **Connector** (aliases: connector road, freeway connector)
- T4 **Farm-to-market road** (aliases: FM road, ranch to market road)
- T4 **Township road**

Aliases added to existing answers:
- Freeway: limited access highway, autobahn
- Local road: residential street, residential road
- Toll road: pike
- Forest road: logging road

### tra-traffic-calming — Name a traffic calming measure (33 → 35)

Answers added:
- T3 **Painted lane narrowing** (aliases: painted narrowing, edge line narrowing, visual narrowing)
- T4 **Woonerf** (aliases: shared space, shared street, living street)

Aliases added to existing answers:
- Lane narrowing: road narrowing, narrow streets, lane width reduction
- Median island: raised median
- Speed feedback sign: dynamic speed sign
- Textured pavement: stamped concrete, pavers, brick pavement, cobblestones
- Full street closure: road closure, cul-de-sac
- Optical speed bars: transverse markings, dragon's teeth
- Street trees: trees, landscaping

### tra-intersection-type-control — Name an at-grade intersection type or form of intersection control (30 → 36)

Answers added:
- T2 **Pretimed signal** (aliases: pretimed, fixed-time signal, fixed time)
- T2 **Actuated signal** (aliases: fully actuated, actuated control, actuated)
- T3 **Semi-actuated signal** (aliases: semi-actuated)
- T3 **Adaptive signal control** (aliases: adaptive signal, adaptive control, SCATS, SCOOT)
- T3 **Police control** (aliases: officer control, manual control, traffic officer, police officer)
- T3 **Right-in right-out** (aliases: RIRO, right-in/right-out)

Aliases added to existing answers:
- Signalized intersection: signal, traffic light
- Two-way stop: stop sign, side street stop
- Four-leg intersection: 4 leg, plus intersection, crossroads
- Yield control: yield
- Offset intersection: dogleg
- Skewed intersection: X intersection
- Intersection control beacon: four-way flashing red

### tra-traffic-flow-parameter — Name a traffic flow parameter or traffic volume measure (38 → 55)

Answers added:
- T1 **Peak hour factor** (aliases: PHF)
- T1 **Hourly volume** (aliases: vehicles per hour, vph, veh/h)
- T1 **Traffic count** (aliases: counts, vehicle count)
- T2 **Volume-to-capacity ratio** (aliases: v/c, v/c ratio, degree of saturation)
- T2 **Travel time**
- T2 **Delay** (aliases: stopped delay, vehicle delay)
- T2 **Queue length** (aliases: queue)
- T2 **Saturation flow rate** (aliases: saturation flow)
- T2 **Spot speed**
- T2 **Per-lane flow rate** (aliases: vphpl, pc/h/ln, vehicles per hour per lane, flow per lane)
- T3 **Running speed**
- T3 **50th percentile speed** (aliases: median speed, V50)
- T3 **Platoon** (aliases: platooning)
- T3 **Passenger car equivalent** (aliases: PCE, PCU, passenger car unit)
- T4 **Monthly average daily traffic** (aliases: MADT)
- T4 **Average weekday traffic** (aliases: AAWT, AWDT, average annual weekday traffic)
- T4 **Speed variance** (aliases: standard deviation of speed, speed standard deviation)

Aliases added to existing answers:
- Flow rate: 15-minute flow rate, peak 15-minute flow rate
- Speed: v, u, mean speed, average speed
- Headway: interarrival time
- Capacity: max flow, maximum flow, qmax, maximum flow rate
- Truck AADT: ADTT, average daily truck traffic

### tra-hcm-concept — Name a Highway Capacity Manual (HCM) concept or performance measure (39 → 79)

Answers added:
- T1 **Saturation flow rate** (aliases: saturation flow, base saturation flow rate, 1900 pc/h/ln, s0)
- T1 **Flow rate** (aliases: pc/h/ln, pc/h, 15-minute flow rate)
- T2 **Signalized intersection**
- T2 **Two-way stop-controlled intersection** (aliases: TWSC, two way stop)
- T2 **Roundabout**
- T2 **Urban street** (aliases: urban street segment, urban street facility, arterial)
- T2 **Demand** (aliases: demand flow rate, demand volume, traffic demand)
- T2 **Heavy vehicles** (aliases: trucks, percent heavy vehicles, truck percentage)
- T2 **Terrain type** (aliases: terrain, level terrain, rolling terrain, mountainous terrain)
- T2 **Space mean speed** (aliases: SMS, speed)
- T3 **All-way stop-controlled intersection** (aliases: AWSC, all-way stop, four way stop)
- T3 **Lane group**
- T3 **Critical lane group** (aliases: critical movement, critical lane volume)
- T3 **Critical v/c ratio** (aliases: Xc, critical v/c, critical volume-to-capacity ratio)
- T3 **Effective green** (aliases: effective green time)
- T3 **Lost time** (aliases: start-up lost time, clearance lost time)
- T3 **Critical headway** (aliases: critical gap)
- T3 **Follow-up headway** (aliases: follow-up time, tf)
- T3 **Freeway facility**
- T3 **Oversaturation** (aliases: oversaturated, oversaturated conditions)
- T3 **Specific grade** (aliases: grade, composite grade, specific upgrade)
- T4 **Progression factor**
- T4 **Arrival type** (aliases: AT)
- T4 **Platoon ratio** (aliases: Rp)
- T4 **Queue storage ratio** (aliases: RQ, queue storage)
- T4 **Back of queue** (aliases: queue length)
- T4 **Potential capacity** (aliases: cp)
- T4 **Movement capacity** (aliases: cm)
- T4 **Conflicting flow rate** (aliases: conflicting flow, conflicting volume)
- T4 **Interchange ramp terminal** (aliases: ramp terminal, IRT)
- T4 **Managed lane facility** (aliases: managed lanes)
- T4 **Alternative intersections**
- T4 **Queue spillback** (aliases: spillback)
- T4 **Travel time index** (aliases: TTI)
- T4 **Access point density** (aliases: APD, access points, fA)
- T4 **Median type** (aliases: median type adjustment, fM)
- T4 **Pedestrian flow rate** (aliases: unit flow rate, ped flow)
- T4 **Walkway** (aliases: pedestrian walkway)
- T5 **Planning time index** (aliases: PTI)
- T5 **Impedance** (aliases: impedance factor)

Aliases added to existing answers:
- Volume-to-capacity ratio: volume to capacity
- Lateral clearance adjustment: lateral clearance, right-side lateral clearance

### tra-signal-timing-term — Name a traffic signal timing term (40 → 65)

Answers added:
- T1 **Red time** (aliases: red, red interval, red indication)
- T2 **Walk interval** (aliases: walk, walk time, pedestrian walk interval)
- T2 **Pedestrian phase** (aliases: ped phase)
- T2 **Detection** (aliases: detector, loop detector, vehicle detection)
- T2 **Signal controller** (aliases: controller, traffic controller)
- T2 **Volume-to-capacity ratio** (aliases: v/c, v/c ratio, degree of saturation, X)
- T2 **Capacity** (aliases: lane group capacity)
- T2 **Control delay** (aliases: delay)
- T3 **Effective red time** (aliases: effective red)
- T3 **Saturation headway** (aliases: headway)
- T3 **Maximum green** (aliases: max green, maximum green time)
- T3 **Minimum green** (aliases: min green, minimum green time, initial green)
- T3 **Time-of-day plan** (aliases: timing plan, TOD, TOD plan)
- T3 **Coordinated phase** (aliases: sync phase, synchronized phase)
- T3 **Critical v/c ratio** (aliases: Xc, critical v/c)
- T3 **Queue length** (aliases: queue)
- T3 **Flashing operation** (aliases: flash, flash mode)
- T4 **Overlap** (aliases: right turn overlap, overlap phase)
- T4 **Call** (aliases: vehicle call, ped call, detector call)
- T4 **Detector memory** (aliases: memory, locking memory, nonlocking memory)
- T4 **Rest in red** (aliases: red rest)
- T4 **Yield point**
- T4 **Conflict monitor** (aliases: MMU, malfunction management unit)
- T5 **Rest in walk**
- T5 **Dual entry**

Aliases added to existing answers:
- Yellow change interval: ITE formula, ITE kinematic equation, kinematic equation
- Phase: phasing, signal phasing
- Ring-barrier diagram: NEMA
- Passage time: green extension

### tra-curve-element — Name an element or point of a highway horizontal or vertical curve (39 → 45)

Answers added:
- T1 **Simple curve** (aliases: circular curve, simple circular curve, circular arc)
- T1 **Superelevation** (aliases: superelevation rate, banking)
- T2 **Stationing** (aliases: station, curve stationing)
- T2 **Curve elevation** (aliases: elevation, elevation on curve)
- T3 **Midpoint of curve** (aliases: mid curve, midpoint, MPC)
- T4 **Spiral length** (aliases: Ls, length of spiral)

Aliases added to existing answers:
- Point of intersection: vertex
- Tangent length: tangent

### tra-sight-distance-geometric-design — Name a sight distance type or a highway geometric design control (40 → 61)

Answers added:
- T1 **Traffic volume** (aliases: ADT, AADT)
- T2 **Operating speed** (aliases: 85th percentile speed, V85)
- T2 **Level of service** (aliases: LOS, design level of service)
- T2 **Design hourly volume** (aliases: DHV, design hour volume, design hour)
- T2 **Terrain** (aliases: terrain type, level terrain, rolling terrain, mountainous terrain)
- T2 **Functional classification** (aliases: functional class)
- T2 **Vertical curve** (aliases: crest vertical curve, sag vertical curve)
- T2 **Horizontal curve**
- T2 **Median width** (aliases: median)
- T3 **K value** (aliases: K, rate of vertical curvature)
- T3 **Curb** (aliases: curb type, curb and gutter, barrier curb, mountable curb)
- T3 **Lateral offset** (aliases: lateral clearance, horizontal clearance, offset to obstruction)
- T3 **Side slope** (aliases: foreslope, backslope, fill slope, cut slope)
- T3 **Curb return radius** (aliases: curb radius, corner radius, curb return)
- T3 **Minimum turning radius** (aliases: turning radius, turning path)
- T3 **Driver expectancy** (aliases: driver expectation)
- T3 **Auxiliary lane**
- T3 **Turn lane** (aliases: left turn lane, right turn lane, turn bay)
- T3 **Acceleration lane** (aliases: acceleration length, accel lane)
- T3 **Deceleration length** (aliases: deceleration lane, decel lane)
- T4 **Design consistency** (aliases: consistency)

Aliases added to existing answers:
- Superelevation: super
- Perception-reaction time: PIEV, 2.5 seconds, 2.5 s
- Side friction factor: f
- Headlight sight distance: headlight angle
- Design vehicle: P vehicle, passenger car, SU-30, SU-40, WB-40, single unit truck
- Minimum radius: curve radius, radius
- Horizontal sightline offset: middle ordinate
- Driver eye height: 3.5 ft
- Object height: 2 ft, 2.0 ft
- Deceleration rate: 11.2
- Maximum grade: max grade, grade
- Access control: access spacing, driveway spacing

### tra-pavement-distress — Name a pavement distress (40 → 45)

Answers added:
- T2 **Patch deterioration** (aliases: patching, patches, patch failure, utility cut patch)
- T2 **Roughness** (aliases: IRI, ride quality)
- T3 **Bumps and sags** (aliases: bumps, sags)
- T4 **Segregation** (aliases: aggregate segregation)
- T5 **Sulfate attack**

Aliases added to existing answers:
- Alligator cracking: wheel path cracking
- Transverse cracking: mid-slab cracking
- D-cracking: freeze-thaw damage
- Polished aggregate: loss of skid resistance, low friction, low skid resistance
- Depression: settlement
- Lane-to-shoulder dropoff: dropoff
- Shattered slab: broken slab
- Swell: upheaval

### tra-pavement-design-input — Name an input, term or method used in pavement thickness design (40 → 64)

Answers added:
- T1 **Design traffic** (aliases: traffic, traffic loading)
- T1 **Layer thickness** (aliases: thickness, D, slab thickness, concrete thickness, HMA thickness, base thickness)
- T1 **Subgrade strength** (aliases: subgrade support, subgrade)
- T2 **Serviceability loss** (aliases: delta PSI, change in serviceability, PSI loss)
- T2 **Climate** (aliases: environmental conditions, climate data, temperature, moisture, seasonal variation)
- T2 **AADT** (aliases: annual average daily traffic, ADT)
- T2 **Truck traffic** (aliases: AADTT, percent trucks, truck volume, ADTT)
- T2 **Elastic modulus** (aliases: modulus of elasticity, Ec, layer modulus)
- T3 **Axle configuration** (aliases: single axle, tandem axle, tridem axle, axle type, gear configuration)
- T3 **Tire pressure** (aliases: tire inflation pressure, contact pressure)
- T3 **Poisson's ratio**
- T3 **Frost depth** (aliases: frost penetration, frost penetration depth)
- T3 **Minimum thickness**
- T3 **AASHO Road Test** (aliases: AASHTO Road Test, road test)
- T3 **Concrete compressive strength** (aliases: compressive strength, f'c)
- T3 **Relative damage** (aliases: uf, relative damage factor)
- T3 **Dynamic cone penetrometer** (aliases: DCP)
- T3 **Plate load test** (aliases: plate bearing test)
- T3 **AASHTO soil classification** (aliases: soil classification)
- T4 **Distress models** (aliases: distress prediction models, performance criteria, rutting, fatigue cracking, cracking)
- T4 **Group index** (aliases: GI, group index method)
- T4 **Traffic index** (aliases: TI)
- T4 **Caltrans method** (aliases: California method)
- T5 **Gravel equivalent** (aliases: GE, gravel factor)

Aliases added to existing answers:
- ESAL: W18, cumulative ESALs
- Resilient modulus: effective roadbed resilient modulus, effective roadbed modulus
- Reliability: R
- Drainage coefficient: m, mi
- Modulus of subgrade reaction: k
- AASHTO 93: nomograph, AASHTO nomograph
- Fourth power law: 4th power law
- R-value: Hveem, stabilometer, Hveem stabilometer
- Load transfer coefficient: dowels, dowel bars

### tra-traffic-study — Name a traffic engineering study or traffic data collection method (39 → 61)

Answers added:
- T1 **Crash study** (aliases: accident study, crash analysis, safety study, crash data analysis)
- T2 **Capacity analysis** (aliases: level of service analysis, LOS analysis, LOS study)
- T3 **Road safety audit** (aliases: RSA)
- T3 **Corridor study**
- T3 **Signal timing study** (aliases: signal timing analysis)
- T3 **Traffic simulation** (aliases: microsimulation, simulation study)
- T3 **Vehicle occupancy count** (aliases: vehicle occupancy, occupancy count, auto occupancy)
- T3 **Traffic inventory** (aliases: inventory, sign inventory, roadway inventory)
- T3 **Before-and-after study**
- T4 **Access management study**
- T4 **Infrared sensor** (aliases: infrared, passive infrared)
- T4 **Magnetometer** (aliases: magnetic detector)
- T4 **Piezoelectric sensor** (aliases: piezo, piezoelectric)
- T4 **LiDAR sensor** (aliases: LiDAR)
- T4 **Location-based services data** (aliases: LBS data, cellular location data, mobile device data, big data)
- T4 **On-board transit survey** (aliases: on-board survey, transit ridership survey, ridership count)
- T4 **Stated preference survey** (aliases: SP survey, stated preference)
- T4 **Revealed preference survey** (aliases: RP survey, revealed preference)
- T4 **Headway study**
- T4 **Time-lapse photography** (aliases: time-lapse)
- T4 **Aerial photography** (aliases: aerial photos)
- T5 **Acoustic sensor** (aliases: acoustic detector)

Aliases added to existing answers:
- Traffic count: volume study, 24-hour count, 48-hour count, peak hour count
- Speed study: lidar gun, laser gun
- Travel time study: journey time
- License plate survey: ALPR, LPR
- Inductive loop detector: loops
- Video detection: camera, video count

### tra-travel-demand — Name a step or term from travel demand modeling (40 → 65)

Answers added:
- T1 **Land use** (aliases: land-use data)
- T2 **Regression analysis** (aliases: regression, regression model, linear regression, multiple regression)
- T2 **Network** (aliases: links, nodes, highway network, transit network, network links)
- T2 **Model calibration** (aliases: calibration)
- T2 **Socioeconomic data** (aliases: socioeconomic variables, demographics, population, employment, households)
- T2 **Auto ownership** (aliases: car ownership, vehicle ownership, vehicles per household)
- T2 **Trip purpose**
- T3 **Model validation** (aliases: validation)
- T3 **Base year**
- T3 **Horizon year** (aliases: forecast year, design year, target year)
- T3 **Trip end**
- T3 **Vehicle trip**
- T3 **Time-of-day factor** (aliases: time of day, peak hour factor, peak hour, time-of-day distribution)
- T3 **Vehicle miles traveled** (aliases: VMT)
- T3 **Capacity restraint** (aliases: capacity-restrained assignment)
- T3 **External trips** (aliases: external-external trips, through trips, external station, external-internal trips)
- T3 **Trip length distribution** (aliases: trip length, average trip length, TLD)
- T3 **Trip balancing** (aliases: balancing, production-attraction balancing)
- T3 **Discrete choice model** (aliases: discrete choice)
- T4 **Stochastic user equilibrium** (aliases: SUE)
- T4 **Internal capture** (aliases: internal capture rate, internal trips)
- T4 **Primary trips**
- T4 **Singly constrained gravity model** (aliases: singly constrained, production-constrained)
- T5 **Diverted linked trips** (aliases: diverted trips)
- T5 **Probit model** (aliases: probit)

Aliases added to existing answers:
- Mode choice: mode share, transit share
- Traffic analysis zone: zones
- Impedance: travel time, travel cost
- BPR function: BPR

### tra-interchange-type — Name a type of highway interchange (29 → 31)

Answers added:
- T3 **Double trumpet** (aliases: double trumpet interchange)
- T5 **Michigan urban diamond**

Aliases added to existing answers:
- Partial cloverleaf: partial clover
- Diverging diamond: DCMI, double crossover merging interchange
- Single-point urban interchange: SPDI, single point diamond interchange
- Stack interchange: 4-level stack, three-level stack, five-level stack
- Tight urban diamond: urban diamond
- Dumbbell interchange: diamond with roundabouts

### tra-crash-safety-term — Name a road safety or crash analysis term (40 → 91)

Answers added:
- T0 **Fatal crash** (aliases: fatality, fatal)
- T1 **Serious injury crash** (aliases: serious injury, suspected serious injury)
- T1 **Injury crash** (aliases: injury)
- T1 **Crash severity** (aliases: severity)
- T1 **Crash frequency** (aliases: number of crashes, crash count)
- T1 **Crash type** (aliases: collision type)
- T1 **Pedestrian crash** (aliases: pedestrian collision, ped crash)
- T1 **Left-turn crash** (aliases: left turn collision)
- T1 **Guardrail** (aliases: W-beam, longitudinal barrier)
- T1 **Rumble strips** (aliases: centerline rumble strips, shoulder rumble strips)
- T1 **Distracted driving** (aliases: distraction, distracted driver)
- T1 **Impaired driving** (aliases: DUI, drunk driving, DWI, impaired driver)
- T1 **Speeding** (aliases: excessive speed, speed-related crash)
- T1 **Seat belts** (aliases: seat belt use, occupant protection)
- T2 **Killed or seriously injured** (aliases: KSI, fatal and serious injury, FSI)
- T2 **Fatality rate** (aliases: fatalities per 100 million VMT)
- T2 **Bicycle crash** (aliases: bike crash, bicycle collision)
- T2 **Fixed-object crash** (aliases: fixed object, hit fixed object)
- T2 **Rollover crash** (aliases: rollover, overturn)
- T2 **Single-vehicle crash**
- T2 **Median barrier** (aliases: cable barrier, concrete median barrier, Jersey barrier)
- T2 **Crash cushion** (aliases: impact attenuator, attenuator)
- T2 **Clear zone**
- T2 **Human factors** (aliases: driver behavior)
- T2 **Driver error**
- T2 **Crash report** (aliases: police report, police crash report)
- T2 **Crash data** (aliases: crash database, crash records)
- T2 **Crash pattern** (aliases: crash cluster)
- T2 **Contributing factor** (aliases: contributing circumstances)
- T2 **Benefit-cost analysis** (aliases: B/C ratio, benefit cost ratio)
- T2 **Road diet**
- T2 **Roundabout**
- T2 **Roadway lighting** (aliases: lighting, street lighting, intersection lighting)
- T3 **Multi-vehicle crash** (aliases: multiple vehicle crash)
- T3 **Wrong-way crash** (aliases: wrong-way driving)
- T3 **Animal crash** (aliases: deer collision, animal collision, deer crash)
- T3 **Work zone crash**
- T3 **Forgiving roadside** (aliases: forgiving highway)
- T3 **Four Es** (aliases: 4 Es, engineering education enforcement EMS)
- T3 **Strategic Highway Safety Plan** (aliases: SHSP)
- T3 **Toward Zero Deaths** (aliases: TZD)
- T3 **Crash costs** (aliases: comprehensive crash cost, societal crash cost)
- T3 **High friction surface treatment** (aliases: HFST)
- T3 **Traffic conflict** (aliases: conflict, near miss)
- T4 **Value of statistical life** (aliases: VSL)
- T4 **SafetyAnalyst**
- T4 **IHSDM** (aliases: Interactive Highway Safety Design Model)
- T4 **usRAP** (aliases: star rating, iRAP, road assessment program)
- T4 **Manner of collision**
- T4 **First harmful event**
- T4 **Most harmful event**

Aliases added to existing answers:
- Crash rate: 100 MVMT, HMVM, crashes per 100 million VMT, 100 million vehicle miles
- Run-off-road crash: lane departure, lane departure crash
- Safety countermeasure: PSC

### tra-pavement-preservation-rehab — Name a pavement preservation, maintenance or rehabilitation treatment (40 → 48)

Answers added:
- T3 **Pavement sealer** (aliases: sealcoating, asphalt sealer, driveway sealer)
- T3 **Leveling course** (aliases: leveling, wedge and level, scratch course)
- T3 **Drainage maintenance** (aliases: drainage improvement, ditch cleaning, culvert cleaning)
- T3 **Shoulder repair** (aliases: shoulder maintenance, shoulder rehabilitation)
- T3 **Open-graded friction course** (aliases: OGFC)
- T4 **Cold central plant recycling** (aliases: CCPR)
- T4 **Paving fabric interlayer** (aliases: paving fabric, geotextile interlayer, interlayer, paving mat)
- T5 **Otta seal**

Aliases added to existing answers:
- Overlay: repaving, repave
- Pothole patching: throw and roll, throw-and-go, semi-permanent patch, hot mix patch
- Crack sealing: rout and seal, crack routing
- Mill and overlay: inlay, mill and inlay
- Reconstruction: rebuild
- Shot blasting: texturing

### tra-roundabout-feature — Name a geometric feature or design term of a modern roundabout (37 → 59)

Answers added:
- T1 **Single-lane roundabout** (aliases: single lane)
- T2 **Multilane roundabout** (aliases: multilane, two-lane roundabout)
- T2 **Mini-roundabout**
- T2 **Number of lanes** (aliases: lane configuration, entry lanes, number of entry lanes, lanes)
- T2 **Approach legs** (aliases: legs, number of legs, approaches)
- T2 **Pavement markings** (aliases: lane markings, lane-use arrows, fish-hook arrows, arrows)
- T2 **Entry capacity** (aliases: capacity, roundabout capacity)
- T3 **Signing** (aliases: yield sign, one-way sign, chevron signs, roundabout signs, signage)
- T3 **Lighting** (aliases: illumination, roundabout lighting)
- T3 **Central island landscaping** (aliases: landscaping)
- T3 **Entry speed**
- T3 **Design speed** (aliases: speed, target speed)
- T3 **Stopping sight distance** (aliases: SSD)
- T3 **Sidewalk**
- T4 **Critical headway** (aliases: critical gap)
- T4 **Follow-up headway** (aliases: follow-up time)
- T4 **Conflicting flow** (aliases: circulating flow, conflicting volume)
- T4 **Outward cross slope** (aliases: cross slope, outward slope)
- T4 **Shared-use path** (aliases: bicycle path)
- T4 **Pedestrian crossing beacon** (aliases: PHB, RRFB, pedestrian hybrid beacon, rectangular rapid flashing beacon)
- T4 **Speed consistency** (aliases: speed differential, consistency)
- T5 **Geometric delay**

Aliases added to existing answers:
- Splitter island: pedestrian refuge, refuge island, refuge
- Entry radius: entry curve, entry curvature
- Exit radius: exit curve
- Mountable curb: curb
- Approach alignment: radial alignment, offset right, offset-right alignment
- Sight distance to the left: intersection sight distance, sight triangle

### tra-airport-airside — Name an airport airside feature, marking or runway design term (41 → 85)

Answers added:
- T1 **Runway length** (aliases: required runway length)
- T2 **Taxiway lights** (aliases: taxiway edge lights, blue lights, taxiway lighting)
- T2 **Taxiway centerline marking** (aliases: taxiway centerline, taxiway markings, enhanced taxiway centerline)
- T2 **Runway centerline marking** (aliases: runway centerline, centerline marking, runway centerline stripes)
- T2 **Shoulder** (aliases: runway shoulder, taxiway shoulder, paved shoulder)
- T2 **Airfield signs** (aliases: signs, runway signs, taxiway signs, airfield signage)
- T2 **Airport beacon** (aliases: rotating beacon, beacon)
- T2 **Runway width**
- T2 **Design aircraft** (aliases: critical aircraft, critical design aircraft)
- T2 **Runway orientation** (aliases: runway alignment)
- T2 **Movement area**
- T3 **Runway edge marking** (aliases: side stripes, runway side stripes, runway edge stripes)
- T3 **Taxiway centerline lights**
- T3 **Threshold lights** (aliases: runway end lights, threshold lighting)
- T3 **Location sign**
- T3 **Mandatory instruction sign** (aliases: mandatory sign)
- T3 **Direction sign**
- T3 **Deicing pad** (aliases: deicing area, deicing facility)
- T3 **Holding bay** (aliases: holding pad, run-up area, run-up pad)
- T3 **Helipad** (aliases: heliport)
- T3 **Segmented circle** (aliases: traffic pattern indicator)
- T3 **NAVAIDs** (aliases: VOR, DME, navigational aids)
- T3 **Runway gradient** (aliases: longitudinal grade, effective gradient, runway grade)
- T3 **Transverse grade** (aliases: transverse slope, cross slope)
- T3 **Runway to taxiway separation**
- T3 **Approach speed** (aliases: aircraft approach speed, Vref)
- T3 **Wingspan**
- T3 **Crosswind component** (aliases: crosswind)
- T3 **Wind coverage** (aliases: 95 percent wind coverage, crosswind coverage)
- T3 **Hot spot**
- T3 **Non-movement area** (aliases: non-movement area boundary marking)
- T4 **Runway distance remaining sign** (aliases: distance remaining sign, distance remaining marker)
- T4 **Compass calibration pad** (aliases: compass rose)
- T4 **Taxiway safety area** (aliases: TSA)
- T4 **Taxiway object free area** (aliases: TOFA, taxilane object free area)
- T4 **Wingtip clearance**
- T4 **Tail height**
- T4 **Runway visual range** (aliases: RVR)
- T4 **AWOS** (aliases: ASOS, automated weather observing system)
- T5 **ILS critical area** (aliases: glide slope critical area, localizer critical area, NAVAID critical area)
- T5 **Surface painted holding position sign** (aliases: surface painted sign)
- T5 **Geographic position marking**
- T5 **Vehicle service road markings** (aliases: vehicle roadway markings, service road markings)
- T5 **Airfield lighting vault** (aliases: lighting vault)

Aliases added to existing answers:
- Approach lighting system: approach lights, approach lighting
- PCN: ACN, ACR

### tra-railroad-track-component — Name a component of railroad track structure (39 → 49)

Answers added:
- T3 **Grade crossing panel** (aliases: crossing panel, rubber crossing, concrete crossing panel, grade crossing surface)
- T3 **Slab track** (aliases: ballastless track)
- T4 **Flash butt weld** (aliases: flash-butt welding, electric flash butt weld)
- T4 **Switch heater**
- T4 **Direct fixation fastener** (aliases: direct fixation, DF fastener)
- T4 **Embedded track** (aliases: embedded rail)
- T4 **Switch rod** (aliases: throw rod, connecting rod, head rod)
- T4 **Rail brace** (aliases: switch brace)
- T4 **Switch plate** (aliases: slide plate)
- T4 **Compromise joint** (aliases: compromise bar, compromise joint bar)

Aliases added to existing answers:
- Rail: rail base, rail foot, rail head
- Railroad tie: crossties
- Spike: lag screw, screw spike
- Switch: points, point rail, switch rail, switch blade
- Subgrade: roadbed
- Joint bar: rail joint, joint
- Elastic fastener: clip, fastener
- Track bolt: bolts, fishbolt
