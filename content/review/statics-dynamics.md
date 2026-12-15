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
