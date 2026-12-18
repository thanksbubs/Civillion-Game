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

## Verification pass
Verify-or-cut pass over the items the review kept from knowledge, plus a spot check of 10 tier-4/5 answers. No cuts or fixes were needed.

Verified:
- `eco-interest-rate-type` / "LIBOR" (USD panel ended 30 June 2023): https://en.wikipedia.org/wiki/Libor
- "Build America Bonds" (taxable, federal subsidy, ARRA, April 2009 – end of 2010): https://en.wikipedia.org/wiki/Build_America_Bonds
- "TIFIA" (USDOT credit program) and "WIFIA" (EPA credit program modeled on TIFIA): https://www.transportation.gov/buildamerica/financing/tifia/program-overview, https://www.epa.gov/resilient-investments/water-infrastructure-finance-and-innovation-act-program
- "GARVEE bonds" (debt backed by future Title 23 federal-aid highway funds): https://www.fhwa.dot.gov/ipd/finance/tools_programs/federal_debt_financing/garvees
- "National Highway Construction Cost Index" (FHWA, quarterly; itself a chained Fisher index): https://www.fhwa.dot.gov/policy/otps/nhcci/
- "Fisher ideal index" (geometric mean of Laspeyres and Paasche): https://en.wikipedia.org/wiki/Fisher_index
- "Altman Z-score" (original model: five weighted ratios, bankruptcy prediction): https://en.wikipedia.org/wiki/Altman_Z-score
- "Rule of 78s" (front-loads interest; matters on early payoff): https://en.wikipedia.org/wiki/Rule_of_78s
- "Choosing by Advantages" (Suhr; decisions based on importance of advantages): https://leanconstruction.org/lean-topics/choosing-by-advantages
- "How-why logic" (FAST: how left-to-right, why right-to-left): https://www.isixsigma.com/dictionary/function-analysis-system-technique-fast/
- Spot check: "Reference class forecasting" (Kahneman/Tversky theory, Flyvbjerg method, outside view vs optimism bias): https://en.wikipedia.org/wiki/Reference_class_forecasting
- Spot check: "Pugh matrix" (better/same/worse against a reference design): https://en.wikipedia.org/wiki/Pugh_method
- Spot check: "Kaldor-Hicks efficiency" (alias "potential Pareto improvement"): https://en.wikipedia.org/wiki/Kaldor%E2%80%93Hicks_efficiency
- Spot check: "Lang factor" (purchased equipment cost × factor = plant cost): https://en.wikipedia.org/wiki/Lang_factor
- Spot check: "Dynamic programming" (Bellman 1955, RAND P-632, equipment replacement policy): https://www.rand.org/pubs/papers/P632.html
- Spot check: "OMB Circular A-94 rate" (discount rates for federal benefit-cost analysis): https://www.whitehouse.gov/wp-content/uploads/2023/11/CircularA-94.pdf
- Spot check: "Principles and Guidelines" / PR&G (federal water-resources evaluation; Corps, Reclamation): https://www.everycrsreport.com/reports/IF10221.html
- Spot check: "Turner Building Cost Index" (quarterly, Turner Construction): https://turnerconstruction.com/uploads/cost-index-Q4-2025.pdf
- Spot check: "Hurwicz criterion" (weights best and worst outcomes by optimism coefficient): https://link.springer.com/article/10.1007/s10100-014-0364-5
- Spot check: "Contract assets" (ASC 606: right to consideration conditioned on something other than time): https://dart.deloitte.com/USDART/home/codification/revenue/asc606-10/roadmap-revenue-recognition/chapter-14-presentation/14-4-contract-assets

## Answer-gap pass, December 2026 (review)
Reviewed 446 added answers and 170 aliases added to existing answers (plus the aliases on the new answers): 1 answer cut, 1 retiered, 6 aliases cut, 1 note added. Alias cuts that the matcher would still have reached through a partial match on another alias were not made.

- `eco-interest-factor-notation` / "MARR": cut. A decision threshold, not part of interest factor notation.
- `eco-value-engineering-term` / "Lawrence Miles": retiered 3 → 4. Founder of value analysis at GE; few civil engineers outside VE practice would name him.
- `eco-life-cycle-cost-category` / "Labor cost": cut alias "staff". Bare word too vague to award the answer.
- `eco-loan-term` / "Preapproval": cut alias "prequalification". Prequalification is a different, weaker step than preapproval.
- `eco-loan-term` / "Preapproval": cut alias "prequal". Same reason as "prequalification".
- `eco-replacement-analysis` / "Keep-or-replace decision": cut alias "keep". Bare word too vague to award the answer.
- `eco-replacement-analysis` / "Keep-or-replace decision": cut alias "retain". Bare word too vague to award the answer.
- `eco-replacement-analysis` / "Keep-or-replace decision": cut alias "replace". Bare word too vague to award the answer.
- `eco-financial-statement-term` / "Extraordinary items": note set to "Eliminated from US GAAP by FASB ASU 2015-01; still seen in older statements." Concept removed from US GAAP in 2015; note added so it is not read as current.

## Obvious-answer pass review (2026-12-18)
Reviewed the obvious-answer pass (21 aliases added, 29 answers moved up a tier): 0 answers cut, 0 retiered, 2 aliases cut.

- `eco-cost-estimating-term` / "RSMeans": cut alias "means". The matcher stems it to "mean", so a stray statistics word scored RSMeans at tier 2. "Means data", "RS Means data" and "Means cost data" stay.
- `eco-infrastructure-financing-source` / "Developer contributions": cut alias "developer fees". In common use (California's school "developer fees", for example) these are statutory impact fees, which have their own answer ("Impact fees"), so the alias pointed to the wrong answer.
- Checked and kept: "energy", "single sum", "principal and interest"/"P&I", "minimum acceptable rate of return" (used alongside "attractive"), "simple", "RS Means data", "Means cost data", bond "interest" (a bond's interest is its coupon payment), "munis", "profit" (net profit, since Gross profit has its own key), "income tax"/"taxes", and the value index forms. All 29 tier moves are fine. Principal, interest, mortgage and interest rate (tier 0), plus lender, borrower, down payment, amortization and APR (tier 1), still cover what nearly everyone says for loans. The other prompts' tier 0–1 sets are unchanged.

## New prompts review (2026-12-18)
- eco-investment-account: 1 cut / 0 retiers / 3 added. Cut "Whole life insurance" (it carried "universal life" as an alias, which is a different product) and replaced with Permanent life insurance (4) covering whole, universal and cash-value life. Added Christmas club account (5), Cash management account (4). "Checking account" correctly does not score.
- eco-car-ownership-cost: 0 cuts / 1 retier / 0 added. Retier Opportunity cost 2→3 (rarely said for this prompt). Alias "tabs" (registration, MN/WA usage).
- eco-job-offer-item: 0 / 0 / 2. Added Annual raise (2; "raise", "merit increase", "COLA") and Dependent care assistance (5, "childcare"); aliases "car", "truck" on Company vehicle.
- eco-economic-indicator: 0 / 0 / 1. Added Infrastructure spending (3). ("government spending" lands on Construction spending by partial, acceptable.)
- eco-excel-financial-function: 0 / 0 / 1. All 55 names verified as real Excel financial functions; added STOCKHISTORY (5, listed in Excel's Financial category in Microsoft 365). Aliases "internal rate of return" (IRR), "number of periods" (NPER), "modified internal rate of return" (MIRR). VLOOKUP / SUM correctly do not score.

## New prompts review, round 2 (2026-12-18)
- eco-famous-economist: 1 cut / 0 retiers / 0 added. Cut Jerome Powell (Fed chair, a lawyer by training, not an economist). Aliases "Fish" on J.C.L. Fish, "Wellington" on Arthur M. Wellington. Verified Fish's Engineering Economics: First Principles, 1st ed. McGraw-Hill 1915 (2nd ed. 1923); Grant 1930, Wellington 1877, Dupuit 1844 checked.
- eco-city-bond-project: 0 cuts / 0 retiers / 0 added.
- eco-depreciable-asset: 0 cuts / 0 retiers / 0 added. MACRS notes verified (land improvements 15-yr, solar energy property 5-yr, residential rental 27.5-yr). Software note reworded: off-the-shelf software not expensed outright is amortized straight-line over 36 months (IRC 167(f)). Confirmed land, inventory, patents, goodwill do not score.
- eco-firm-overhead-expense: 0 cuts / 0 retiers / 0 added. Fixed capitalization of "Holiday party".

## Review: round 3 additions (2026-12-18)
Prompts reviewed: 4 new drafts (all 4 cut) plus added answers/aliases on 20 existing prompts. Answers cut: 1. Aliases cut: 7. Retiers: 0.

- Draft `eco-loan-purchase` ("Name something people commonly take out a loan to buy or pay for"): cut. Personal finance with no engineering angle.
- Draft `eco-monthly-bill` ("Name a monthly bill or recurring household expense"): cut. Household budgeting, no engineering angle.
- Draft `eco-college-cost` ("Name a cost of going to college"): cut. Personal finance, no engineering angle.
- Draft `eco-stock-index-exchange` ("Name a stock market index or stock exchange"): cut. General finance trivia, no engineering angle. (Draft file removed; its sweep-allow entries "student|eco-monthly-bill" and "school|eco-college-cost" removed with it.)
- `eco-tax-term` / "Withholding": cut. A payroll collection mechanism; it plays no part in an after-tax engineering economy study.
- `eco-cash-flow-pattern` / "Perpetuity": cut alias "capitalized cost". Capitalized cost is an analysis method (P = A/i), not the cash flow pattern itself.
- `eco-depreciation` / "Property class": cut alias "class life". Class life (ADR midpoint) is a different quantity that determines the MACRS property class.
- `eco-cost-estimating-term` / "AACE estimate class": cut alias "AACE". AACE is the organization, not the estimate classification.
- `eco-replacement-analysis` / "Keep-or-replace decision": cut aliases "keep" and "replace" (re-added after the earlier review cut them). Bare words too vague to award the answer.
- `eco-infrastructure-financing-source` / "Community Development Block Grant": cut aliases "HUD" and "HUD grants". HUD runs many grant programs; the agency is not the CDBG.
- Checked and kept: Cash cost / Book cost (Newnan's cash vs book cost; sweep-allow entries "book|" and "cash|eco-cost-concept" are live and justified); SPPW/SPCA/USPW/USCR/USCA/USSF factor names; Discount rate; Price index; CVP analysis; LCCA; Repeatability assumption; book-to-bill, utilization and overhead rates; Working capital; Function analysis phase; Newnan, Blank, Tarquin, DeGarmo, von Neumann; Solar projects.
