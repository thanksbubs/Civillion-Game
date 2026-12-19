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

## Review: round 4 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6. Cut: 0. Reworded/narrowed: 2 (one renamed). Answers cut: 47 (42 from narrowing the two reworded prompts). Answers added: 6. Aliases cut: 5. Retiers: 13.

- Draft `eco-cost-overrun-cause` narrowed and renamed `eco-bid-over-estimate-reason`, with new text "Name a reason bids on a public works job come in over the engineer's estimate". As drafted ("final cost ends up higher than the engineer's estimate") it mixed estimate error with construction-phase overruns, and those overlapped heavily with live `cm-delay-cause`. The bid-versus-estimate angle is a distinct, everyday public-works question.
  - Cut 28 construction-phase or off-angle answers: Scope creep, Change orders, Delays, Unforeseen site conditions, Design errors, Weather, Inadequate contingency (bid comparisons usually use an estimate without contingency), Regulatory changes, Utility conflicts, Claims, Rework, Low productivity, Poor project management, Permit delays, Contaminated soil, Interest rates, Right-of-way costs (not in bids), Slow owner decisions, Environmental mitigation, Community opposition, Political interference, Pandemic, Accidents, Contractor default, Funding gaps, Theft, Black swan event, Gold plating (the estimate prices the same design).
  - Renamed "Acceleration" to "Tight schedule", retier 3→2. Renamed "Early-stage estimate" to "Outdated estimate", retier 3→2 (the engineer's estimate at bid time is never a Class 5 estimate; a stale one is the real issue).
  - Retiers: Bad estimate 1→0 and Market conditions 2→0 (the first things anyone says here); Few bidders, Quantity takeoff errors, Higher labor rates and Incomplete design 2→1; Exchange rates 5→4.
  - Added: Onerous contract terms (3), Work hour restrictions (3), Small quantities (3), Remote location (3), Bid rigging (4; collusion is a documented cause in DOJ highway bid-rigging cases).
  - Aliases: cut "material costs" from Inflation (too broad); cut "unbudgeted scope" from Scope gaps; added "items missing from the estimate" and "missed items". Notes added on Incomplete design, Poor site investigation and Prevailing wage requirements.
- `eco-transport-benefit` narrowed to benefits only: "Name a benefit a benefit-cost study might credit to a new highway, bridge or transit line". The cost side and the valuation parameters repeated live `eco-benefit-cost-public` (initial cost, agency/user costs, VOT, VSL, induced demand, disbenefits, residual value).
  - Cut 14: Construction cost, Right-of-way cost, Work zone delays, User costs, Agency costs, Value of time, Operating costs, Rehabilitation costs, Disbenefits, Habitat loss, Value of a statistical life, Social cost of carbon, Induced demand, KABCO crash costs. These are costs, valuation parameters, or a demand effect, not benefits.
  - Renamed to benefit form: Maintenance costs → Maintenance cost savings, Noise → Noise reduction, Detour costs → Shorter detours, Pavement damage costs → Reduced pavement damage, Transit crowding → Crowding relief (aliases rewritten to match).
  - Retiers: Congestion relief 1→0; Economic development 2→1.
  - Notes: Economic development and Increased property values now say USDOT BCA guidance mostly treats them as transfers or double counts. Residual value is credited as a benefit or a cost offset. Option value is explained, and its alias "existence value" is cut (a different non-use value).
  - Added: Lower car ownership costs (4).
- `eco-owner-soft-cost` / "Road user costs": cut. The note itself said it isn't paid by the owner.
- `eco-owner-soft-cost` / "Escalation": cut. Escalation raises the contract price itself; it is a budget allowance, not a separate cost besides the contract.
- `eco-owner-soft-cost` / "Utility owner reimbursement": cut alias "force account". A bare force account is the agency doing work with its own forces, which is a different thing.
- `eco-building-cost-driver` / "Building type": cut alias "use". Too vague a word to score.
- `eco-building-cost-driver` / "Crane and hoisting": retier 5→3. Not a deep cut.
- `eco-building-cost-driver` / "Owner-controlled specs": renamed "Proprietary specifications", retier 5→4.
- `eco-cost-saving-idea` / "Life-cycle cost analysis": cut. LCCA often raises first cost to lower total cost, so it doesn't cut construction cost.
- `eco-cost-saving-idea` / "Mass timber": cut. Whether it is cheaper than steel or concrete is disputed; its claimed savings are mostly schedule.
- `eco-cost-saving-idea` / "Phased construction": cut. Phasing spreads funding over time but usually raises total construction cost.
- Checked and kept: `eco-economy-study-decision` (all answers are real economy-study decisions); Percent for art (~1%); FF&E, OCIP, bond issuance costs; Wall-to-floor ratio and net-to-gross notes; Design-build delivery and Performance-based seismic design as cost-saving ideas.

## Review: round 5 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6. Cut: 0. Reworded/narrowed: 1. Answers cut: 10. Aliases cut: 3. Retiers: 0. Notes fixed: 1.

- `eco-highway-cost-driver` narrowed to "Name a site condition or design feature that makes a new highway cost more per mile to build". As drafted it was a word-for-word twin of live `eco-building-cost-driver` and its market answers repeated that prompt and `eco-bid-over-estimate-reason`. The site/design angle (bridges, ROW, terrain, interchanges, rock, wetlands, permafrost) is the distinct part.
  - Cut 8 market or contracting answers that no longer fit: Labor costs, Material prices, Escalation, Few bidders, Small project size, Accelerated schedule, Permitting, Night work (also under Work hour restrictions in `eco-bid-over-estimate-reason`).
  - Kept Traffic control and Phased construction (forced by existing traffic on the site), Remote location and Short construction season (site conditions).
- `eco-pays-back-upgrade` / "Jointless bridge": cut. Integral-abutment bridges usually cost less up front too (no bearings or joints), so it doesn't fit "costs more up front".
- `eco-pays-back-upgrade` / "Weathering steel": cut. FHWA presents weathering steel as cutting initial cost by eliminating paint, so it isn't an up-front premium.
- `eco-pays-back-upgrade`: checked overlap with `eco-life-cycle-cost-category` (cost categories, not upgrades), `eco-cost-saving-idea` (the opposite: cutting first cost) and `env-carbon-footprint-reduction` (carbon, not payback). Distinct; kept.
- `eco-jobsite-injury-cost` / "Uninsured costs": cut aliases "hidden costs" (the prompt's own words) and "indirect costs" (restates the prompt's "hidden" and would score a tier-5 for no real answer).
- `eco-rent-vs-buy-equipment` / "Off the balance sheet": cut alias "operating lease"; under ASC 842 operating leases are on the balance sheet. Note reworded: the 12-months-or-less exemption is an election ("can elect to keep ... off the balance sheet"), not automatic.
- Checked and kept: gradient note (first G at end of year 2); financing-cost double count; multiple IRRs; transfers in societal B/C; reinvestment-rate note (standard textbook framing); AWWA/plant O&M items (ozone/LOX, dechlorination with sodium bisulfite or SO2, demand charges); EMR; below-breakeven-hours note; wet (operated) rental.

## Review: round 6 prompts (2026-12-19)
Prompts reviewed: 6. Kept: 6. Cut: 0. Reworded: 0. Answers cut: 3. Retiers: 1. Notes fixed: 2.

- `eco-performance-pay-adjustment` / "Retainage": cut. Retainage is security held against completion, not an incentive or penalty tied to how well or how fast the work is done.
- `eco-performance-pay-adjustment` / "Fuel price adjustment": cut. It is market price escalation and does not depend on contractor performance.
- `eco-performance-pay-adjustment` / "Road user costs": cut. RUC is the basis used to size I/D and lane rental amounts, not an incentive or pay adjustment itself.
- `eco-performance-pay-adjustment` / "Backcharges": retier 0→1. Real, but not the first thing most players say next to LDs and bonuses.
- `eco-rehab-not-replace` / "Section 106": note reworded. Section 106 is a consultation process (consider effects, look at ways to avoid harm), not a rule that favours rehab.
- `eco-rehab-not-replace` / "Section 4(f)": note reworded to the actual test (a transportation project may not use a historic site, a historic bridge included, if a prudent and feasible alternative exists).
- Checked and kept: FHWA National Highway Construction Cost Index (quarterly, from state DOT bid data); USACE EP 1110-1-8 (Construction Equipment Ownership and Operating Expense Schedule); Coast Guard bridge permit note; nickel surcharge and hot-rolled coil notes.
