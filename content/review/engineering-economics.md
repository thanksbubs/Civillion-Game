# Review log: engineering-economics

Skeptical-PE review of all 20 prompts (every answer, alias, tier and note). Answers before: 671; after: 668.
Most of the bank held up; changes target risk techniques mislisted as comparison methods, aliases that were a different thing or a bare category word, a person listed as a 'term', and a few misranked tiers.
Changes: 5 cuts, 3 retiers, 9 fixes (additions are logged as FIX).

## Changes
- **CUT** `eco-method-compare-alternatives` / "Sensitivity analysis": tests how a result responds to its inputs; a risk technique, not a way to compare alternatives (it lives in `eco-risk-uncertainty-technique`).
- **CUT** `eco-method-compare-alternatives` / "Monte Carlo simulation": a risk/uncertainty technique, not a comparison method; duplicated in `eco-risk-uncertainty-technique`.
- **FIX** `eco-loan-term` / "Loan term": removed alias "term"; it is the prompt's own category word ("Name a term…") and would credit a bare "term".
- **FIX** `eco-loan-term` / "Collateral": removed alias "secured loan"; a secured loan is a loan type, not the collateral itself.
- **FIX** `eco-loan-term` / "Secured loan": added at tier 2; legitimate loan term previously mis-aliased to "Collateral".
- **RETIER** `eco-loan-term` / "Closing costs" 4→3: an everyday home-buying term; not a deep cut.
- **CUT** `eco-interest-factor-notation` / "Linear interpolation": a table-lookup technique, not a term or symbol of interest factor notation.
- **RETIER** `eco-interest-rate-type` / "Treasury bill rate" 5→4: widely known benchmark rate; not a principal-level deep cut.
- **FIX** `eco-replacement-analysis` / "Opportunity cost": added alias "opportunity cost approach"; Park's name for treating the defender's market value as an opportunity cost.
- **RETIER** `eco-infrastructure-financing-source` / "Green bonds" 5→4: widely publicized municipal financing label; less obscure than the other tier-5 answers.
- **FIX** `eco-financial-ratio-metric` / "Net debt to EBITDA": removed alias "leverage ratio"; generic label that equally describes debt-to-equity and the equity multiplier.
- **CUT** `eco-value-engineering-term` / "Lawrence Miles": a person, not a value engineering term or technique.
- **FIX** `eco-value-engineering-term` / "Value analysis": added at tier 3; replaces the person-name answer with the term he coined.
- **FIX** `eco-value-engineering-term` / "Evaluation phase": removed alias "analysis phase"; ambiguous with the separate Function Analysis phase of the SAVE job plan.
- **FIX** `eco-risk-uncertainty-technique` / prompt text: "Name a technique for analyzing risk or uncertainty in an economic study" → "Name a technique or measure for analyzing risk or uncertainty in an economic study"; standard deviation, variance, coefficient of variation and VaR are risk measures, not techniques; wording now admits them honestly.
- **CUT** `eco-risk-uncertainty-technique` / "Probability distribution": an input model, neither a technique nor a risk measure.
- **FIX** `eco-risk-uncertainty-technique` / "Variance": removed alias "variance analysis"; budget-variance analysis in cost accounting is a different thing.

## Sources checked
- NIST Handbook 135 (1995), Life-Cycle Costing Manual for FEMP: SIR and AIRR as ranking measures; NISTIR 5604 and NBSIR 81-2397 for AIRR/SIR definitions (nvlpubs.nist.gov).
- IRS / Treasury materials on depreciation history: ADR introduced 1971, replaced by ACRS in 1981; ACRS not used after 1986 (irs.gov SOI 1984 preprint, IRS Pub. 534, en.wikipedia.org/wiki/MACRS).
- Standard engineering-economy texts' terminology (Newnan, Sullivan, Park, Blank & Tarquin) for cost concepts, replacement-analysis terms ("outsider viewpoint", "cash flow approach"/"opportunity cost approach", reasons for replacement), pure/mixed investment, and FE Reference Handbook factor list (P/G, F/G, A/G).
- SAVE International value-methodology job plan phases and FAST conventions; Choosing by Advantages (Suhr).
- Facts confirmed from prior knowledge and left unchanged: USD LIBOR panel end 30 June 2023; Build America Bonds 2009–2010 (ARRA); TIFIA/WIFIA program scope; GARVEE definition; NHCCI (FHWA, quarterly); Fisher ideal index; Altman Z-score (five ratios); Rule of 78s.
