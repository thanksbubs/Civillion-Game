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
