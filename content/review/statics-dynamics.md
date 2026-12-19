# Review: statics-dynamics

Skeptical-PE review of all 20 prompts (judged only on the topic file). Answers before: 678; after: 677.
Changes: 1 cut, 3 retiers, 10 fixes. No prompt retired; every prompt keeps ≥27 answers and all tiers 0–5 filled.

- **CUT** `sta-real-world-structure-could-model` / "Ski lift tower": most chairlift towers are tubular steel columns, not lattice trusses; not reliably a truss.
- **RETIER** `sta-force-load-draw-free-body` / "Dead load" 3→2: one of the first loads any civil student names.
- **RETIER** `sta-force-load-draw-free-body` / "Live load" 3→2: same as dead load; a reflex answer for civil engineers.
- **RETIER** `sta-frame-machine-analyze-statics` / "Stepladder" 5→3: the A-frame stepladder is a stock textbook frames problem, about as common as the folding chair.
- **FIX** `sta-force-load-draw-free-body` / "Centrifugal force": added note that it is the d'Alembert inertia force, drawn only when working in a rotating frame (not a real force on an inertial FBD).
- **FIX** `sta-frame-machine-analyze-statics` / "Balanced-arm lamp": removed alias "desk lamp" (most desk lamps are not spring-balanced linkages).
- **FIX** `sta-term-truss-analysis` / "Infinitesimal mechanism": removed alias "finite mechanism" (a finite mechanism is a different thing: it moves by a finite amount).
- **FIX** `sta-friction-concept-problem` / "Lead angle": removed alias "helix angle" (on threads and worms the helix angle is usually the complement of the lead angle).
- **FIX** `sta-kinematics-quantity-term` / "Angular velocity": removed alias "rad/s" (a unit, not the quantity).
- **FIX** `sta-sensor-force-motion-vibration` / "Radar gun": removed alias "lidar gun" (a different instrument).
- **FIX** `sta-term-finding-centroid-moment-inertia` / "Inertia ellipse": note rewritten; the old note ("radii are the radii of gyration about each centroidal axis") was imprecise. Now: the tangent parallel to any centroidal axis lies one radius of gyration from that axis.
- **FIX** `sta-law-theorem-principle-statics` / "Torricelli's principle": note tightened to the actual statement (equilibrium when the combined center of gravity cannot descend).
- **FIX** `sta-crane-lift-statics-factor` / "Sling tension": note now says θ is measured from horizontal, so T = W/(n sin θ) is unambiguous.
- **FIX** `sta-mechanism-linkage-kinematics` / "Hoeckens linkage": added note (four-bar giving approximate straight-line motion).

Checked and kept (verified): Slinch (alias blob, slugette), Hyl (metric slug, TME = 9.80665 kg), Sthene (sn, 1 kN, MTS system), Routh's rule (I = M·Σa²/3, 4, 5), Poinsot ellipsoid = inertia ellipsoid, Poinsot's wrench, Chasles' (Mozzi) screw theorem, Hart's inversor (6 bars, exact straight line), Gerber hinge, OSHA four-anchor-rod column rule.

Sources checked:
- https://en.wikipedia.org/wiki/Slug_(unit)
- https://en.wikipedia.org/wiki/Hyl_(unit)
- https://en.wikipedia.org/wiki/Sthene
- https://phys.libretexts.org/ (Routh's rule page) and https://www.johndcook.com/blog/2024/09/14/moment-of-inertia-mnemonic/
- https://en.wikipedia.org/wiki/Stretch_rule
- https://en.wikipedia.org/wiki/Poinsot%27s_ellipsoid
- https://en.wikipedia.org/wiki/Screw_theory
- https://en.wikipedia.org/wiki/Hart's_inversor
- https://en.wikipedia.org/wiki/Hoeckens_linkage
- https://structures.tcaup.umich.edu/lectures/2024/Lec14/14_324w24_GerberBeams.pdf
- https://arxiv.org/pdf/1307.4942 (Torricelli's principle)
- https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.755

## Verification pass
Spot check of 10 tier-4/5 answers (eponyms and dates first); the review log already cites sources for the items it checked. No cuts, no changes.

Verified:
- Spot check: "Quebec Bridge" (cantilever truss; collapses in 1907 and 1916): https://en.wikipedia.org/wiki/Quebec_Bridge
- Spot check: "Shukhov tower" (hyperboloid steel lattice, Moscow, 1922): https://en.wikipedia.org/wiki/Shukhov_Tower
- Spot check: "Statue of Liberty frame" (Eiffel and Koechlin's iron truss pylon): https://en.wikipedia.org/wiki/Statue_of_Liberty
- Spot check: "Maxwell's stability rule" (Maxwell 1864 counting rule): https://homepages.abdn.ac.uk/j.s.reid/pages/Maxwell/Legacy/MaxRecip.html
- Spot check: "Henneberg's method" (substitute member for complex trusses): https://eng.libretexts.org/Bookshelves/Civil_Engineering/Structural_Analysis_(Udoeyo)/01%3A_Chapters/1.05%3A_Internal_Forces_in_Plane_Trusses
- Spot check: "Kennedy's theorem" (Aronhold 1872 / Kennedy 1886; three instant centers collinear): https://en.wikipedia.org/wiki/Instant_centre_of_rotation and https://rbb.union.edu/courses/mer312/content/data/Lectures/MER312%20L11%20IC%20Aronhold%20Kennedy%20Theorem.pdf
- Spot check: "Stevinus's wreath of spheres" (clootcrans argument for the inclined plane): https://en.wikipedia.org/wiki/Simon_Stevin
- Spot check: "Lami's theorem" (each force proportional to the sine of the angle between the other two): https://en.wikipedia.org/wiki/Lami%27s_theorem
- Spot check: "Williot diagram" (graphical truss displacement construction): https://en.wikipedia.org/wiki/Williot_diagram
- Spot check: "Bow's notation" (Robert Bow, 1873): https://structurae.net/en/persons/robert-bow

## Answer-gap pass, December 2026 (review)
Reviewed 120 added answers and 147 added aliases (on existing and new answers): 0 answers cut, 0 retiered, 5 aliases cut, 3 notes rewritten.

- sta-type-support-connection-statics, "Simple support": note rewritten. The old note described a simply supported beam (pin plus roller), not the support itself.
- sta-force-load-draw-free-body, "Thermal load": cut alias "thermal stress force". It is not a real term, and a stress is not a force.
- sta-frame-machine-analyze-statics, "Balanced-arm lamp": cut alias "desk lamp". Most desk lamps are not balanced-arm frames, and the alias handed a T5 to a generic guess.
- sta-real-world-structure-could-model, "Geodesic dome": cut alias "dome". Masonry, concrete and shell domes are not trusses.
- sta-real-world-structure-could-model, "Pipe bridge": cut alias "pipe rack". Pipe racks are usually moment frames across and braced frames along their length, not trusses.
- sta-term-truss-analysis, "Pratt truss" / "Howe truss": notes reworded ("slope down toward midspan" / "slope down toward the supports"). "Toward/away from midspan" did not say which way the slope ran.
- sta-mechanism-linkage-kinematics, "Walschaerts valve gear": cut alias "Stephenson valve gear". It is a different valve gear.

Kept after checking: "Bailey bridge" (portable prefabricated truss bridge, British, 1940–41: https://en.wikipedia.org/wiki/Bailey_bridge) and "Sydney Harbour Bridge" ("The arch is composed of two 28-panel arch trusses": https://en.wikipedia.org/wiki/Sydney_Harbour_Bridge).

### Answer-gap pass: owner follow-ups
- sta-force-load-draw-free-body: added **Centripetal force** [T1] with a note that it is the net inward force (kinetic diagram), not an extra force. Without it, "centripetal force" fuzzed to Centrifugal force [T5], giving the top tier to a common slip.
- sta-check-overturning-sliding: Bookshelf T4 → T2 and Vending machine T4 → T3, so they sit nearer the new Crate/refrigerator answer [T1]; furniture tip-over is a familiar check, not a deep cut.

## Obvious-answer pass review (2026-12-18)
Skeptical-PE review of the obvious-answer pass (9 answers and 53 aliases added, 5 answers moved up a tier). 0 answers cut, 0 retiered, 7 aliases cut.

- sta-feature-rule-shear-moment-diagrams, "Jump in shear": cut aliases "point load" and "concentrated load". A load is the cause, not a feature or rule of the diagram. ("jump at point load" stays, so a bare "point load" still reaches this T0 answer through a partial match.)
- sta-feature-rule-shear-moment-diagrams, "Jump in moment": cut aliases "couple" and "applied moment" for the same reason.
- sta-kinetics-principle-method, "Work-energy principle": cut alias "kinetic energy". It is a quantity, not a principle or method.
- sta-kinetics-principle-method, "Conservation of energy": cut alias "potential energy". It is a quantity, not a principle or method.
- sta-kinetics-principle-method, "Conservation of angular momentum": cut alias "angular momentum". It is a quantity; "conservation of angular momentum" and "angular impulse and momentum" remain.

Checked and kept: the new answers Neutral axis, Law of sines / Law of cosines / Pythagorean theorem (law prompt), Impact factor (ratio of dynamic to static response is the mechanics-of-materials sense, n = 2 for a suddenly applied load is right), Overturning (crane), Door closer, Garage door mechanism, Shear wall; the remaining added aliases; and the 5 retiers up (Applied force, Acceleration due to gravity, Kinematic equations, Weather, Tilt-up panel), all needed to hold the T0/T1 caps.

## New prompts review (2026-12-18)
Skeptical-PE review of the 6 draft prompts in content/drafts/statics-dynamics.json. Every prompt run through `content:try` with typical, misspelled and wrong inputs. Redundant aliases (same key as another form) removed throughout.

- sta-amusement-ride-playground: 0 cuts, 2 retiers, 2 added (Monkey bars T2, Octopus ride T4).
  - Tilt-A-Whirl T4 → T3: a familiar ride; the chaos note is the deep part, not the name.
  - Giant pendulum T4 → T3: a bare "pendulum" lands here via core match, so T4 overpaid a common guess.
  - Alias cuts: "round up ride" on Rotor (the Round Up is a different ride, no floor drop); "turbo drop" on Space Shot (Turbo Drop is a launch-down drop tower, not an up-shot).
- sta-projectile-sport: 0 cuts, 0 retiers, 3 added (Ultimate frisbee T2, Disc golf T3, Parkour T4). Alias cut: "lawn bowls" on Bocce (bowls are rolled, never lofted).
- sta-energy-power-unit: 0 cuts, 2 retiers, 0 added. Erg T2 → T3 (CGS unit few civil students meet); Ton of refrigeration T2 → T3 (HVAC unit, not a civil staple). Added aliases "newton meter", "N-m", "Nm" (none scored before).
- sta-vibration-term: 0 cuts, 0 retiers, 5 added (Spectral acceleration T2, Damping coefficient T2, Time history analysis T3, Higher modes T3, Generalized mass T4).
  - Split "generalized mass"/"modal mass" off Effective modal mass (different quantities) into Generalized mass; split "spectral acceleration" off Response spectrum (Sa is a value read off the spectrum). "damping coefficient" (c) previously scored as Damping T0 via core. Added aliases "dampening", "natural freq".
- sta-textbook-problem: 0 cuts, 0 retiers, 6 added (Rope around a post / capstan T3, Slider-crank T3, Wheelbarrow T3, Four-bar linkage T4, Pliers / frames and machines T4, Brachistochrone T5). Belt friction and slider-crank are standard Hibbeler/Beer chapters that scored nothing.
- sta-vibration-source: 1 cut, 0 retiers, 0 added.
  - Cut Microtremors T5: ambient ground noise is measured (to find site periods), not something a structure is designed for.
  - Added aliases "motors"/"rotating equipment" (Machinery), "chillers" (HVAC), "crowds"/"concert" (Crowd jumping).

## New prompts review, round 2 (2026-12-18)
Skeptical-PE review of the 4 round-2 draft prompts in content/drafts/statics-dynamics.json. Each run through `content:try` with typical, misspelled and wrong inputs. No answers cut, no retiers; 15 answers added.

- sta-swings-like-pendulum: 0 cuts, 0 retiers, 2 added (Hanging basket T3, Brachiating gibbon T5). Added aliases "kid on a swing", "swinging kid" (Playground swing) and "arm swing", "swinging arms" (Walking leg). "child on a swing" was tried as an alias but made a lone "child" score in the sweep, so it stays out.
- sta-spins-or-rotates: 0 cuts, 0 retiers, 6 added (Whirlpool T3, Spinning ball T3, Pelton wheel T4, Tippe top T5, Rattleback T5, Slewing ring T5). T5 had only 4. "vortex" and "curveball" were missing.
- sta-vector-quantity: 0 cuts, 0 retiers, 2 added (Magnetic force T3, Electric dipole moment T5).
  - Alias cut: "momenta" on Momentum. It let "moment of inertia" (not a vector) score Momentum T0 by fuzzy match.
  - With that alias gone, "moment of inertia" then scored "Moment" T1, as a name plus an extra word. Renamed Moment → "Moment of a force" (aliases "bending moment", "moment vector", "force moment", "moment about a point") and dropped the one-word form. "moment of inertia", "polar moment of inertia" and "mass moment of inertia" now score nothing. Trade-off: a bare "moment" is now vague (it touches Moment of a force, Couple, Angular momentum and Magnetic moment), so the player is asked to be specific. Added alias "accel".
- sta-store-mechanical-energy: 0 cuts, 0 retiers, 3 added (Wind-up radio T4, Gyrobus T5, GravityLight T5). T5 had only 3.
  - Alias cut: "KERS" on Flywheel. Most F1 KERS units stored energy electrically in batteries or supercapacitors, not in a flywheel.
  - Added aliases "counterweight", "elevator counterweight", "bascule counterweight" and "gravitational potential energy" to Raised weight. A bare "counterweight" used to land on Trebuchet counterweight. "battery", "capacitor" and "heat" correctly score nothing.
- Owner, at merge: restored "moment" as an alias of Moment of a force on sta-vector-quantity. Moment is a vector and the answer most players type; "moment of inertia" scoring it is the lesser error.

## Review: round 3 additions (2026-12-18)
Prompts reviewed: 31 (4 new drafts, 27 existing prompts with added answers/aliases; 41 added answers, 36 alias additions). Prompts cut: 2 drafts. Answers cut: 1. Aliases cut: 5. Retiers: 0.

- Draft cut: sta-vehicle-dynamics ("Name a vehicle whose motion you could analyze in dynamics"). Any vehicle qualifies, so it is a generic "name a vehicle" list; the dynamics angle is only in the wording.
- Draft cut: sta-bounces ("Name something that bounces"). Mostly a list of sports balls; trivia without an engineering angle.
- sta-uses-counterweight: cut Grandfather clock. Its weights drive the movement; they are not counterweights.
- sta-type-support-connection-statics: alias "cantilever end" cut from Fixed support (the free tip is also a cantilever end).
- sta-frame-machine-analyze-statics: alias "hedge trimmer" cut from Pruning shears (a powered tool, not the hand linkage).
- sta-vector-operation-trig-rule-geometric: aliases "slope" and "slope ratio" cut from Similar triangles (a slope is not the similar-triangles rule; bare word too generic). "rise over run" kept.
- sta-friction-concept-problem: alias "box" cut from Pushing a crate (too generic a lone word).
- Checked and kept: Crackle (fifth derivative of position, after snap), Stone (14 lb), m=2j-3 determinacy alias, Golden Gate stiffening truss, volt-ampere as apparent power, steelyard, shadoof, Falkirk Wheel, mass balance, locomotive wheel counterweights.

## Review: round 4 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6 (1 reworded). Cut: 0. Answers cut: 18. Retiers: 2. Aliases cut: 7.

- sta-fbd-statics-mistake: reworded to "…drawing a free-body diagram or writing the equilibrium equations" so it stays a statics prompt and does not repeat the new mth-calculation-slip prompt.
  - Cut Unit error, Calculator in radians, Arithmetic error, Rounding too early, Not checking the answer: general calculation slips, covered by mth-calculation-slip; not statics set-up mistakes.
  - Alias cuts: "newton's third law" (Ignoring Newton's third law) and "two-force member" (Missing a two-force member): naming the concept is not naming a mistake.
  - Wrong centroid location T4 → T3 (a routine error, not a deep cut); Friction on a smooth surface T5 → T4 (unusual phrasing, not a PE-level insight).
- sta-drops-or-swings-weight: cut Pendulum clock, Metronome, Newton's cradle (light pendulums, not heavy weights doing work; also repeats sta-swings-like-pendulum); Sledgehammer, Hand tamper (hand tools, not a test or machine); Casagrande cup, Fall cone test, Ball drop test (light cup/cone/ball, not a heavy weight); Drop test (drops the item itself); Drop tower ride (drops riders, not a weight to do a job). Checked and kept: LA abrasion (charge drops each turn), ACI 544 repeated drop-weight test, Becker hammer, HWD, dynamic replacement.
- sta-banks-to-take-a-curve: alias cuts "road", "highway", "curved road" (Highway curve: bare words, and not every road is banked); "boat" (Speedboat: displacement hulls heel outward); "pump track" (Mountain bike berm: a different thing). Checked banking notes: Daytona ~31°, Talladega ~33°, Shanghai maglev guideway banked.
- sta-friction-holds-grips: cut Friction damper and Friction pendulum bearing (friction there dissipates energy while slipping; it does not hold); Violin bow (stick-slip excitation, not a grip). Overlap with sta-friction-concept-problem checked: a few shared items (belt, clutch, wedge, ladder), framing differs (objects vs concepts).
- sta-slow-or-stop-moving, sta-part-designed-to-move: no changes. Checked Mianus River (1983) pin-and-hanger note, STU behaviour, Gateshead tilt span, Scherzer rolling lift.

## Review: round 5 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6 (0 reworded). Cut: 0. Answers cut: 1. Retiers: 2. Aliases cut: 6.

- sta-impact-sudden-load: Ship collision T0 → T1 (not a first answer next to vehicle crash, blast, quake, falling object); Tank sloshing T5 → T4 (convective sloshing is standard tank design, not a true deep cut). Checked Ronan Point (1968 gas explosion), helipad impact, locomotive hammer blow (dynamic augment from driver counterweights).
- sta-holds-down-uplift: alias cut "thickened slab" (Mat foundation): a thickened slab edge is a different thing from a mat.
- sta-reduce-friction-slide: no changes. Checked PTFE on polished stainless sliding bearings, bentonite lubrication in pipe jacking, bitumen slip coat for downdrag, graphite-plugged bronze plates.
- sta-cg-outside-material: no changes (each answer checked: centroid falls in the hollow or outside the thin material).
- sta-two-force-member-real: alias cuts "linkage" (Link: a linkage is a mechanism, not one member); "piston rod" (Connecting rod: a piston rod is a different part).
- sta-crash-reconstruction: kept engineering-focused. Cut Cellphone records (investigative records, not an engineering measurement or calculation). Alias cuts "rollover speed", "critical sliding velocity" (Static stability factor: different metrics); "crush energy" (Kinetic energy: crush energy is the energy absorbed in deformation, a separate quantity tied to crush stiffness coefficients). Checked chord/middle-ordinate radius, Campbell A and B coefficients, lamp filament hot shock.

## Review: round 6 prompts (2026-12-19)
Prompts reviewed: 6. Kept: 6 (0 reworded). Cut: 0. Answers cut: 3. Retiers: 2. Aliases cut: 2; aliases added: 2. Notes fixed: 2.

Fact checks (own knowledge): 49 CFR 393.110 (an article over 10 ft: two tie-downs for the first 10 ft plus one per extra 10 ft or fraction; shorter articles need one or two by length and weight) and 393.106(d) (aggregate working load limit at least 1/2 the cargo weight) confirmed.

- sta-statics-solution-step: Use the method of joints T3 → T2 (the first truss method every statics student learns).
- sta-speed-acceleration-unit: cut Mach number (a dimensionless speed ratio, not a unit).
- sta-textbook-neglect: added aliases "gravity", "neglect gravity" to Weight of the members, so a lone "gravity" (players mean self-weight) scores T0 instead of the T3 Change in gravity with height. Cut Shear deformation (a mechanics of materials beam assumption, not a statics or dynamics textbook simplification).
- sta-equipment-tipover-cause: no changes.
- sta-truck-load-securement: cut Tarp (covers a load, does not keep it from sliding). Cut alias "one tie-down per 10 feet" on Minimum number of tie-downs (misstates the rule: the first 10 ft needs two). Notes on Minimum number of tie-downs and Aggregate working load limit reworded to cite 393.110 and 393.106(d) and say the 10-ft rule is for articles over 10 ft.
- sta-speed-braking-design-value: cut alias "braking" on Braking distance (the prompt's own word). Stopping distance on a downgrade T5 → T3 (the grade term in the FE braking-distance formula; not a deep cut).
