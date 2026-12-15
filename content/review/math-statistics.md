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
