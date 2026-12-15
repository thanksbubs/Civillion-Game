# Geotechnical: skeptical-PE review

Reviewed all 20 prompts and every answer for correctness, fit to the prompt, tier, aliases and notes.
Answers before: 697. After: 698 (0 cuts, 1 added by splitting a bad alias into its own answer). 4 retiers, 9 fixes.
Validator: 0 errors, 0 warnings. Sweep: 0 flagged.

- **FIX** `geo-retaining-wall-types` / "Combi-wall": removed alias "king pile wall"; in UK usage it also means a soldier pile (king post) wall, which is a separate answer.
- **RETIER** `geo-phase-relationships` / "Mass of water" 5→3: as basic as "Mass of solids" (tier 3); not a deep cut.
- **RETIER** `geo-lab-tests` / "California bearing ratio" 3→2: CBR is standard FE pavement/subgrade material; most students know it.
- **FIX** `geo-lab-tests` / "Atterberg limits": added aliases "liquid limit test", "plastic limit test", "Casagrande cup" (players naming the individual limit tests now score).
- **FIX** `geo-lab-tests` / "Unconfined compression test": added aliases "UCS", "UCS test", "unconfined compression".
- **RETIER** `geo-field-tests` / "Hollow stem auger" 4→3: the most common US drilling method; any working geotech knows it.
- **FIX** `geo-index-properties` / "Shrinkage ratio": note corrected; the ratio applies above the shrinkage limit, not "below the liquid limit".
- **FIX** `geo-consolidation` / "Preconsolidation pressure": added aliases "pc", "sigma c" (common textbook symbols p'c, σ'c).
- **FIX** `geo-lateral-earth-pressure` / prompt text: "theory, state or coefficient" → "theory, state, coefficient or term"; surcharge, hydrostatic and equivalent fluid pressure, tension crack depth and soil arching are valid lateral-pressure answers but not theories, states or coefficients.
- **FIX** `geo-bearing-capacity` / "Vesic": added alias "Vesic method" and a note (Vesić 1973 N gamma = 2(Nq + 1) tan phi).
- **RETIER** `geo-seepage-control` / "French drain" 4→2: widely known interceptor drain; not a deep cut.
- **FIX** `geo-tunneling-trenchless` / "Pipe umbrella": removed aliases "forepoling" and "spiling" (related but different pre-support: smaller bars/boards vs. a grouted pipe canopy).
- **FIX** `geo-tunneling-trenchless` / "Forepoling": added as its own tier 4 answer (aliases "spiling", "spiles", "forepoles") so the removed aliases still score correctly.

Checked and kept (no change): all USCS group and dual symbols against ASTM D2487 (5–12% fines duals; CL-ML, SC-SM, GC-GM for fines in the hatched zone; oven-dried LL < 0.75 organic criterion); ASTM designations in notes (D2487, D2488, D4253/D4254, D4829); slope stability methods (OMS/Fellenius, Bishop, Janbu, Spencer, Morgenstern-Price, Lowe-Karafiath, Corps of Engineers, Sarma, GLE); earth pressure names and dates (Jaky, Mononobe-Okabe, Seed-Whitman 1970, Mayne-Kulhawy, Steedman-Zeng 1990, Wood 1973, Bell 1915, Janssen 1895); bearing capacity names and dates (Prandtl, Reissner 1924, Meyerhof-Hanna 1978, Michalowski 1997); consolidation (Terzaghi 1925, Casagrande t50, Taylor t90, Barron 1948, Asaoka); Wakefield sheeting.

Sources checked:
- https://en.wikipedia.org/wiki/Unified_Soil_Classification_System
- https://en.wikipedia.org/wiki/Slope_stability_analysis
- Wakefield sheet piling: US patent 527,469 (patents.google.com/patent/US527469A) and Pile Buck sheet piling overview
