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
