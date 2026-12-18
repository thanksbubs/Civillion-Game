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
