# Review: mechanics-of-materials

Skeptical-PE review of all 20 prompts (judged only on the topic file). Answers before: 725; after: 728 (no cuts; 3 additions that split aliases that were really different things).
Changes: 0 cuts, 11 retiers, 12 fixes. No prompt retired; every prompt keeps ≥30 answers and all tiers 0–5 filled.

- **RETIER** `mom-mechanical-property-material` / "Elasticity" 3→2: a generic, frequently typed property.
- **RETIER** `mom-mechanical-property-material` / "Plasticity" 3→2: same reasoning as elasticity.
- **RETIER** `mom-type-stress` / "Hertzian contact stress" 2→3: a machine-design topic, not standard civil coursework.
- **RETIER** `mom-yield-failure-criterion-material` / "Drucker-Prager" 2→3: graduate-level plasticity and soil modeling, not FE material.
- **RETIER** `mom-yield-failure-criterion-material` / "Modified Mohr" 2→3: a Shigley machine-design criterion, not in the FE handbook set.
- **RETIER** `mom-elastic-constant-modulus` / "Lamé's first parameter" 2→3: rarely covered in undergraduate mechanics.
- **RETIER** `mom-elastic-constant-modulus` / "Constrained modulus" 2→3: a geotechnical/consolidation term that takes some study.
- **RETIER** `mom-elastic-constant-modulus` / "Chord modulus" 2→3: an ASTM C469 lab-practice term.
- **RETIER** `mom-elastic-constant-modulus` / "Initial tangent modulus" 2→3: less common than secant and tangent modulus.
- **RETIER** `mom-cause-stress-concentration` / "Weld toe" 1→2: well known to steel designers but not an obvious first answer.
- **RETIER** `mom-cause-stress-concentration` / "Keyway" 1→2: a machine-shaft detail; civil engineers reach for holes, notches and corners first.
- **FIX** `mom-mechanical-test-material` / "Drop-weight tear test": removed aliases "drop weight test" and "Pellini drop weight" (the Pellini NDT test, ASTM E208, is a different test from the DWTT, ASTM E436/API 5L3); added a note.
- **FIX** `mom-mechanical-test-material` / "Pellini drop-weight test": added at tier 4 (aliases Pellini test, Pellini, NDT drop-weight test, nil-ductility transition test) so the split-off answer still scores.
- **FIX** `mom-mechanical-test-material` / "Erichsen cupping test": removed alias "Olsen cup test" (a separate, similar cupping test).
- **FIX** `mom-term-torsion-shaft-tube` / "Stepped shaft": removed alias "composite shaft" (a composite shaft is two materials, not two diameters).
- **FIX** `mom-term-torsion-shaft-tube` / "Torsion balance": note corrected. The old "1784 instrument" dated Coulomb's torsion paper; the balance dates from 1777.
- **FIX** `mom-term-thin-wall-pressure-vessel` / "Mean radius": renamed to "Vessel radius" with aliases mean radius, inner radius, radius. The old alias "inner radius" pointed at a different quantity; thin-wall formulas use either one.
- **FIX** `mom-cause-stress-concentration` / "Lack of fusion": removed aliases "incomplete penetration" and "lack of penetration" (AWS treats incomplete joint penetration as a separate discontinuity).
- **FIX** `mom-cause-stress-concentration` / "Incomplete joint penetration": added at tier 3 (aliases incomplete penetration, lack of penetration, IJP, incomplete root penetration) to hold the split-off answer.
- **FIX** `mom-process-residual-stress` / "Low plasticity burnishing": removed alias "deep rolling" (a related but distinct process).
- **FIX** `mom-member-sees-combined-loading` / "L-shaped spandrel": removed alias "inverted-T beam" (a different precast ledger member).
- **FIX** `mom-member-sees-combined-loading` / "Propeller blade": replaced alias "wind turbine blade" with "propeller".
- **FIX** `mom-member-sees-combined-loading` / "Wind turbine blade": added at tier 4 as its own answer (bending in two planes plus torsion and centrifugal tension).

Checked against sources and kept: Huggenberger tensometer (lever-type mechanical strain gauge) and Tuckerman optical strain gauge (NBS optical-lever gauge).

Sources checked:
- https://twi-global.com/technical-knowledge/faqs/faq-what-is-the-drop-weight-test-or-pellini-test
- https://twi-global.com/technical-knowledge/faqs/faq-what-is-the-drop-weight-tear-test
- https://store.astm.org/standards/e208
- https://en.wikipedia.org/wiki/Torsion_spring (torsion balance, Coulomb 1777)
- https://nvlpubs.nist.gov/nistpubs/Legacy/LC/nbslettercircular238.pdf and https://ntrs.nasa.gov/citations/19930084880 (Tuckerman gauge)
- https://nvlpubs.nist.gov/nistpubs/circ/nbscircular528.pdf and the HBM strain-gauge measurement text (Huggenberger tensometer)

## Verification pass
Spot check of 10 tier-4/5 answers (eponyms and dates first); the review log already cites sources for the items it checked. No cuts, no changes.

Verified:
- Spot check: "Jourawski formula" (Zhuravskii, Russian bridge engineer, 1855): https://en.wikipedia.org/wiki/Dmitrii_Ivanovich_Zhuravskii
- Spot check: "Galileo's cantilever" (1638; rotation about the base, uniform tension): https://en.wikipedia.org/wiki/Two_New_Sciences and https://newtonexcelbach.com/2008/02/27/the-history-of-the-theory-of-beam-bending-part-1/
- Spot check: "Hill's criterion" (Hill 1948, anisotropic extension of von Mises): https://en.wikipedia.org/wiki/Hill_yield_criteria
- Spot check: "Willam-Warnke" (three- and five-parameter concrete surfaces): https://en.wikipedia.org/wiki/Willam%E2%80%93Warnke_yield_criterion and https://ansyshelp.ansys.com/public/views/secured/corp/v251/en/ans_arch/oidqf124mlg.html
- Spot check: "Bresler-Pister" (three-parameter criterion): https://en.wikipedia.org/wiki/Yield_surface
- Spot check: "Kitagawa-Takahashi diagram" (1976; fatigue limit vs. long-crack threshold): https://www.efatigue.com/smalldefect/background/smalldefect.html
- Spot check: "Basquin's equation" (1910 power law for high-cycle fatigue) and "Neuber's rule" (notch stress and strain): https://arxiv.org/pdf/1909.10741 and https://www.gruppofrattura.it/pdf/fig/numero44/58
- Spot check: "Reduced modulus" (Engesser-von Karman double modulus): https://faculty.uml.edu/tzuyang_yu/Teaching/documents/SS_LN03_0131_Bucklingofcolumns-II.pdf
- Spot check: "Curved beam theory" (Winkler-Bach; neutral axis shifts toward the center of curvature): https://www.informit.com/articles/article.aspx?p=2982118&seqNum=14

## Answer-gap pass, December 2026 (review)
Reviewed 97 added answers and 121 added aliases on existing answers (plus the aliases on new answers): 0 answers cut, 0 retiered, 3 aliases cut, 2 notes rewritten.

- mom-type-stress, "Peak stress": cut aliases "stress concentration" and "local stress". The first is a phenomenon (or factor), not the stress category, and it gave a common phrase T4. "Local stress" is generic and does not specifically mean peak stress. The note was reworded without the code attribution, which could not be checked against an allowed source.
- mom-type-stress, "Primary stress": note reworded the same way (equilibrium stress that local yielding does not relieve). The answer itself is a standard stress category.
- mom-type-stress, "Mean stress": cut alias "average stress". That phrase usually means the average normal stress P/A, not the fatigue mean stress σm.

### Answer-gap pass: owner follow-ups
- mom-type-loading-member: added **Dead load** [T1] (alias "permanent load") beside Live load [T1], and moved the alias "dead load" off Self-weight [T3]. Dead load is one of the first things anyone says; it was scoring as a tier 3 via Self-weight.

## Obvious-answer pass review (2026-12-18)
Skeptical-PE review of the obvious-answer pass (13 answers and 78 aliases added, 10 answers moved up a tier). 1 answer cut, 1 answer added, 6 aliases cut, 1 alias moved.

- mom-process-residual-stress, "Hot-dip galvanizing" [T3]: cut. Galvanizing is known for relieving fabrication residual stresses (hence distortion) and for transient thermal stress during dipping; "leaves residual stress" is doubtful.
- mom-mechanical-property-material, "Ultimate tensile strength": cut alias "strength". With it, "bond strength" and "tear strength" scored as UTS [T0] by partial match. Bare "strength" is now vague.
- mom-yield-failure-criterion-material, "Fracture toughness criterion": cut alias "fracture mechanics". That is a field (also J-integral, CTOD criteria), not one criterion; "LEFM" and "K = KIC" stay.
- mom-way-measure-strain-stress, "Ultrasonic stress measurement": cut aliases "UT" and "ultrasonic testing". Conventional UT is flaw detection; acoustoelastic stress measurement is a different technique. (The pre-existing "ultrasonic method" alias still lets a bare "ultrasonic" reach it.)
- mom-member-sees-combined-loading, "Moment frame column": cut alias "building column". Most building columns are gravity columns designed mainly for axial load; the input now lands on the existing "column" alias of Eccentrically loaded column [T0].
- mom-term-beam-bending-theory: moved alias "deflection" off Elastic curve [T3] and added **Deflection** [T0] (aliases "beam deflection", "max deflection", "maximum deflection", "delta"). Deflection is one of the first beam-bending terms anyone says; it was scoring 60 points. "deflection curve" and "deflected shape" stay on Elastic curve.
- Ruling, mom-mechanical-test-material: ultrasonic testing, dye penetrant and magnetic particle stay out. They are NDT flaw inspection, not tests of a mechanical property. Rebound hammer stays: ASTM C805 rebound number is a surface-hardness measurement, the same family as Leeb rebound hardness [T5].

Checked and kept: Gage pressure, Absolute pressure, Combined stress, Rotation angle, Sagging / Hogging moment, Inflection point, Lateral-torsional buckling, Fracture toughness criterion, Bridge pier, Moment frame column, Curved beam; the remaining added aliases; and the 10 retiers up (needed to hold the T0/T1 caps).

## New prompts review (2026-12-18)
Skeptical-PE review of the 6 draft prompts in content/drafts/mechanics-of-materials.json. Every prompt run through `content:try` with typical, misspelled and wrong inputs; redundant aliases removed.

- mom-ductile-material: 0 cuts, 0 retiers, 3 added (Hadfield steel, Zirconium, Vanadium, all T5, so T5 has 5).
  - Prompt reworded to "Name a ductile material: one that yields and stretches a lot before it breaks". The old wording invited "rubber", which stretches but does not yield (it is not ductile) and correctly does not score.
  - Alias cut: "carbon steel" on Structural steel. It made "high carbon steel" (low ductility) score T0 via partial match.
- mom-torsion-object: 0 cuts, 0 retiers, 3 added (Traffic signal mast arm pole, Twist-beam axle, Channel loaded off shear center, all T5, so T5 has 5).
  - Alias cuts: "socket extension" on Wrench (duplicated the Tool extension bar answer); "bowden shaft" on Flexible shaft (a Bowden cable is push-pull, not rotary). Renamed "Pipe wrench pipe" → "Pipe under a pipe wrench". Added alias "steering wheel".
- mom-formula: 0 cuts, 0 retiers, 4 added (Factor of safety T2, First moment of area T3, Centroid formula T3, Tresca criterion T3).
  - "first moment of area" previously scored as Moment-area theorems (wrong). Fixed alias "ε = ln(1+ε)" on True strain (circular) → "εT = ln(1+ε)". Added "E = stress/strain" to Hooke's law.
  - Equation aliases checked against 37 wrong equations (Mc/J, Tc/I, wL²/10, pr/4t, PL³/24EI, wL⁴/384EI without the 5, bh³/6, πd⁴/64, 32T/πd³, 3EI/L², E=mc², …): none score. Known matcher leaks, not fixable in content: "PL/EI" fuzzes to PL/AE (1 letter), "16M/πd³" fuzzes to 16T/πd³, "Mc/A" partially matches the combined-stress alias, "E/2(1-v)" partially matches G = E/2(1+ν).
- mom-failure-mode: 0 cuts, 1 retier, 0 added. Crack propagation T3 → T2: it owns the plain "cracking", a common answer. Added aliases "rupture", "tensile failure", "tear-out", "web buckling", "erosion" (Wear; it used to reach Cavitation erosion T4), "deformation".
- mom-brittle-material: 0 cuts, 0 retiers, 2 added (Adobe T3, Stucco T3). Added aliases "styrofoam"/"EPS foam" (Polystyrene), "cement" (Cement paste), "clay pot" (Ceramic).
- mom-reduce-deflection: 0 cuts, 0 retiers, 0 added. Alias cut: "cantilever overhang" on Add an overhang, because a bare "cantilever" (which raises deflection) scored T4. Added aliases "shoring", "steel beam", "thicker beam", "more depth".

## New prompts review, round 2 (2026-12-18)
Skeptical-PE review of the 4 round-2 draft prompts in content/drafts/mechanics-of-materials.json. Each run through `content:try` with typical, misspelled and wrong inputs. 1 prompt replaced, 1 retier, 8 answers added to the others.

- mom-pulled-in-tension: **replaced** by mom-hollow-saves-weight. `content:drafts check` reported it as a near-duplicate of the round-2 draft ana-works-in-tension (32 shared answers, 52%), and the two prompts ask the same question. Per instructions, the fix is on this side.
- mom-hollow-saves-weight (new, intro): "Name something made hollow, not solid, to stay stiff while saving weight". 50 answers, tiers 5/5/18/8/9/5. The same mechanics-of-materials idea (material far from the neutral axis or shaft centre does the work), shown in everyday objects (pipe, HSS, bamboo, bike frame, bird bones), building systems (hollow-core slab, box girder, framed/bundled/trussed tube) and deep cuts (voided slab, hollow clay tile floor arches, hollow fan blades, amphorae set into Roman vaults, pneumatized vertebrae). Overlap with ana-works-in-tension is 0%; with ana-works-in-compression it is 4%. Checked that wrong inputs ("I-beam", "solid rod", "column", "beam", "balloon", "egg", "chimney", "bottle") score nothing. "paper tube" was dropped as an alias because it made a lone "paper" score in the sweep.
- mom-squeezed-in-compression: 0 cuts, 1 retier, 3 added (Pot bearing T5, Preformed compression seal T5, Diamond anvil cell T5). T5 had only 3.
  - Mass timber column T5 → T3: a glulam column is an ordinary column, not a deep cut.
  - Aliases cut: "sonotube" and "concrete form tube" on Cardboard tube. A form tube holding wet concrete is in hoop tension, not compression.
  - Added aliases: "foam", "foam pad", "stress ball" (Sponge); "pillow" (Mattress); "chair", "chair leg" (Table leg); "toilet paper roll", "paper towel roll" (Cardboard tube).
  - Overlap with ana-works-in-compression is 22 shared answers (39%), under the 50% limit and not reported by check. The prompt is kept, with its own "squeezed" angle (sponge, gasket, mattress, shim, vise, can, pot bearing, anvil).
- mom-thermal-expansion-matters: 0 cuts, 0 retiers, 1 added (Spacecraft structure T4). Added alias "dam" to Mass concrete.
- mom-fatigue-cracking-prone: 0 cuts, 0 retiers, 2 added (Rivet hole T3, Suspension arm T3). Added alias "coat hanger" to Paperclip and dropped the redundant "paper clip" (it made a lone "paper" score in the sweep).
  - Case notes verified: Comet (1954, fatigue from a fuselage cutout corner), Aloha 243 (1988, multiple-site fatigue cracking with corrosion and disbonding at lap joints), Yellow Mill Pond (I-95 in Bridgeport, CT, cover-plate end cracks), Alexander L. Kielland (1980, crack from a fillet weld on brace D-6), Eschede (1998, fatigue-cracked wheel tyre), Hatfield (2000, gauge-corner rolling contact fatigue), UA 232 (1989, fan disk fatigue crack and loss of all three hydraulic systems). All kept as written.
- Owner, at merge: dropped the draft mom-squeezed-in-compression (never shipped). It shared 39% of its answers with ana-works-in-compression and repeats the same idea in play.
- mom-hollow-saves-weight (independent review): 0 cuts, 2 retiers, 4 added (Wind turbine blade T3, Roll cage T3, Carbon fiber tube T3, Rowing oar T3); now 54 answers, tiers 5/5/18/12/9/5. Prompt reworded to "Name something made hollow to stay stiff while saving weight": "solid" was a prompt word, so "solid shaft" scored Drive shaft via core.
  - Drive shaft T2 → T1: the hollow circular shaft in torsion is the textbook mechanics-of-materials example. Scaffold tube T1 → T2 to keep T1 at 5.
  - Aliases cut: "straw" and "stalk" (Plant stem): "drinking straw" and "paper straw" scored Plant stem by partial match. A drinking straw is hollow to carry liquid, not to save weight, and it is not a plant stem, so it should not score; "corn stalk" also scored, but corn stalks are pith-filled, not hollow. Replaced with "wheat straw", "cereal straw", "straw stalk", "grass culm"; a lone "straw" (cereal straw is a hollow stem) still scores by partial, "drinking straw"/"paper straw"/"corn stalk" now score nothing. "bat" (Aluminum baseball bat): wood bats are solid. "utility pole" (Light pole): most are solid wood. "interior door" (Hollow-core door): many are solid-core or panel doors. "rachis" (Feather shaft): the rachis is foam-filled; the hollow part is the calamus (quill).
  - Aliases added: "tubular steel", "tubular section", "hollow section", "steel tubing" (HSS; "tubular steel" used to reach Tubular truss T3), "hollow beam", "hollow girder" (Box girder), "pipe column" (Pipe).
  - Known matcher limit, left as is: "solid X" still scores X by partial (name plus extra words), e.g. "solid pipe" → Pipe, "solid shaft" → Drive shaft through its "shaft" core.
  - Wrong inputs checked to score nothing: "drinking straw", "paper straw", "corn stalk", "bat", "utility pole", "solid rod", "I-beam", "column", "chimney", "bottle", "balloon".

## Review: round 3 additions (2026-12-18)
Prompts reviewed: 33 (4 new drafts, 29 existing prompts with added answers/aliases; 84 added answers, 41 alias additions). Prompts cut: 0 (1 draft reworded). Answers cut: 1. Aliases cut: 5. Retiers: 0.

- Formulas checked: πd⁴/64 = πr⁴/4 (solid circle I); wL⁴/384EI (fixed-fixed, UDL, midspan); ML²/2EI (cantilever tip deflection, end moment); PL²/2EI (cantilever end slope, tip load); wL³/6EI (cantilever end slope, UDL); TL/GJ; P = 2πnT; VQ/Ib; M/EI; π²EI/(KL)²; bd³/12; ln(1+e). All correct as labelled; the matcher keeps wL⁴/384EI and 5wL⁴/384EI apart.
- Draft reworded: mom-absorbs-impact → "Name something designed to absorb energy in a crash, impact or earthquake". Seismic dampers, base isolators, BRBs and structural fuses dissipate earthquake energy rather than crash impact; the new wording makes them valid and gives the prompt more engineering.
- mom-absorbs-impact: alias "box" cut from Corrugated cardboard (too generic).
- mom-sags: cut Aging skin (off-domain). Alias "hogging" cut from Ship hull sagging (hogging is the opposite condition).
- mom-bends-without-breaking: alias "epee" cut from Fencing foil (a different weapon).
- mom-quantity-could-report-psi-pascals: alias "hardness" cut from Vickers hardness (Rockwell and Shore hardness are dimensionless numbers, not pressures).
- mom-something-affects-column-s-buckling: alias "damage" cut from Initial imperfections (too vague).
- Kept mom-has-a-spring: everyday-object prompt, but springs and spring constants are core mechanics and it carries real engineering answers (spring hangers, isolators, relief valves, Belleville washers, draft gear, elevator buffers).
- Checked and kept: Koror-Babeldaob creep sag and 1996 collapse, lead creep at room temperature, Apollo LM crushable honeycomb, EMAS, homologous temperature ~0.4 Tm, Jominy test, toe compensation, LA abrasion.

## Review: round 4 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6. Cut: 0. Answers cut: 15. Answers added: 1 (split). Renamed: 1. Retiers: 1. Aliases cut: 14.

- mom-preloaded-on-purpose:
  - Railroad ties renamed Concrete railroad ties; aliases "railroad ties", "railway sleepers", "rail ties" cut (timber ties are not prestressed).
  - Alias cuts: "safety glass" on Tempered glass (laminated safety glass is not prestressed); "gun barrel" on Autofrettaged cylinder (most barrels are not autofrettaged).
  - Cut Tension ring: a roof tension ring is tensioned by the roof load, not preloaded on purpose (spoked-wheel rings aside).
- mom-designed-to-give-way:
  - Cut Pressure relief valve and Circuit breaker (they open/trip and reset; nothing breaks or yields); Tempered glass (designed to break safely, not to break); Sacrificial anode (corrodes, does not break or give way); Rocking footing (rocking is allowed movement, not giving way).
  - Fusible link split: glass sprinkler bulbs are a different mechanism from solder links, so "sprinkler head"/"sprinkler bulb" moved to a new Sprinkler bulb T1; Fusible link keeps "fusible element", "fire damper link".
  - Alias cut "link" on Link beam (too generic).
  - Overlap with mom-absorbs-impact checked: ~10 shared items (crumple zone, helmet, breakaway post, BRB, structural fuse…), under 25%; this prompt's core (fuses, rupture discs, shear pins, control joints, tear tabs) is distinct. Kept.
- mom-model-as-thin-wall-vessel: cut Hydraulic cylinder, CO2 cartridge, Accumulator, Steam drum (high-pressure, usually r/t below about 10, so thick-walled); Hot air balloon (open at the bottom, almost no pressure difference).
- mom-fastener-loaded-in-shear: cut Wedge anchor (post-installed anchors are as often in tension; not "mainly shear"). Alias cut "weld" on Fillet weld (groove welds are not shear-governed).
- mom-stiffness-governs-design: kept only items where deflection, drift or vibration usually governs. Cut Open web steel joist (strength governs at most spans; deflection only on long ones), Cantilevered canopy (wind/snow strength usually governs), Glass floor (glass breakage strength is usually the check). Alias cuts "floor", "floor beam" on Long-span floor (an ordinary floor is not usually serviceability-governed). Checked L/720 stone tile, L/600 veneer backup, L/360 plaster origin, wind-turbine 1P/3P notes.
- mom-something-that-buckles: alias cuts "truss member", "truss" (Truss top chord: tension members don't buckle), "road" (Pavement blowup), "leg" (Table leg), "wall" (Slender wall): too generic. Toothpick T3 → T2 (as obvious as spaghetti). Overlap with ana-works-in-compression is ~25% (column, strut, top chord…), but this prompt also takes plates, webs, rails, pavement, shells and tanks under vacuum; existing buckling prompts list factors and concepts, not objects. Kept.
- Spot check: renamed "Wine bottle" to "Champagne bottle" in mom-model-as-thin-wall-vessel; still wine is not under internal pressure.

## Review: round 5 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6 (0 reworded). Cut: 0. Answers cut: 11 (1 split into its own answer). Retiers: 2. Aliases cut: 24.

- mom-anisotropic-material: cut Corrugated metal deck and Orthotropic steel deck (their direction-dependent stiffness comes from geometry; the steel itself is isotropic, so they are not anisotropic materials). Checked rolled-plate through-thickness weakness (lamellar tearing), gypsum board stronger parallel to the long edge, wrought iron slag fibres, varved clay.
- mom-classic-problem-mistake: repeat risk with live sta-fbd-statics-mistake and mth-calculation-slip. Kept only mistakes specific to mechanics of materials. Cut Unit conversion error, Sign error, Diameter vs radius, Twist angle not in radians (degrees vs radians), Forgot 2π in rpm conversion, Forgot microstrain is 10^-6, Wrong sign on temperature change (general unit, sign and calculator slips already in mth-calculation-slip); Forgot self-weight (already in sta-fbd-statics-mistake). Alias cuts where the alias names a concept, not a mistake (same rule as round 4): "double shear", "single shear", "net area", "gross area", "effective length factor", "2 theta", "thermal", "average shear stress", "Poisson effect", "compatibility", "transformed section", "Euler", "absolute max shear", "absolute maximum shear stress", "Saint-Venant", "St. Venant", "Saint-Venant's principle", "st venant region".
- mom-reduce-stress-concentration: alias cuts "shot blasting" (Shot peening: blasting is surface cleaning, not peening); "corner bars" (Diagonal bars at re-entrant corners: corner bars are L-bars at wall corners); "web gap" (Web gap retrofit: names the problem, not the fix). Removed the Rounded window corners note: Wikipedia's de Havilland Comet article says the "square windows" story is a myth (the crack started at a rivet hole by the ADF window cutout). The answer still stands.
- mom-steel-overload-sign: alias cuts "deflection" (Permanent sag: elastic deflection is not a sign of overload); "peeling paint" (usually just coating failure); "prying" (Separated end plate: prying is a mechanism, not a visible sign). Retiers: Flaking mill scale T1 → T3 (an inspector's tell, not a first answer); Cracked or flaking paint T1 → T2.
- mom-load-rating-label: no changes. Checked IBC live-load posting, USCG boat capacity plate, CSC plate, RCP D-load class marking.
- mom-deeper-where-moment-biggest: cut Gerber beam (it puts hinges near the inflection points; it is not made deeper where the moment peaks). Alias cut "shear cap" (Thickened slab at columns: a shear cap is for punching shear). Aliases "Parker truss" and "camelback truss" moved off Bowstring truss into their own answer (a different truss type, also deepest at midspan), T4.

## Review: round 6 prompts (2026-12-19)
Prompts reviewed: 6. Kept: 6 (0 reworded). Cut: 0. Answers cut: 3. Answers added: 1. Retiers: 0. Aliases cut: 4. Notes fixed: 1.

- mom-bearing-contact-stress-check: cut aliases "disc bearing", "disk bearing" on Pot bearing (a disc bearing is a different bridge bearing type, with a polyether urethane disc); cut alias "contact stress" on Hertz contact (the prompt's own words).
- mom-dimensionless-quantity: no changes.
- mom-mill-cert-item: cut alias "killed steel" on Grain size (deoxidation practice, not grain size). Added Vanadium (T3, alias V): routinely reported on A992/A572 certs and missing.
- mom-lab-experiment: no changes.
- mom-fracture-surface-feature: Tire tracks note reworded (the marks are dents from a particle pressed repeatedly between mating fatigue fracture faces).
- mom-composite-member-transformed: cut Reinforced concrete pipe (designed by D-load or direct design, not a transformed section), Steel-laminated elastomeric bearing (designed by shape factor and shear strain, the laminates do not share load in a transformed section), Steel-jacketed column (a confinement retrofit, analyzed with confinement models). 24 answers left (validator warns below the 25 target; above the 15 minimum).
