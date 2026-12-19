# Review log: math-statistics

Skeptical-PE review of all 20 prompts (every answer, alias, tier and note). Answers before: 772; after: 759.
Main theme: tier-5 slots filled with pure-math/pure-statistics trivia (measure theory, number theory, graduate estimation theory) were cut; several were replaced with obscure-but-relevant civil answers (Pettitt test, GLO distribution, Turkstra's rule, PWL, biharmonic equation, stiffness/flexibility matrix). Mis-aliased distinct concepts were split out.
Changes: 21 cuts, 1 retier, 14 fixes (additions are logged as FIX).

## Changes
- **CUT** `mth-calculus-concept` / "Lebesgue integral": measure-theory concept from pure math; not something a civil engineer would plausibly name.
- **CUT** `mth-calculus-concept` / "Darboux sum": pure-analysis construction; trivia from another field rather than an obscure-but-relevant cut.
- **FIX** `mth-probability-rule-concept` / "Odds": removed alias "odds ratio"; an odds ratio is a ratio of two odds, a different quantity.
- **CUT** `mth-probability-rule-concept` / "Borel-Cantelli lemma": measure-theoretic probability; pure-math trivia for this audience.
- **CUT** `mth-probability-distribution` / "Kumaraswamy distribution": pure-statistics trivia with no civil engineering use.
- **CUT** `mth-probability-distribution` / "Zipf distribution": linguistics/power-law trivia; not relevant to civil practice.
- **FIX** `mth-probability-distribution` / "Generalized logistic distribution": added at tier 5; relevant hydrology deep cut to replace the trivia.
- **CUT** `mth-statistical-test` / "Kuiper's test": obscure circular-statistics test with little civil use.
- **FIX** `mth-statistical-test` / "Pettitt test": added at tier 5; relevant hydrology deep cut (Pettitt 1979; used by USGS on peak-flow records).
- **CUT** `mth-regression-correlation-term` / "Logistic regression": a generalized linear model for binary outcomes, not a linear regression or correlation term.
- **CUT** `mth-inference-term` / "Cramér-Rao bound": graduate mathematical-statistics theory; not something a civil engineer would plausibly name.
- **CUT** `mth-inference-term` / "Fisher information": graduate mathematical-statistics theory; pure-stats trivia for this audience.
- **CUT** `mth-inference-term` / "Sufficient statistic": graduate mathematical-statistics theory; pure-stats trivia for this audience.
- **CUT** `mth-differential-equation-term` / "Airy equation": pure-math special-function ODE; a player thinking of the (different) Airy stress function would be credited for the wrong thing.
- **FIX** `mth-differential-equation-term` / "Biharmonic equation": added at tier 4; relevant PDE for structural engineers.
- **FIX** `mth-special-matrix-type` / "Stiffness matrix": added at tier 1; the matrix civil engineers name first; fits the prompt's existing pattern of named application matrices (covariance, adjacency).
- **FIX** `mth-special-matrix-type` / "Flexibility matrix": added at tier 3; relevant structural-analysis answer.
- **FIX** `mth-special-matrix-type` / "Block diagonal matrix": removed alias "block matrix"; a block (partitioned) matrix is any matrix split into blocks, not necessarily block diagonal.
- **FIX** `mth-vector-operation-theorem` / "Vector projection": removed alias "scalar projection"; the scalar projection (component) is a different quantity; added as its own answer.
- **FIX** `mth-vector-operation-theorem` / "Scalar projection": added at tier 3; legitimate operation previously mis-aliased to "Vector projection".
- **CUT** `mth-vector-operation-theorem` / "d'Alembertian": relativistic-physics operator; trivia for this audience.
- **CUT** `mth-vector-operation-theorem` / "Wedge product": exterior algebra from pure math; not something a civil engineer would plausibly name.
- **CUT** `mth-series-transform` / "Dirichlet series": analytic number theory; no engineering use.
- **CUT** `mth-series-transform` / "Puiseux series": algebraic-geometry trivia; no engineering use.
- **CUT** `mth-series-transform` / "Stieltjes transform": pure-math/spectral-theory trivia; no civil use.
- **CUT** `mth-series-transform` / "Grandi's series": a recreational divergent-series curiosity, not something used in engineering.
- **FIX** `mth-numerical-integration-ode` / "Dormand-Prince": removed alias "RK45"; "RK45" is just as often Runge-Kutta-Fehlberg (RKF45); ambiguous.
- **CUT** `mth-numerical-integration-ode` / "Tanh-sinh quadrature": specialist numerical-analysis trivia; no civil engineering use.
- **CUT** `mth-complex-number-term` / "Gaussian integer": number theory, not a complex-number operation engineers use.
- **CUT** `mth-complex-number-term` / "Rouché's theorem": pure complex-analysis theorem; trivia for this audience.
- **FIX** `mth-sampling-experimental-design` / "Sobol sequence": removed alias "quasi-random sequence"; that is the family name (Halton is one too), not Sobol specifically.
- **FIX** `mth-sampling-experimental-design` / "Sobol sequence": removed alias "quasi-Monte Carlo"; that is the family of methods, not Sobol specifically.
- **CUT** `mth-root-finding-optimization` / "ITP method": 2020 bracketing method known mainly to numerical-analysis specialists; trivia for this audience.
- **FIX** `mth-reliability-term` / "Turkstra's rule": added at tier 4; core load-combination concept in structural reliability.
- **FIX** `mth-spc-quality-control` / "Percent within limits": added at tier 4; the quality-control statistic civil engineers actually meet on DOT jobs.
- **RETIER** `mth-mathematician-method-name` / "Bernoulli" 2→1: Bernoulli's equation is one of the first names every civil student learns in fluids.

## Sources checked
- Pettitt (1979) change-point test and hydrologic use: USGS, Ryberg, Hodgkins & Dudley (2020), "Change points in annual peak streamflows" (pubs.usgs.gov/publication/70209553); R `trend` package docs.
- Generalized logistic as FEH default for AMAX floods: HESS 8:183 (2004); NHESS 19:2157 (2019).
- Turkstra's rule: Turkstra & Madsen (1980), J. Struct. Div.; geoprac.net LRFD note; McAllister & Ellingwood on ASCE 7 combinations.
- Ferry Borges-Castanheta model: JCSS Probabilistic Model Code, Part 2 general principles.
- Percent within limits / AASHTO R 9: WVDOH MP 401.13.50, INDOT 588 testing, FAA EB-56.
- Bulletin 17C (LP3), Wakeby (Houghton), Hilber-Hughes-Taylor (1977), Dormand-Prince/ode45, Hasofer-Lind, Ditlevsen bounds, versine/exsecant curve formulas, Reuleaux/Steinmetz formulas: checked against standard references; left unchanged.

## Verification pass
Verify-or-cut pass over the items the review "checked against standard references" without a URL, plus a spot check of 11 tier-4/5 answers. No cuts or fixes were needed.

Verified:
- `mth-probability-distribution` / "Log-Pearson Type III" (Bulletin 17C): https://pubs.usgs.gov/publication/tm4B5
- "Wakeby distribution" (five parameters, defined by its quantile function; Houghton 1978, flood flows): https://en.wikipedia.org/wiki/Wakeby_distribution
- "HHT-alpha method" (Hilber, Hughes and Taylor 1977; Newmark family with numerical dissipation): https://escholarship.org/content/qt18z548gt/qt18z548gt_noSplash_6be5848661ddcaf30147227177365b6a.pdf
- "Dormand-Prince" (default method of MATLAB ode45): https://en.wikipedia.org/wiki/Dormand%E2%80%93Prince_method
- "Hasofer-Lind index" (1974, invariant index in standard normal space) and "Ditlevsen bounds" (1979, narrow reliability bounds for systems): https://openturns.github.io/openturns/1.16/_sources/theory/reliability_sensitivity/reliability_index.rst.txt, https://vbn.aau.dk/files/217412911/Chapter_124_System_Reliability.pdf
- "Versine" (M = R·vers(Δ/2)) and "Exsecant" (E = R·exsec(Δ/2)): https://en.wikipedia.org/wiki/Versine, https://engineering.purdue.edu/%7Ece361/JFRICKER/HW/HC_02fHW6.pdf
- "Reuleaux triangle" (area (π − √3)s²/2): https://en.wikipedia.org/wiki/Reuleaux_triangle
- "Steinmetz solid" (volume 16r³/3): https://en.wikipedia.org/wiki/Steinmetz_solid
- Spot check: "Hilbert matrix" (entries 1/(i + j − 1), ill-conditioned): https://en.wikipedia.org/wiki/Hilbert_matrix
- Spot check: "Trimean" ((Q1 + 2·median + Q3)/4): https://en.wikipedia.org/wiki/Trimean
- Spot check: "Chord function" (crd θ = 2 sin(θ/2); Ptolemy's table of chords): https://en.wikipedia.org/wiki/Chord_(geometry)
- Spot check: "Durand-Kerner method" (Weierstrass method, all roots at once): https://en.wikipedia.org/wiki/Durand%E2%80%93Kerner_method
- Spot check: "Lilliefors test": https://en.wikipedia.org/wiki/Lilliefors_test
- Spot check: "Chauvenet's criterion": https://en.wikipedia.org/wiki/Chauvenet%27s_criterion
- Spot check: "Prismoid" (V = L(A1 + 4Am + A2)/6): https://en.wikipedia.org/wiki/Prismoid
- Spot check: "Napier's rules" (right spherical triangles): https://en.wikipedia.org/wiki/Spherical_trigonometry
- Spot check: "Bessel's correction": https://en.wikipedia.org/wiki/Bessel%27s_correction
- Spot check: "Joukowsky transform" (circle to airfoil; Zhukovsky spelling): https://en.wikipedia.org/wiki/Joukowsky_transform
- Spot check: "Butcher" (Butcher tableau, John C. Butcher): https://en.wikipedia.org/wiki/Butcher_tableau

## Answer-gap pass, December 2026 (review)
Reviewed 252 added answers and 61 added aliases on existing answers (plus the aliases on new answers): 1 answer cut, 1 retiered, 4 aliases cut, 1 note rewritten.

- mth-special-matrix-type, "Transpose": cut. It is an operation on a matrix, not a special type of matrix.
- mth-descriptive-statistic, "Quintile": T4 → T3. It is no more obscure than "Decile" (T3).
- mth-calculus-concept, "Surface area of revolution": cut alias "surface area". That is plain geometry and too generic for a calculus prompt.
- mth-calculus-concept, "Jacobian": cut alias "change of variables". U-substitution is also a change of variables, so the phrase does not single out the Jacobian.
- mth-differential-equation-term, "Damped harmonic oscillator": cut alias "mass-spring system". An undamped mass-spring system is not a damped oscillator.
- mth-reliability-term, "Risk": cut alias "consequence". Consequence is one factor of risk, not risk itself.
- mth-reliability-term, "ASD": note rewritten. "The method LRFD replaced" is wrong for buildings, where AISC 360 still permits ASD alongside LRFD.

Kept after checking: Weibull ("Swedish engineer, materials scientist, and applied mathematician": https://en.wikipedia.org/wiki/Waloddi_Weibull), Neumann boundary condition named after Carl Neumann (https://en.wikipedia.org/wiki/Neumann_boundary_condition), Navier ("French civil engineer ... and a physicist": https://en.wikipedia.org/wiki/Claude-Louis_Navier), Airy's 1862 stress-function method (https://en.wikipedia.org/wiki/George_Biddell_Airy), Castigliano ("Italian mathematician and physicist": https://en.wikipedia.org/wiki/Carlo_Alberto_Castigliano).

## Obvious-answer pass review (2026-12-18)
Skeptical-PE review of the obvious-answer pass (4 answers and 30 aliases added, 56 answers moved up a tier). 3 answers cut, 1 alias cut, 1 alias moved, 2 aliases added.

- mth-descriptive-statistic: moved alias "COV" from Covariance [T4] to Coefficient of variation [T2]. Engineers (ACI, AASHTO, reliability) use COV for coefficient of variation; it matches mth-reliability-term, where COV is already on Coefficient of variation. "covariance" still scores Covariance.
- mth-trig-function-identity, "Unit circle" [T2]: cut. It is a way to define the functions, not a trig function, identity or law.
- mth-inference-term, "Confidence level": cut alias "95% confidence". With it, "95% confidence interval" scored as Confidence level [T2] instead of Confidence interval [T0]. Added "95% confidence interval" and "95% CI" to Confidence interval so those inputs land there. "95% confidence level" stays on Confidence level.
- mth-mathematician-method-name, "Mohr" [T2]: cut. The prompt asks for a mathematician; Otto Mohr was a civil engineer (https://en.wikipedia.org/wiki/Christian_Otto_Mohr). Unlike Navier, Castigliano and Maxwell, kept earlier because sources call them mathematicians or physicists, nothing calls him a mathematician.
- mth-mathematician-method-name, "Hooke" [T2]: cut. Hooke was a natural philosopher, physicist and architect (https://en.wikipedia.org/wiki/Robert_Hooke); a Gresham chair in geometry does not make Hooke's law a mathematician's theorem.

Checked and kept: Reject H0; the remaining added aliases (including "slope" on Derivative, "exponential series" on Maclaurin series, "angle"/"phase" on Argument); and the 56 retiers up, all needed to hold the T1 cap.

## New prompts review (2026-12-18)
Skeptical-PE review of the 6 draft prompts in content/drafts/math-statistics.json. Every prompt run through `content:try` with typical, misspelled and wrong inputs; redundant aliases removed. NCEES calculator notes checked against ncees.org/exams/calculator (fx-115/fx-991, HP 33s/35s, TI-30X/TI-36X).

- mth-chart-graph-plot: 0 cuts, 0 retiers, 4 added (Probability density plot / bell curve T2, Regression plot / line of best fit T2, Flow net T3, Specific energy diagram T4).
- mth-function-curve: 0 cuts, 0 retiers, 4 added (Trigonometric function T2, Cube root function T2, Parametric curve T3, Polar curve T3; "polar" had been reaching Rose curve T5). Alias cut: "elliptic curve" on Ellipse (an elliptic curve is a cubic, not an ellipse). Fixed the Absolute value note, which had been mangled to "x".
- mth-constant-named-number: 6 cuts, 4 retiers, 1 added (Natural log of 10 T3). Tiers were 3/3/4/5/12/16, now 3/3/5/7/9/11.
  - Cut Shannon number: a chess estimate, not pure math. Cut Supergolden ratio, Glaisher-Kinkelin constant, Twin prime constant, Gauss's constant, Lemniscate constant: correct but so obscure they only thickened an overloaded T5 (Gauss's and the lemniscate constant are nearly the same thing).
  - Natural log of 2 T3 → T2 (0.693 is the half-life and doubling-time number). Golden ratio conjugate T4 → T3 and Cube root of 2 T4 → T3 (follow directly from well-known numbers). Skewes' number T4 → T5.
  - Alias cut: "log 2" on Natural log of 2 (log 2 usually means log10 2 = 0.301).
- mth-calculator-software: 0 cuts, 0 retiers, 3 added (Scientific calculator T0, Java T4, HP Prime T4). Added aliases "excell", "texas instruments", "hp calculator", "graphing calculator" (it used to reach Desmos), "casio calculator".
- mth-paradox-bias: 0 cuts, 0 retiers, 6 added (Groupthink T3, Recency bias T3, Halo effect T4, Goodhart's law T4, Streetlight effect T5, McNamara fallacy T5). Alias cut: "planning" on Planning fallacy (a bare word, not a fallacy). Added "causation" to Correlation vs causation (it used to reach Reverse causation T3).
- mth-excel-function: 0 cuts, 0 retiers, 8 added (AND T3, LOOKUP T3, ISNUMBER, ISBLANK, IFNA, MAXIFS, MINIFS, SUBTOTAL T4). "AND" scored nothing before. Added "standard deviation" to STDEV. DATEDIF note fixed: Microsoft does document it; it is just hidden from the function list.
  - Overlap with eco-excel-financial-function (17 shared finance functions) checked: under 50%. Kept, because NPV/IRR/PMT at T2 and SYD/VDB/EFFECT at T5 suit "engineers use" (FE economics), where the finance prompt puts them lower. The 8 new non-finance answers lower the shared share.

## New prompts review, round 2 (2026-12-18)
Skeptical-PE review of the 4 round-2 draft prompts in content/drafts/math-statistics.json. Each run through `content:try` with typical, misspelled and wrong inputs. No answers cut, no retiers; 9 answers added; 1 difficulty relabel.

- mth-unit-prefix: 0 cuts, 0 retiers, 0 added. Checked the 2022 SI prefixes (ronna, quetta, ronto, quecto). IEC binary prefixes stop at yobi; "robi" and "quebi" are only proposals and stay out. "kilobyte" and "myria" correctly score nothing.
- mth-math-symbol-notation: 0 cuts, 0 retiers, 5 added (Imaginary unit T3, Function notation T3, Ratio colon T3, Norm T4, Modulo T4).
  - Added aliases: "cube root", "nth root" (Square root); "slash", "solidus", "forward slash" (Fraction bar); "squared", "cubed" (Exponent); "derivative", "derivative notation", "d/dx" (Leibniz notation). A bare "derivative" had scored Partial derivative.
- mth-greek-letter-in-equations: 0 cuts, 0 retiers, 0 added. The 21 answers are every Greek letter except iota, omicron and upsilon, none of which has a standard role in engineering equations. Kept at 21, which is above the 15 minimum.
- mth-famous-problem-puzzle: 0 cuts, 0 retiers, 4 added (Halting problem T3, Hamiltonian path problem T4, Monkey and the coconuts T5, Archimedes' cattle problem T5).
  - Difficulty practitioner → intro. Famous puzzles are general knowledge (Monty Hall, Fermat, Königsberg), not professional practice. `fe` stays [] because none of these topics is in the FE spec.
  - Aliases cut on Fermat's Last Theorem: "fermat" and "fermat's theorem". They let "Fermat's little theorem", which is not an answer here, score FLT by partial match. Added "FLT" and "fermat's last". A bare "fermat" or "fermat's theorem" still reaches FLT by partial match (the lower tier beats Problem of points), and "fermat('s) little theorem" now scores nothing.
  - Alias cut: "piano movers problem" on Moving sofa problem. The piano mover's problem is a different motion-planning problem.
  - Added aliases "missionaries and cannibals" and "jealous husbands" to River crossing puzzle.

## Review: round 3 additions (2026-12-18)
Prompts reviewed: 33 (4 new drafts, 29 existing prompts with added answers/aliases; 302 added answers, 43 alias additions). Prompts cut: 1 draft (1 reworded). Answers cut: 14. Aliases cut: 13. Retiers: 1.

- Draft cut: mth-type-of-number ("Name a type of number"). School-math trivia (Harshad, surreal, amicable numbers) with no engineering link.
- Draft reworded: mth-geometry-term → "Name a geometry term an engineer or surveyor uses". Cut the proof-course terms with no engineering use: Proof, Postulate, Theorem, Nine-point circle, Euler line, Excircle, Orthocenter, Cyclic quadrilateral, Euclidean geometry.
- mth-geometry-term: Pythagorean triple T3 → T2 (the 3-4-5 check for squaring a layout is common field knowledge).
- Kept mth-algebra-concept: algebra (quadratic formula, logs, matrices, Cramer's rule, Gaussian elimination) is in the FE Reference Handbook math section, like the existing calculus prompt.
- Kept mth-random-civil-quantity (strong engineering link). Alias "inflation" cut from Interest rate (a different quantity).
- mth-probability-rule-concept: cut Coin flip, Rolling dice, Deck of cards (examples, not rules, concepts or counting techniques). Aliases "trial" (Bernoulli trial) and "frequency" (Relative frequency) cut as too generic.
- mth-numerical-integration-ode: cut Finite element method and Finite volume method (PDE discretization methods, not integration rules or ODE solvers).
- mth-calculus-concept: aliases "sequence" and "infinite sequence" cut from Infinite series (a sequence is not a series).
- mth-statistical-test: alias "one proportion z test" cut from Two-proportion z-test (a different test).
- mth-differential-equation-term: alias "roots" cut from Characteristic equation (too generic).
- mth-complex-number-term: alias "reactance" cut from Complex impedance (reactance is only the imaginary part).
- mth-spc-quality-control: aliases "yield" (First pass yield) and "shift" (Process shift) cut as too generic.
- mth-mathematician-method-name: alias "cross" cut from Hardy Cross (common word). Engineer names (Mohr, Rankine, Clapeyron, Hardy Cross) kept, consistent with existing Castigliano, Navier, Airy.
- mth-excel-function: every added function confirmed to exist in Excel under that exact name (FIND … STDEVA, incl. 365-only VSTACK, HSTACK, TAKE, DROP, TEXTSPLIT, TEXTBEFORE, TEXTAFTER, CHOOSECOLS, TOCOL, TOROW, WRAPCOLS, EXPAND, RANDARRAY, SORTBY). Aliases "covar" and "covariance.p" cut from COVARIANCE.S: COVAR/COVARIANCE.P are the population covariance, a different function.
- mth-reliability-term: note on "2% in 50 years" reworded; ASCE 7 MCE_R is now risk-targeted, so 2%/50 is called the classic MCE hazard level.
- mth-famous-problem-puzzle: all 42 added puzzles/paradoxes confirmed real (incl. 196/Lychrel, Instant Insanity, Kirkman's schoolgirl, the 2023 einstein "hat" monotile).

## Review: round 4 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6. Cut: 0. Answers cut: 4. Retiers: 3. Aliases cut: 16.

- mth-jobsite-geometry-trig: alias "leveling" cut from Trigonometric leveling (differential leveling uses no trig). Triangulation T3 → T2 (a common answer). Checked OSHA 4:1 ladder rule and 1.5:1 Type C slope.
- mth-interpolate-table-chart: alias "z" cut from Z-table (single letter). Cut Ground snow load map: ground snow maps are zoned (and ASCE 7-22 uses the hazard tool), not contour maps you interpolate in; could not confirm. Kept Wind speed map (ASCE 7 permits linear interpolation between contours).
- mth-calculation-slip:
  - Cut Wrong formula (a conceptual error, not a math or calculator slip), Significant figures (false precision does not wreck a result), Ill-conditioning (a property of the problem, not a slip).
  - Alias cuts, bare unit or topic words that name no slip: "units", "radians", "degrees", "percent", "celsius", "fahrenheit", "kips", "gallons", "cubic yards", "cubic feet", "memory", "natural log", "inverse", "decimal".
  - Overlap with sta-fbd-statics-mistake resolved by narrowing that prompt (see statics-dynamics log).
- mth-outlier-handling: Grubbs' test and Dixon's Q test T1 → T2 (named tests not in the FE handbook). Checked ASTM E178 title and C39/C670 acceptable range.
- mth-found-by-calculus, mth-exponential-or-log: no changes. Checked capstan, Green-Ampt, Thiem, strand relaxation (log time), Duhamel notes.

## Review: round 5 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6 (2 reworded). Cut: 0. Answers cut: 41. Answers added: 15 (4 percent, 11 ratio). Retiers: 0. Aliases cut: 9 (plus 2 redundant aliases on new answers).

Repeat check on the four "a quantity that is a percent / average / angle / ratio" prompts:
- The angle prompt repeated live sur-angles-directions (bearing, azimuth, deflection, zenith, vertical, horizontal, interior angles, declination, convergence). Reworded to "Name an angle used in civil engineering design or construction (not a survey angle or direction)". Cut Bearing, Azimuth, Deflection angle, Vertical angle, Horizontal angle, Interior angle, Zenith angle, Magnetic declination, Grid convergence, Latitude, Longitude. Kept Central angle (the Δ of a highway curve is a design value).
- The ratio prompt was too broad: almost every dimensionless quantity is a ratio (moisture content, porosity, Reynolds number), so many valid inputs would have missed, and it repeated the percent prompt and flu-dimensionless-numbers. Reworded to "Name a civil engineering quantity with the word ratio in its name". Cut answers whose usual name has no "ratio": Factor of safety, Specific gravity, Grade, Coefficient of uniformity, Peak hour factor, Hydraulic gradient, Runoff coefficient, Strain, Earth pressure coefficient, Coefficient of curvature, Clay sensitivity, Mechanical advantage, Shape factor, Clay activity, Liquidity index, Pile group efficiency, Gear ratio (mechanical, not civil). Renamed Deflection ratio → Span-to-deflection ratio. Added ratio-named answers players will type: Cyclic stress ratio, Cyclic resistance ratio, Energy ratio (SPT), Aggregate-cement ratio, Dilution ratio (T3); Stress ratio (fatigue R), Recompression ratio, Dust-to-binder ratio, Sediment delivery ratio, Volume-to-surface ratio (T4); Sampler area ratio (T5).
- The percent prompt: cut Reinforcement ratio (now in the ratio prompt, and usually written as a decimal ρ). Added common inputs that were missing: Internal rate of return, Liquid limit (T1), Plastic limit, Plasticity index (T2). Cut Percent followers: the HCM 7th edition claim could not be checked on an allowed source.
- The average prompt overlaps nothing live beyond a few answers. Kept.

Fact checks (only en.wikipedia.org was reachable; asce.org/concrete.org pages did not carry the facts, transportation.org was blocked):
- Confirmed (Wikipedia): NAAQS forms (SO2 99th percentile of 1-h daily max; 24-h PM2.5 98th percentile; ozone annual 4th-highest daily max 8-h); Lead and Copper Rule action level triggered when >10% of tap samples exceed it (90th percentile); 475-yr = 10% in 50 yr (Seismic hazard); secondary treatment 30 mg/L BOD monthly average, weekly up to 50% higher; IRI as average rectified suspension velocity / speed (in/mi).
- Not confirmable on allowed sites, so cut: 700-year wind (ASCE 7 Risk Cat II MRI), 1000-year earthquake (AASHTO 7% in 75 yr), 10-year wind for serviceability, Required average strength (f'cr 1-in-100 basis), L10 noise level (23 CFR 772), 98% reliability PG grade, 5% fractile anchor strength, Maximum considered tsunami (2,475-yr), AASHTO R 9 and 23 CFR 637 (acceptance prompt), Percent followers (HCM 7th).
- Notes removed, answers kept (the answer stands without the edition claim): 50-year wind (ASCE 7-05 note), 50-year ground snow (ASCE 7-16 2% note). Strength test (average prompt): removed the ACI "two 6x12 or three 4x8 cylinders" note and the "average of two cylinders" aliases; a strength test is still an average of cylinders.

Per prompt:
- mth-civil-quantity-percent: as above.
- mth-return-period-percentile-design: as above (8 cut).
- mth-quantity-defined-average: alias cuts "average dry weather flow" (Average daily flow: ADWF is a different quantity), "annual rainfall" (one year's total is not an average), "travel time" (not defined as an average), "temperature" (too generic).
- mth-quantity-measured-angle: reworded; 11 cut as above.
- mth-quantity-ratio: reworded; 17 cut, 1 renamed, 11 added as above.
- mth-statistical-acceptance-term: cut AASHTO R 9 and 23 CFR 637 (not confirmable); Control chart (a process-control tool, already in mth-spc-quality-control, not an acceptance-plan term).

## Review: round 6 prompts (2026-12-19)
Prompts reviewed: 6. Kept: 6 (0 reworded). Cut: 0. Answers cut: 7. Retiers: 0. Aliases cut: 4.

Fact checks (own knowledge): ACI 318 Ec = 57,000√f'c psi (or 33 wc^1.5 √f'c) and fr = 7.5λ√f'c psi; ASCE 7 Ta = Ct·hn^x (x = 0.75, 0.8 or 0.9); AASHTO LRFD (ΔF)n = (A/N)^(1/3); Vc = 2λ√f'c bw d; Kirpich, NRCS lag, Swamee-Jain, Parshall, Lacey and Snyder exponents. All confirmed.

- mth-fe-calculator-function: every remaining function checked against the NCEES-approved models (Casio fx-115/fx-991, TI-30X/TI-36X Pro, HP 33s/35s); each is on at least one of them. Cut Random number and Base-N mode (on the calculators, but no use on the FE Civil exam, so they do not "save time on the FE"), Reset (clears the calculator; saves no time).
- mth-equation-root-or-power: cut Pythagorean theorem (a² + b² = c²: squares only, no root or power ≥ 3 as stated), Fillet weld throat (0.707a is a plain coefficient), Crest vertical curve length formula (L = AS²/2158: a square, no root or power ≥ 3). Cut alias "Basquin" on AASHTO fatigue resistance (Basquin's law is the general S-N power law, a different relation).
- mth-sign-convention: no changes.
- mth-unit-conversion: input "14.5" normalized to "145" and scored 145 psi per MPa (1 MPa ≈ 145 psi; 14.5 psi is 1 bar). Cut alias "145" and cut 14.5 psi per bar (the matcher joins decimals, so 14.5 and 145 cannot be told apart; bar is the rarer unit in US civil practice). "14.5" and "145" now score nothing. Known limit: "14.5 psi" still partially matches 145 psi per MPa, and "1.47" (mph to ft/s) exact-matches 14.7 psi per atmosphere, for the same decimal reason.
- mth-curve-fit-relationship: cut alias "constitutive model" on Resilient modulus model (too generic).
- mth-system-of-equations: cut alias "traverse adjustment" on Least-squares survey adjustment (compass/transit rule traverse adjustments are not simultaneous equations).
