# Answer gaps: engineering-economics

Method: same as construction-management (content:try with 30-120 brainstormed inputs per prompt). Unless a note says otherwise, each added answer is a standard engineering-economy or finance term from FE reference-handbook scope or common practice that was missing.

Checks at finish: `content:validate --topic engineering-economics` 0 errors, 0 warnings. Sweep FLAGGED 0 (baseline 0). `content:diff -- HEAD`: no existing prompt, answer, tier or alias changed.

Totals (npm run content:diff -- HEAD --topic engineering-economics): 446 answers and 170 aliases added since HEAD.

## eco-method-compare-alternatives

Justification: comparison methods and their common abbreviations.

Answers added (7) - format: name [tier] aliases - note:
- "Return on investment" [T1] aliases "ROI"
- "Net benefit analysis" [T2] aliases "net benefits"
- "Discounted cash flow analysis" [T2] aliases "discounted cash flow", "DCF", "DCF analysis"
- "Sensitivity analysis" [T2] aliases "sensitivity"
- "Scenario analysis" [T3] aliases "what-if analysis", "best case worst case"
- "Monte Carlo simulation" [T3] aliases "Monte Carlo"
- "Trade-off study" [T4] aliases "trade study", "trade-off analysis"

Aliases added to existing answers (5):
- "Annual worth analysis" + alias "EAW", "EAC", "equivalent annual worth"
- "Future worth analysis" + alias "NFW", "net future value"
- "Life-cycle cost analysis" + alias "total cost of ownership", "TCO"
- "Study period approach" + alias "cotermination", "coterminated"
- "Weighted decision matrix" + alias "scoring matrix"

## eco-life-cycle-cost-category

Justification: life-cycle cost categories. Alias "government costs" removed (sweep).

Answers added (15) - format: name [tier] aliases - note:
- "Installation cost" [T2] aliases "installation"
- "Labor cost" [T2] aliases "labor", "personnel cost", "staffing cost", "staff"
- "Water cost" [T3] aliases "water", "water and sewer"
- "Overhaul cost" [T3] aliases "overhaul", "major overhaul"
- "Resurfacing" [T3] aliases "overlay", "resurfacing cost", "mill and overlay"
- "Reconstruction" [T3] aliases "reconstruction cost"
- "Upgrade cost" [T3] aliases "upgrade", "retrofit", "modernization"
- "Administrative cost" [T3] aliases "admin", "administration", "overhead"
- "Permits" [T3] aliases "permitting", "permit fees"
- "Planning cost" [T3] aliases "planning", "study cost", "feasibility study"
- "Construction engineering" [T3] aliases "CE", "CE&I", "construction inspection"
- "Traffic control" [T3] aliases "maintenance of traffic", "MOT"
- "Mobilization" [T4]
- "Custodial cost" [T4] aliases "custodial", "janitorial", "cleaning"
- "Security cost" [T4] aliases "security"

Aliases added to existing answers (9):
- "Initial cost" + alias "purchase price", "purchase cost"
- "Replacement cost" + alias "renewal"
- "Energy cost" + alias "fuel", "fuel cost"
- "Disposal cost" + alias "removal", "removal cost"
- "Design cost" + alias "engineering", "consulting fees", "consulting"
- "Financing cost" + alias "interest"
- "Downtime cost" + alias "lost revenue"
- "Environmental costs" + alias "emissions", "emissions cost", "carbon cost"
- "Externalities" + alias "social cost"

## eco-cost-concept

Justification: cost concepts. Book cost and Cash cost were left out (sweep collisions).

Answers added (15) - format: name [tier] aliases - note:
- "Operating cost" [T1] aliases "operating expense", "opex", "O&M cost"
- "Total cost" [T1]
- "First cost" [T1] aliases "initial cost", "initial investment", "investment cost"
- "Cost of capital" [T2] aliases "cost of money", "WACC"
- "Maintenance cost" [T2] aliases "maintenance"
- "Labor cost" [T2] aliases "direct labor"
- "Material cost" [T2] aliases "direct materials"
- "Depreciation" [T2]
- "Replacement cost" [T3]
- "Historical cost" [T3] aliases "historic cost", "original cost"
- "External cost" [T3] aliases "externality"
- "Contingency" [T3]
- "Hidden cost" [T4]
- "Shadow price" [T4] aliases "shadow pricing"
- "Activity-based costing" [T4] aliases "ABC"

Aliases added to existing answers (2):
- "Sunk cost" + alias "irrecoverable cost", "unrecoverable cost"
- "Life-cycle cost" + alias "total cost of ownership", "TCO"

## eco-cash-flow-pattern

Justification: as the task required, only genuine patterns and notation aliases: (P/A, i, n), P/A, F/A on Uniform series; P/F, F/P on Single payment; P/G, A/G, F/G on Arithmetic gradient; A/P on Capital recovery series; A/F on Sinking fund series; "growing annuity" on Geometric gradient; "infinite annuity" on Perpetuity. "(P/A, g, i, n)" was removed: the matcher drops "a" as a stopword, so it normalizes to the same key as "(P/G, i, n)" (see matcher quirks below).

Answers added (0) - format: name [tier] aliases - note:

Aliases added to existing answers (7):
- "Uniform series" + alias "P/A", "F/A", "(P/A, i, n)", "(F/A, i, n)", "level payments"
- "Single payment" + alias "P/F", "F/P", "(P/F, i, n)", "(F/P, i, n)"
- "Arithmetic gradient" + alias "P/G", "A/G", "F/G", "(P/G, i, n)", "(A/G, i, n)"
- "Geometric gradient" + alias "growing annuity"
- "Perpetuity" + alias "infinite annuity"
- "Sinking fund series" + alias "A/F", "(A/F, i, n)"
- "Capital recovery series" + alias "A/P", "(A/P, i, n)"

## eco-loan-term

Justification: loan and mortgage terms. Personal loan and Student loan left out (sweep); Guarantor alias "personal guarantee" removed.

Answers added (59) - format: name [tier] aliases - note:
- "Interest rate" [T0] aliases "rate of interest"
- "Lender" [T0] aliases "creditor"
- "Borrower" [T0] aliases "debtor"
- "Simple interest" [T1]
- "Compound interest" [T1] aliases "compounding"
- "30-year mortgage" [T1] aliases "30 year fixed"
- "15-year mortgage" [T1] aliases "15 year fixed"
- "Auto loan" [T1] aliases "car loan"
- "Debt" [T1] aliases "indebtedness"
- "Maturity" [T2] aliases "maturity date"
- "Unsecured loan" [T2] aliases "unsecured debt", "signature loan"
- "Home equity loan" [T2] aliases "second mortgage", "home equity"
- "HELOC" [T2] aliases "home equity line of credit"
- "Equity" [T2] aliases "equity buildup"
- "Cosigner" [T2]
- "Promissory note" [T2] aliases "note", "loan note"
- "Appraisal" [T2] aliases "appraised value", "home appraisal"
- "Preapproval" [T2] aliases "prequalification", "prequal"
- "Grace period" [T2]
- "Late fee" [T2] aliases "late payment", "late charge"
- "Bankruptcy" [T2]
- "FHA loan" [T2] aliases "FHA"
- "Conventional loan" [T2] aliases "conventional mortgage"
- "Construction loan" [T2]
- "Credit history" [T2] aliases "credit report"
- "Amortized loan" [T2] aliases "fully amortizing loan", "amortizing loan"
- "Property taxes" [T2]
- "Guarantor" [T3]
- "Deed of trust" [T3]
- "Title insurance" [T3] aliases "title"
- "Loan officer" [T3]
- "Mortgage broker" [T3] aliases "broker"
- "Loan servicer" [T3] aliases "servicer", "loan servicing", "servicing"
- "Delinquency" [T3] aliases "delinquent"
- "Forbearance" [T3]
- "Deferment" [T3] aliases "deferral"
- "Loan modification" [T3] aliases "loan mod"
- "Jumbo loan" [T3]
- "VA loan" [T3]
- "Bridge loan" [T3] aliases "bridge financing"
- "Payday loan" [T3]
- "Installment loan" [T3]
- "Term loan" [T3]
- "Credit limit" [T3]
- "Debt consolidation" [T3]
- "Debt service" [T3] aliases "debt service payments"
- "Capital recovery factor" [T3] aliases "A/P", "capital recovery", "(A/P, i, n)"
- "Payoff amount" [T3] aliases "payoff", "payoff balance"
- "Rate lock" [T3] aliases "locked rate", "interest rate lock"
- "Homeowners insurance" [T3] aliases "hazard insurance"
- "PITI" [T3] aliases "principal interest taxes insurance"
- "Short sale" [T4]
- "Deed in lieu of foreclosure" [T4] aliases "deed in lieu"
- "Loan-to-cost ratio" [T4] aliases "LTC", "loan to cost"
- "Buydown" [T4] aliases "rate buydown", "temporary buydown"
- "Rate cap" [T4] aliases "interest rate cap", "caps"
- "ARM index" [T4] aliases "index", "rate index"
- "ARM margin" [T4] aliases "margin"
- "Teaser rate" [T4] aliases "introductory rate"

Aliases added to existing answers (2):
- "Loan term" + alias "term"
- "Private mortgage insurance" + alias "mortgage insurance"

## eco-interest-factor-notation

Justification: factor names and notation variants. Alias "i_a" removed (normalizes to "i").

Answers added (5) - format: name [tier] aliases - note:
- "MARR" [T3] aliases "minimum attractive rate of return"
- "Inflation rate (f)" [T3] aliases "inflation rate", "inflation"
- "Real interest rate" [T3] aliases "real rate", "inflation-free rate"
- "Payment period (PP)" [T4] aliases "payment period", "PP"
- "Market interest rate" [T4] aliases "inflated rate", "combined rate", "inflated interest rate"

Aliases added to existing answers (12):
- "P/F" + alias "PVIF"
- "F/P" + alias "FVIF"
- "P/A" + alias "annuity factor", "PVIFA", "present value annuity factor"
- "F/A" + alias "FVIFA"
- "Annual worth (A)" + alias "uniform series", "EAW", "EUAC"
- "Interest rate (i)" + alias "discount rate"
- "Gradient (G)" + alias "gradient"
- "Nominal interest rate (r)" + alias "APR"
- "Effective interest rate" + alias "ia", "APY"
- "Geometric gradient factor" + alias "geometric series factor"
- "Continuous compounding factor" + alias "e^rn"
- "Compounding period" + alias "CP"

## eco-depreciation

Justification: depreciation methods and terms. "Personal property" and "Book depreciation" left out (sweep).

Answers added (15) - format: name [tier] aliases - note:
- "Depreciation expense" [T1] aliases "depreciation deduction", "annual depreciation", "depreciation charge"
- "Accelerated depreciation" [T1] aliases "accelerated"
- "Depreciation schedule" [T2] aliases "depreciation table"
- "Depreciable amount" [T3] aliases "depreciable cost"
- "Write-off" [T3]
- "Loss on disposal" [T3] aliases "loss on sale"
- "Gain on disposal" [T3] aliases "gain on sale"
- "Real property" [T3] aliases "real estate"
- "Placed in service" [T3] aliases "placed-in-service date", "in-service date"
- "Tax depreciation" [T3]
- "Physical depreciation" [T3] aliases "wear and tear", "physical deterioration"
- "Impairment" [T4] aliases "impairment loss", "asset impairment"
- "Capital loss" [T4]
- "Economic depreciation" [T4]
- "Group depreciation" [T5] aliases "composite depreciation"

Aliases added to existing answers (4):
- "Book value" + alias "NBV", "undepreciated balance", "remaining book value"
- "Cost basis" + alias "first cost", "initial cost"
- "Units of production" + alias "machine hours method", "service hours method", "units of activity"
- "Property class" + alias "3-year property", "5-year property", "7-year property", "15-year property", "27.5-year property", "39-year property"

## eco-interest-rate-type

Justification: interest rate types.

Answers added (18) - format: name [tier] aliases - note:
- "Periodic interest rate" [T2] aliases "periodic rate", "rate per period", "monthly rate", "quarterly rate", "daily rate"
- "Mortgage rate" [T2] aliases "home loan rate"
- "Borrowing rate" [T2] aliases "loan rate", "lending rate"
- "Deposit rate" [T2] aliases "savings rate", "savings account rate"
- "Required rate of return" [T2] aliases "required return"
- "Treasury yield" [T3] aliases "treasury rate", "10-year treasury", "treasury bond yield"
- "Credit card rate" [T3] aliases "credit card APR"
- "Teaser rate" [T3] aliases "introductory rate"
- "Before-tax rate of return" [T3] aliases "before-tax rate", "before-tax MARR", "pretax rate"
- "After-tax rate of return" [T3] aliases "after-tax rate", "after-tax MARR"
- "Expected return" [T3] aliases "expected rate of return"
- "Federal discount rate" [T4] aliases "discount window rate", "Fed discount rate", "discount window"
- "Policy rate" [T4] aliases "base rate", "bank rate", "central bank rate"
- "Penalty rate" [T4] aliases "default rate", "penalty APR"
- "Accounting rate of return" [T4] aliases "ARR", "average rate of return"
- "Social rate of time preference" [T4] aliases "time preference rate", "rate of time preference", "SRTP"
- "Usury rate" [T5] aliases "usury", "usury limit", "usury ceiling"
- "Pure interest rate" [T5] aliases "pure rate", "pure rate of interest"

Aliases added to existing answers (5):
- "Real interest rate" + alias "inflation-adjusted rate"
- "Cost of capital" + alias "opportunity cost of capital"
- "Yield to maturity" + alias "bond yield", "yield"
- "LIBOR" + alias "interbank rate"
- "OMB Circular A-94 rate" + alias "A-94"

## eco-inflation-index-term

Justification: inflation indices and terms.

Answers added (13) - format: name [tier] aliases - note:
- "Inflation rate" [T1] aliases "general inflation rate", "general inflation", "rate of inflation", "f"
- "Inflation adjustment" [T2] aliases "indexing", "indexation", "inflation indexing"
- "Demand-pull inflation" [T3] aliases "demand pull"
- "Cost-push inflation" [T3] aliases "cost push", "cost inflation"
- "Price level" [T3] aliases "general price level"
- "Real GDP" [T3]
- "Nominal GDP" [T3]
- "Differential inflation" [T4] aliases "differential price change"
- "Wage inflation" [T4] aliases "wage growth"
- "Employment Cost Index" [T4] aliases "ECI"
- "Shrinkflation" [T4]
- "Reflation" [T4]
- "Handy-Whitman Index" [T5] aliases "Handy-Whitman"

Aliases added to existing answers (6):
- "CPI" + alias "CPI-U", "CPI-W"
- "Current dollars" + alias "future dollars"
- "ENR Construction Cost Index" + alias "CCI"
- "ENR Building Cost Index" + alias "BCI"
- "GDP deflator" + alias "deflator", "price deflator"
- "National Highway Construction Cost Index" + alias "FHWA index", "highway cost index"

## eco-breakeven-cvp-term

Justification: breakeven and CVP terms. Alias "breakeven years" removed (sweep).

Answers added (18) - format: name [tier] aliases - note:
- "Unit variable cost" [T1] aliases "variable cost per unit", "UVC"
- "Loss" [T1] aliases "net loss", "operating loss"
- "Unit cost" [T2] aliases "cost per unit"
- "Operating income" [T2] aliases "EBIT", "operating profit"
- "Average fixed cost" [T3] aliases "fixed cost per unit", "AFC"
- "Loss region" [T3] aliases "loss area", "loss zone"
- "Profit region" [T3] aliases "profit zone", "profit area"
- "Demand" [T3] aliases "demand function"
- "Cost function" [T3] aliases "total cost function", "cost equation"
- "Profit function" [T3] aliases "profit equation"
- "Gross margin" [T3] aliases "gross profit margin"
- "Capacity utilization" [T3] aliases "utilization"
- "Nonlinear breakeven" [T4] aliases "nonlinear breakeven analysis", "nonlinear CVP"
- "Financial leverage" [T4] aliases "DFL", "degree of financial leverage"
- "Breakeven interest rate" [T4] aliases "breakeven rate"
- "Breakeven life" [T4] aliases "breakeven service life"
- "Cost structure" [T4]
- "Diseconomies of scale" [T4]

Aliases added to existing answers (6):
- "Fixed cost" + alias "TFC", "total fixed cost"
- "Variable cost" + alias "TVC", "total variable cost"
- "Revenue" + alias "TR", "revenue function"
- "Total cost" + alias "TC"
- "Unit price" + alias "price"
- "Sales volume" + alias "units sold", "volume", "quantity", "output"

## eco-benefit-cost-public

Justification: public-project B/C terms. Aliases "New Starts" and "Small Starts" removed (sweep).

Answers added (28) - format: name [tier] aliases - note:
- "Net present value" [T1] aliases "NPV", "net present worth"
- "Initial cost" [T1] aliases "first cost", "capital cost", "initial investment", "construction cost"
- "Social benefits" [T2] aliases "societal benefits", "public benefits"
- "Safety benefits" [T2] aliases "crash reduction", "accident reduction", "reduced crashes", "crash cost savings"
- "Environmental benefits" [T2]
- "O&M costs" [T2] aliases "operation and maintenance costs", "maintenance costs"
- "Salvage value" [T2] aliases "residual value"
- "Equivalent annual benefits" [T2] aliases "annual benefits", "annual worth of benefits", "AW of benefits"
- "Equivalent annual cost" [T2] aliases "annual costs", "EUAC", "annual worth of costs"
- "Present worth of costs" [T2] aliases "PW of costs"
- "Analysis period" [T2] aliases "study period", "planning horizon"
- "Sensitivity analysis" [T2] aliases "sensitivity"
- "Constant dollars" [T2] aliases "real dollars"
- "Vehicle operating cost savings" [T3] aliases "VOC savings", "vehicle operating costs", "VOC"
- "Emissions reduction" [T3] aliases "reduced emissions"
- "Remaining service life" [T3] aliases "RSL", "remaining service life value"
- "Risk analysis" [T3]
- "Social welfare" [T3] aliases "welfare", "public welfare"
- "Public goods" [T3]
- "Induced demand" [T3] aliases "generated traffic", "induced traffic"
- "OMB Circular A-4" [T4] aliases "A-4", "Circular A-4"
- "USDOT BCA guidance" [T4] aliases "BCA guidance", "DOT benefit-cost guidance"
- "Nonmarket valuation" [T4] aliases "non-market goods"
- "Revealed preference" [T4]
- "Allocative efficiency" [T4] aliases "economic efficiency"
- "Free rider" [T4] aliases "free-rider problem"
- "Choice modeling" [T5] aliases "choice experiment", "discrete choice"
- "QALY" [T5] aliases "quality-adjusted life year"

Aliases added to existing answers (3):
- "Net benefits" + alias "B-C", "B minus C"
- "Sponsor costs" + alias "agency costs", "owner costs"
- "Do-nothing alternative" + alias "base case", "baseline"

## eco-tax-term

Justification: tax terms.

Answers added (30) - format: name [tier] aliases - note:
- "MACRS" [T2] aliases "modified accelerated cost recovery system"
- "Tax liability" [T2] aliases "taxes owed", "taxes payable", "taxes paid", "income taxes paid"
- "Tax savings" [T2] aliases "tax benefit"
- "Tax incentive" [T2] aliases "tax break"
- "Net income after taxes" [T2] aliases "NIAT", "net profit after taxes"
- "Capital loss" [T3]
- "Progressive tax" [T3] aliases "graduated tax", "progressive tax rates"
- "Tariff" [T3] aliases "import duty", "customs duty", "import tax", "duties"
- "Local tax" [T3] aliases "city tax", "municipal tax", "local income tax"
- "Carbon tax" [T3] aliases "carbon price", "carbon pricing"
- "Tax abatement" [T3] aliases "property tax abatement"
- "Tax exemption" [T3] aliases "exemption", "tax-exempt"
- "Loss carryback" [T4] aliases "carryback", "NOL carryback"
- "Flat tax" [T4]
- "Regressive tax" [T4]
- "Unemployment tax" [T4] aliases "FUTA", "SUTA", "unemployment insurance tax"
- "Self-employment tax" [T4]
- "Tax holiday" [T4]
- "R&D tax credit" [T4] aliases "research credit", "research and development tax credit"
- "NOPAT" [T4] aliases "net operating profit after taxes"
- "Deferred tax" [T4] aliases "tax deferral"
- "Like-kind exchange" [T4] aliases "1031 exchange", "Section 1031"
- "Pass-through entity" [T4] aliases "pass-through", "S corp", "S corporation"
- "C corporation" [T4] aliases "C corp"
- "Double taxation" [T4]
- "Dividend tax" [T4] aliases "qualified dividends"
- "Opportunity zone" [T5] aliases "qualified opportunity zone"
- "Low-income housing tax credit" [T5] aliases "LIHTC"
- "New markets tax credit" [T5] aliases "NMTC"
- "Historic tax credit" [T5] aliases "historic rehabilitation tax credit"

Aliases added to existing answers (4):
- "Property tax" + alias "real estate tax"
- "Taxable income" + alias "EBT", "earnings before taxes", "pretax income"
- "Payroll tax" + alias "Social Security tax", "Medicare tax"
- "Net operating loss" + alias "tax loss"

## eco-cost-estimating-term

Justification: cost-estimating terms. Overlap with cm-estimate-type-cost-component is 45%, close to the 50% limit.

Answers added (24) - format: name [tier] aliases - note:
- "Profit" [T1] aliases "fee"
- "Material cost" [T1] aliases "materials"
- "Equipment cost" [T1] aliases "equipment"
- "Budget estimate" [T2] aliases "budgetary estimate"
- "Estimator" [T2] aliases "cost estimator"
- "Historical cost data" [T2] aliases "historical data", "cost database", "cost data"
- "Vendor quotes" [T2] aliases "quotes", "supplier quotes", "sub quotes", "subcontractor quotes"
- "Estimate accuracy" [T3] aliases "accuracy", "accuracy range", "expected accuracy range"
- "Expert judgment" [T3] aliases "expert opinion"
- "Factor estimate" [T3] aliases "factor method", "factor estimating"
- "Regression analysis" [T3] aliases "regression", "cost regression"
- "Three-point estimate" [T3] aliases "PERT estimate", "PERT"
- "Monte Carlo simulation" [T3] aliases "Monte Carlo"
- "Cost per functional unit" [T3] aliases "cost per mile", "cost per lane mile", "cost per bed", "cost per seat"
- "MasterFormat" [T3] aliases "CSI MasterFormat"
- "UniFormat" [T3] aliases "UniFormat II"
- "Insurance" [T3] aliases "insurance cost"
- "Bond premium" [T3] aliases "bond", "bond cost"
- "Sales tax" [T3] aliases "tax"
- "Freight" [T3] aliases "shipping"
- "Mobilization" [T3] aliases "mob", "mobilization and demobilization"
- "Segmenting model" [T4] aliases "segmenting", "segmenting method"
- "Learning rate" [T4] aliases "learning curve percentage"
- "Management reserve" [T4] aliases "MR"

Aliases added to existing answers (5):
- "Markup" + alias "OH&P", "overhead and profit"
- "Escalation" + alias "inflation"
- "Conceptual estimate" + alias "feasibility estimate"
- "Six-tenths rule" + alias "scaling factor", "scaling exponent"
- "Assembly estimate" + alias "elemental estimate", "UniFormat estimate"

## eco-replacement-analysis

Justification: replacement-analysis terms.

Answers added (12) - format: name [tier] aliases - note:
- "Equivalent uniform annual cost" [T1] aliases "EUAC", "EAC", "equivalent annual cost", "annual cost", "annual worth", "AW"
- "First cost" [T1] aliases "initial cost", "purchase price", "first cost of challenger", "challenger first cost"
- "Present worth" [T2] aliases "PW", "present value"
- "Keep-or-replace decision" [T2] aliases "keep or replace", "keep vs replace", "replace", "keep", "retain", "repair or replace", "repair vs replace"
- "MARR" [T2] aliases "interest rate", "minimum attractive rate of return"
- "Replacement interval" [T3] aliases "optimal replacement interval", "optimal replacement age", "replacement age", "optimal replacement"
- "After-tax replacement analysis" [T3] aliases "after-tax replacement", "after-tax analysis"
- "Depreciation recapture" [T3] aliases "recapture"
- "Asset age" [T3] aliases "age", "equipment age"
- "Replacement policy" [T4]
- "Inadequacy" [T4]
- "Gain or loss on disposal" [T4] aliases "loss on disposal", "gain on sale", "loss on sale", "gain on disposal"

Aliases added to existing answers (4):
- "Obsolescence" + alias "technological change", "technology change"
- "Minimum EUAC" + alias "lowest annual cost", "lowest EAC"
- "Capital recovery cost" + alias "CR"
- "Retirement" + alias "abandon"

## eco-bond-term

Justification: bond terms.

Answers added (33) - format: name [tier] aliases - note:
- "Issuer" [T1] aliases "bond issuer"
- "Bondholder" [T1] aliases "investor"
- "Market interest rate" [T2] aliases "market rate", "market yield", "prevailing interest rate"
- "Bond issue" [T2] aliases "issuance", "bond issuance"
- "Semiannual coupon" [T2] aliases "semiannual", "semiannual payments"
- "Redemption value" [T3] aliases "redemption", "redemption price"
- "Underwriter" [T3] aliases "bond underwriter"
- "Rating agency" [T3] aliases "Moody's", "S&P", "Standard and Poor's", "Fitch"
- "Basis point" [T3] aliases "bps", "bp"
- "Coupon period" [T3]
- "Treasury note" [T3] aliases "T-note"
- "Treasury bill" [T3] aliases "T-bill"
- "Savings bond" [T3] aliases "EE bond", "I bond", "Series EE", "Series I"
- "Debt service" [T3] aliases "debt service payments"
- "Call price" [T4]
- "Call premium" [T4]
- "Puttable bond" [T4] aliases "put", "put provision", "putable bond"
- "Term bond" [T4]
- "Secondary market" [T4]
- "Primary market" [T4]
- "Trustee" [T4] aliases "bond trustee"
- "Liquidity risk" [T4]
- "Reinvestment risk" [T4]
- "Inflation risk" [T4]
- "Credit spread" [T4] aliases "spread", "yield spread"
- "TIPS" [T4] aliases "Treasury Inflation-Protected Securities"
- "Green bond" [T4]
- "Refunding" [T4] aliases "advance refunding", "refunding bonds"
- "Bond insurance" [T4] aliases "municipal bond insurance"
- "Clean price" [T5] aliases "flat price"
- "Dirty price" [T5] aliases "full price", "invoice price"
- "Bond ladder" [T5]
- "Debt service reserve fund" [T5] aliases "DSRF", "debt service reserve"

Aliases added to existing answers (5):
- "Face value" + alias "principal", "maturity value"
- "Maturity" + alias "term to maturity", "bond term"
- "Bond price" + alias "bond valuation"
- "Credit rating" + alias "AAA", "AAA rating"
- "Default risk" + alias "credit risk"

## eco-infrastructure-financing-source

Justification: infrastructure financing sources. Commercial paper left out (sweep).

Answers added (39) - format: name [tier] aliases - note:
- "Property taxes" [T1] aliases "ad valorem tax"
- "State funds" [T1] aliases "state funding", "state budget"
- "Local funds" [T1] aliases "local funding", "local match", "matching funds", "local share"
- "Debt financing" [T1] aliases "debt", "borrowing"
- "Farebox revenue" [T2] aliases "fares", "transit fares", "fare revenue"
- "Highway Trust Fund" [T2] aliases "HTF"
- "IIJA" [T2] aliases "Bipartisan Infrastructure Law", "BIL", "Infrastructure Investment and Jobs Act"
- "Appropriations" [T2] aliases "congressional appropriations", "legislative appropriations"
- "Formula funds" [T2] aliases "formula funding", "formula grants", "apportionments"
- "Stimulus funding" [T3] aliases "stimulus", "ARRA"
- "Earmarks" [T3] aliases "congressionally directed spending", "community project funding"
- "FEMA grants" [T3] aliases "FEMA", "FEMA funding", "FEMA Public Assistance"
- "RAISE grant" [T3] aliases "BUILD grant", "TIGER grant", "TIGER"
- "Ballot measure" [T3] aliases "bond referendum", "referendum", "voter-approved tax"
- "Parking revenue" [T3] aliases "parking fees"
- "Lease revenue" [T3] aliases "leases", "lease payments"
- "Stormwater utility fee" [T3] aliases "stormwater fee", "stormwater utility"
- "Connection fees" [T3] aliases "tap fees", "capacity fees", "system development charges", "SDC", "hookup fees"
- "FAST Act" [T4] aliases "Fixing America's Surface Transportation Act"
- "ARPA" [T4] aliases "American Rescue Plan", "American Rescue Plan Act"
- "Hazard Mitigation Grant Program" [T4] aliases "HMGP", "hazard mitigation grant"
- "USDA Rural Development" [T4] aliases "USDA RD", "USDA loans"
- "EDA grant" [T4] aliases "Economic Development Administration"
- "INFRA grant" [T4] aliases "INFRA"
- "Capital Investment Grants" [T4] aliases "CIG"
- "Advertising revenue" [T4]
- "Naming rights" [T4]
- "Concession revenue" [T4] aliases "concession fees"
- "Land sales" [T4] aliases "surplus land sales"
- "Philanthropy" [T4] aliases "donations", "private donations", "philanthropic funding"
- "Franchise fees" [T4]
- "Infrastructure fund" [T4] aliases "infrastructure investment fund"
- "Bond anticipation notes" [T4] aliases "BANs"
- "Lease financing" [T4] aliases "lease-purchase"
- "BRIC" [T5] aliases "Building Resilient Infrastructure and Communities"
- "Air rights" [T5] aliases "air rights sales"
- "Crowdfunding" [T5]
- "Lottery proceeds" [T5] aliases "lottery"
- "Sovereign wealth fund" [T5]

Aliases added to existing answers (4):
- "Bonds" + alias "munis", "municipal bonds"
- "Grants" + alias "state grants"
- "Public-private partnership" + alias "DBFOM", "design build finance", "DBF"
- "State infrastructure bank" + alias "infrastructure bank"

## eco-financial-ratio-metric

Justification: financial ratios and metrics. Cash ratio left out (sweep).

Answers added (34) - format: name [tier] aliases - note:
- "Net income" [T1] aliases "net profit", "net earnings"
- "Operating income" [T2] aliases "EBIT", "operating profit"
- "Liquidity ratio" [T2]
- "Return on sales" [T2] aliases "ROS"
- "Revenue growth" [T2] aliases "sales growth", "growth rate", "revenue growth rate"
- "Operating cash flow" [T2] aliases "OCF", "cash flow from operations"
- "Benefit-cost ratio" [T2] aliases "B/C ratio", "BCR", "B/C"
- "Solvency ratio" [T3]
- "Efficiency ratio" [T3] aliases "activity ratio"
- "Book value per share" [T3] aliases "BVPS"
- "Price-to-book ratio" [T3] aliases "P/B", "price to book", "market to book", "market-to-book ratio"
- "Dividend payout ratio" [T3] aliases "payout ratio"
- "Earnings growth" [T3] aliases "EPS growth"
- "Backlog" [T3] aliases "backlog ratio", "months of backlog"
- "MIRR" [T3] aliases "modified internal rate of return", "modified IRR"
- "Market capitalization" [T3] aliases "market cap"
- "WACC" [T3] aliases "weighted average cost of capital", "cost of capital"
- "Retention ratio" [T4] aliases "plowback ratio"
- "Sustainable growth rate" [T4] aliases "SGR"
- "Cash flow margin" [T4]
- "Burn rate" [T4]
- "Days inventory outstanding" [T4] aliases "DIO"
- "Days payable outstanding" [T4] aliases "DPO"
- "Capitalization ratio" [T4]
- "Degree of operating leverage" [T4] aliases "DOL", "operating leverage"
- "External rate of return" [T4] aliases "ERR"
- "EV/EBITDA" [T4] aliases "EV to EBITDA", "enterprise multiple"
- "Enterprise value" [T4]
- "Sharpe ratio" [T4]
- "Beta" [T4]
- "Cash-on-cash return" [T4] aliases "cash on cash"
- "Cap rate" [T4] aliases "capitalization rate"
- "Residual income" [T5]
- "Tobin's q" [T5]

Aliases added to existing answers (1):
- "Economic value added" + alias "economic profit"

## eco-financial-statement-term

Justification: financial statement line items and terms.

Answers added (32) - format: name [tier] aliases - note:
- "Salaries" [T2] aliases "wages", "salaries and wages", "payroll expense", "payroll"
- "Pretax income" [T2] aliases "EBT", "earnings before taxes", "income before taxes"
- "Equipment" [T2] aliases "machinery and equipment"
- "Common stock" [T2] aliases "capital stock"
- "Direct costs" [T2] aliases "contract costs"
- "EBITDA" [T2] aliases "earnings before interest taxes depreciation amortization"
- "Amortization" [T3] aliases "amortization expense"
- "Prepaid expenses" [T3] aliases "prepaid"
- "Marketable securities" [T3] aliases "short-term investments"
- "Investments" [T3] aliases "long-term investments"
- "Land" [T3]
- "Buildings" [T3]
- "Preferred stock" [T3]
- "Earnings per share" [T3] aliases "EPS"
- "Gain or loss on sale" [T3] aliases "gain on sale", "loss on sale", "gain on disposal"
- "Allowance for doubtful accounts" [T3] aliases "bad debt allowance", "allowance for bad debts"
- "Bad debt expense" [T3] aliases "bad debt"
- "Interest income" [T3]
- "Other income" [T3] aliases "non-operating income", "other income and expense"
- "Wages payable" [T3] aliases "accrued wages", "salaries payable"
- "R&D expense" [T3] aliases "R&D", "research and development"
- "Indirect costs" [T3] aliases "overhead"
- "Treasury stock" [T4]
- "Percentage of completion" [T4] aliases "POC", "percentage-of-completion method"
- "Construction in progress" [T4] aliases "CIP", "work in progress", "WIP"
- "Warranty reserve" [T4] aliases "warranty liability"
- "Lease liability" [T4] aliases "leases", "lease obligations"
- "Accrued interest" [T4]
- "Completed contract method" [T5] aliases "completed contract"
- "Right-of-use asset" [T5] aliases "ROU asset"
- "Contract liabilities" [T5]
- "Extraordinary items" [T5]

Aliases added to existing answers (5):
- "Revenue" + alias "top line"
- "Equity" + alias "net worth"
- "Expenses" + alias "opex"
- "Cost of goods sold" + alias "cost of revenue"
- "SG&A" + alias "G&A", "general and administrative"

## eco-value-engineering-term

Justification: value engineering terms.

Answers added (19) - format: name [tier] aliases - note:
- "VE study" [T1] aliases "VE workshop", "value engineering study", "VE session", "workshop"
- "Unnecessary cost" [T2]
- "VE team" [T2] aliases "multidisciplinary team"
- "VE recommendation" [T2] aliases "recommendation"
- "Required function" [T3]
- "Gold plating" [T3] aliases "overdesign"
- "Function cost" [T3] aliases "cost of function"
- "Value management" [T3]
- "VE report" [T3] aliases "VE study report"
- "Lawrence Miles" [T3] aliases "Miles", "Larry Miles", "Lawrence D. Miles"
- "Value planning" [T4]
- "Cost/worth ratio" [T4] aliases "cost worth ratio"
- "Performance attributes" [T4] aliases "performance"
- "Value metrics" [T4]
- "40-hour workshop" [T4] aliases "five-day workshop"
- "General Electric" [T4] aliases "GE"
- "23 CFR 627" [T5] aliases "FHWA VE regulation", "FHWA VE"
- "OMB Circular A-131" [T5] aliases "A-131", "Circular A-131", "OMB A-131"
- "VE threshold" [T5]

Aliases added to existing answers (3):
- "Creative phase" + alias "idea generation", "ideation"
- "Implementation phase" + alias "post-workshop"
- "Weighted evaluation" + alias "decision matrix"

## eco-risk-uncertainty-technique

Justification: risk and uncertainty techniques. Game theory left out (sweep).

Answers added (30) - format: name [tier] aliases - note:
- "Probability analysis" [T1] aliases "probability", "probabilistic analysis"
- "Probability distribution" [T2] aliases "distribution", "PDF", "probability density function"
- "Quantitative risk analysis" [T3] aliases "QRA", "quantitative risk assessment"
- "Qualitative risk analysis" [T3] aliases "qualitative risk assessment"
- "Contingency analysis" [T3] aliases "contingency", "contingency allowance"
- "Range estimating" [T3] aliases "range estimate"
- "Confidence interval" [T3] aliases "confidence level", "confidence bounds"
- "Cumulative distribution" [T3] aliases "CDF", "S-curve", "cumulative probability curve"
- "Normal distribution" [T3] aliases "Gaussian distribution", "bell curve"
- "Triangular distribution" [T3]
- "Histogram" [T3]
- "Risk premium" [T3]
- "Risk attitude" [T3] aliases "risk averse", "risk aversion", "risk neutral", "risk seeking", "risk tolerance", "risk appetite"
- "Payoff table" [T3] aliases "payoff matrix", "decision table", "decision matrix"
- "Risk score" [T3] aliases "risk rating"
- "Percentile estimate" [T4] aliases "P50", "P80", "P90", "P10", "percentile"
- "Beta distribution" [T4] aliases "beta-PERT"
- "Uniform distribution" [T4]
- "Lognormal distribution" [T4] aliases "lognormal"
- "Beta" [T4] aliases "beta coefficient"
- "CAPM" [T4] aliases "capital asset pricing model"
- "Influence diagram" [T4]
- "Fault tree analysis" [T4] aliases "fault tree", "FTA"
- "Event tree analysis" [T4] aliases "event tree"
- "FMEA" [T4] aliases "failure mode and effects analysis"
- "Risk breakdown structure" [T4] aliases "RBS"
- "Stress testing" [T4] aliases "stress test"
- "Correlation analysis" [T4] aliases "correlation"
- "Regression analysis" [T4] aliases "regression"
- "Bootstrapping" [T5] aliases "bootstrap"

Aliases added to existing answers (3):
- "Monte Carlo simulation" + alias "simulation", "stochastic simulation"
- "Expected value" + alias "mean", "expected return"
- "Three-point estimate" + alias "PERT", "optimistic pessimistic most likely", "most likely"

## Existing answers believed wrong or mis-tiered

None found.

## Unresolved sweep hits

None.

## Matcher quirks to report (not fixed; the engine was out of scope)

- Factor notation: "a" is a stopword, so "(P/A, g, i, n)" (the geometric-gradient factor) and "P/A,g" normalize to the same key as "(P/G, i, n)" and match the Arithmetic gradient answer. Typing the geometric-gradient notation therefore scores as arithmetic gradient. "i_a" normalizes to "i".
- Partial/fuzzy misroutes such as "accelerated depreciation" → Accumulated depreciation were fixed by adding the missing answers explicitly.

## Facts verified online

None needed beyond standard FE-handbook factor notation.

