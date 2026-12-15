# Review log: structural-analysis

Skeptical-PE review of all 20 prompts in `content/topics/structural-analysis.json`. Answers went from 712 to 709: 5 cut, 2 added. Changes: 5 cuts, 4 retiers, 13 fixes.
No prompt needs retiring. Every prompt keeps at least 26 answers and has at least one answer in every tier. I checked the named-truss facts against Wikipedia. The code values I checked from knowledge were correct: HL-93 axle loads, 0.64 klf lane load, 33% dynamic load allowance, the ASCE 7 seismic definitions, and the stability coefficient limit of 0.10.

- **FIX** `ana-truss-type` / "Lenticular truss": removed aliases "Pauli truss" (Wikipedia: a variant, "the terms are not interchangeable") and "Brunel truss" (not a standard name). Note now cites the Royal Albert Bridge.
- **FIX** `ana-truss-type` / "Camelback truss": note now says "top chord has exactly five segments", matching the standard definition.
- **FIX** `ana-determinacy-term` / "Externally indeterminate": renamed "External indeterminacy". The alias "externally determinate" was the opposite classification hiding under this name; the answer now covers both.
- **FIX** `ana-determinacy-term` / "Internally indeterminate": renamed "Internal indeterminacy" for the same reason.
- **FIX** `ana-gravity-load-path` / "Sill plate": removed alias "sole plate", which is a different member (the bottom plate of a stud wall on a floor, not the plate on the foundation).
- **FIX** `ana-gravity-load-path` / "Sole plate": added at tier 4 (alias "bottom plate") as its own answer.
- **CUT** `ana-force-method-term` / "Compatibility of displacements": duplicates "Compatibility equation".
- **CUT** `ana-force-method-term` / "Stiffness coefficient": kij is a stiffness-method term, not a force-method or moment-distribution one.
- **CUT** `ana-energy-principle` / "Galerkin method": a weighted-residual method, not an energy principle or work theorem.
- **FIX** `ana-influence-line-term` / "Uniform live load": removed alias "lane load", so "lane load" now reaches the more specific "Design lane load".
- **RETIER** `ana-lateral-load-path` / "Collector" 1→2: few people name a drag strut within 25 seconds. It is learned in a design course.
- **RETIER** `ana-lateral-load-path` / "Chord" 1→2: same reason as Collector.
- **RETIER** `ana-lateral-load-path` / "Core wall" 2→1: the concrete core is one of the most widely known lateral systems.
- **CUT** `ana-lateral-load-path` / "Shear tab": a gravity shear connection, not a defensible lateral load path element in general.
- **CUT** `ana-lateral-load-path` / "Crossties": the same thing as "Continuity ties" (ASCE 7 continuous cross ties). Merged into that answer.
- **FIX** `ana-lateral-load-path` / "Continuity ties": added aliases "crossties", "cross-ties", "continuous cross ties", "continuous ties" and reworded the note.
- **RETIER** `ana-person-method` / "Williot" 2→3: the Williot diagram is far less taught than Betti, Clapeyron or Macaulay.
- **FIX** `ana-matrix-term` / "Banded matrix": removed alias "sparse matrix", because sparse is a broader, different property.
- **FIX** `ana-matrix-term` / "Sparse matrix": added at tier 3 as its own answer.
- **FIX** `ana-matrix-term` / "Global coordinates": renamed "Global and local coordinates". The alias "local coordinates" was the opposite term.
- **FIX** `ana-idealization` / "Homogeneous material": renamed "Homogeneous and isotropic". "Isotropic" is a different assumption from "homogeneous", so the name now covers both aliases.
- **FIX** `ana-stability-concept` / "Hopf bifurcation": added a note, since it was the only tier-5 stability answer without one.

Sources checked: en.wikipedia.org/wiki/Truss_bridge (Brown, Thacher, Partridge 1872, Pegram, Post, Allan, Smith 1867, Neville/Warren, Lenticular/Pauli, Camelback five segments, Waddell A, Wichert, Long, Whipple). Standard textbook facts were checked from knowledge and left as they were: Maney 1915 slope-deflection, Hardy Cross 1930, Clough coining "finite element method" in 1960, Turner et al. 1956, Hrennikoff 1941, Ronan Point 1968, Murrah 1995, Champlain Towers South 2021, AASHTO HL-93 design truck/tandem/lane, ASCE 7 SDS = 2/3 SMS, k exponent, and the 150% mass irregularity.
