# Answer gaps: construction-management

Method: for each prompt, 25-120 brainstormed player inputs were run through `npm run content:try -- <id> --file <f> --misses`. Each miss became a new answer (valid and missing), an alias (variant of an existing answer) or was left out (invalid, too vague, or unverifiable). Unless a note says otherwise, each added answer is a standard US construction-management term that a player would type and that was missing or matched the wrong answer. Tiers follow the "how obscure for the audience" rule: tier 0-1 for terms in every intro CM course, tier 4-5 for specialist ones.

Checks at finish: `content:validate --topic construction-management` 0 errors, 0 warnings. `content:sweep --topic construction-management` FLAGGED 0 (baseline 0). `content:diff -- HEAD` confirms no existing prompt, answer, tier or alias changed.

Totals (npm run content:diff -- HEAD --topic construction-management): 508 answers and 190 aliases added since HEAD.

## cm-project-delivery-contract-type

Justification: missing delivery methods (CPPC, design-assist, BOOT, DBF, DBFM, EPCM, PFI), procurement methods (sole source, invited bidding, two-step bidding, reverse auction, prequalification) and contract types (incentive, force account, concession, availability payment, framework agreement, master builder).

Answers added (18) - format: name [tier] aliases - note:
- "Cost plus percentage of cost" [T3] aliases "CPPC", "cost plus percentage", "cost plus percentage fee"
- "Design-assist" [T3]
- "Sole source procurement" [T3] aliases "sole source", "single source", "noncompetitive procurement"
- "Invited bidding" [T3] aliases "selective bidding", "invitational bidding", "select bid list"
- "Prequalification" [T3] aliases "prequalified bidding", "prequalified bidders"
- "Incentive contract" [T3] aliases "incentive contracting"
- "Build-own-operate-transfer" [T4] aliases "BOOT"
- "Design-build-finance" [T4] aliases "DBF"
- "Two-step bidding" [T4] aliases "two-step", "two-step sealed bidding", "two step procurement"
- "Force account" [T4] aliases "own forces", "force account work"
- "Concession" [T4] aliases "toll concession", "concession agreement"
- "Design-build-finance-maintain" [T5] aliases "DBFM"
- "EPCM" [T5] aliases "engineering procurement construction management"
- "Private finance initiative" [T5] aliases "PFI"
- "Availability payment" [T5] aliases "availability payment P3", "availability payment concession"
- "Reverse auction" [T5] aliases "reverse auction bidding"
- "Framework agreement" [T5] aliases "framework contract"
- "Master builder" [T5] aliases "master builder approach"

Aliases added to existing answers (6):
- "Lump sum" + alias "hard money", "hard money contract"
- "Competitive bidding" + alias "open bidding", "open competitive bidding"
- "Guaranteed maximum price" + alias "GMAX", "guaranteed max price"
- "Agency CM" + alias "construction management", "CM", "pure CM", "construction manager agency"
- "Construction manager/general contractor" + alias "CMc", "construction manager/contractor"
- "Indefinite delivery indefinite quantity" + alias "task order contract", "delivery order contract"

## cm-bid-process-document-event

Justification: bonds, bid security forms, RFQ/SOQ/EOI/shortlist/interview steps, bid evaluation terms (responsive bid, responsibility determination, apparent low bidder, bid leveling) and bidding misconduct terms (bid shopping, bid peddling) that players typed and that were missing. Removed for the sweep: aliases "bid day", "public notice", "bidder questions", "pre-bid questions".

Answers added (25) - format: name [tier] aliases - note:
- "Bid documents" [T1] aliases "bid package", "contract documents", "bidding documents", "bid set"
- "Performance bond" [T2]
- "Payment bond" [T2]
- "Request for quotation" [T2] aliases "request for quote", "quote request", "quotation request"
- "Bid deadline" [T2] aliases "bid due date", "bid date", "bid closing"
- "Pre-bid RFI" [T2] aliases "RFI", "request for information", "bidder RFI"
- "Bid security" [T2] aliases "bid guarantee", "proposal guaranty", "bid deposit"
- "Apparent low bidder" [T2] aliases "low bidder", "apparent low bid", "lowest bidder"
- "Unit prices" [T3] aliases "unit price schedule"
- "Certified check" [T3] aliases "cashier's check", "bid check"
- "Responsive bid" [T3] aliases "responsiveness", "nonresponsive bid", "bid responsiveness"
- "Bid shopping" [T3]
- "Bid leveling" [T3] aliases "bid levelling", "scope sheet", "leveling sheet", "scope review", "bid leveling sheet"
- "Substitution request" [T3] aliases "prior approval request", "or equal", "or-equal request", "request for substitution"
- "Statement of qualifications" [T3] aliases "SOQ"
- "Shortlist" [T3] aliases "shortlisting"
- "Interview" [T3] aliases "shortlist interview", "oral presentation"
- "Letter of intent" [T3] aliases "LOI", "letter of intent to award"
- "Certificate of insurance" [T3] aliases "COI", "insurance certificate"
- "Responsibility determination" [T4] aliases "responsible bidder", "bidder responsibility"
- "Bid withdrawal" [T4] aliases "withdrawal of bid"
- "Bid mistake" [T4] aliases "mistake in bid", "bid error"
- "Bid peddling" [T4]
- "Expression of interest" [T4] aliases "EOI", "letter of interest"
- "Best and final offer" [T4] aliases "BAFO"

Aliases added to existing answers (5):
- "Bid form" + alias "bid sheet"
- "Invitation to bid" + alias "legal notice", "legal advertisement"
- "Bid tabulation" + alias "bid results"
- "Pre-bid meeting" + alias "site visit", "job walk", "mandatory pre-bid", "pre-bid site visit"
- "Notice of award" + alias "contract award"

## cm-estimate-type-cost-component

Justification: standard cost components (OH&P, hard/soft costs, allowances, temporary facilities/utilities, supervision, land, financing, design fees, cleanup, equipment operating cost) and estimate types (budget, engineer's, control, check estimate). Note: overlap with eco-cost-estimating-term is now 45% of the smaller prompt, close to the 50% near-duplicate limit.

Answers added (19) - format: name [tier] aliases - note:
- "Overhead and profit" [T1] aliases "OH&P", "O&P"
- "Quantity takeoff" [T1] aliases "takeoff", "QTO", "quantities"
- "Productivity" [T2] aliases "labor productivity", "production rate", "productivity factor"
- "Crew rate" [T2] aliases "crew cost", "crew composition", "crew mix"
- "Budget estimate" [T2] aliases "budgetary estimate", "budget"
- "Engineer's estimate" [T2] aliases "opinion of probable construction cost", "OPCC", "opinion of probable cost"
- "Hard costs" [T2]
- "Soft costs" [T2]
- "Allowances" [T2] aliases "cash allowance"
- "Temporary facilities" [T2] aliases "temp facilities"
- "Supervision" [T2] aliases "field supervision"
- "Control estimate" [T3] aliases "control budget"
- "Design fees" [T3] aliases "A/E fees", "engineering fees", "architect fees"
- "Land cost" [T3] aliases "land acquisition", "land"
- "Financing cost" [T3] aliases "financing", "construction loan interest", "interest during construction"
- "Temporary utilities" [T3] aliases "temp utilities", "utilities"
- "Cleanup" [T3] aliases "final cleaning", "cleaning"
- "Equipment operating cost" [T3] aliases "fuel", "equipment operating", "operating cost"
- "Check estimate" [T4]

Aliases added to existing answers (7):
- "Labor" + alias "wages", "wage rate", "labor rate"
- "Equipment" + alias "equipment rental", "rental equipment"
- "Home office overhead" + alias "OH", "G&A", "general and administrative", "home office"
- "Field overhead" + alias "general requirements"
- "Labor burden" + alias "payroll taxes"
- "Mobilization" + alias "mob/demob"
- "Cost index" + alias "ENR", "ENR index"

## cm-cpm-calculation-term

Justification: basic network terms (activity, network diagram, relationship, node/event, EET/LET) and time-cost terms (normal/crash cost, least-cost duration). EST/EFT/LST/LFT aliases added to the existing ES/EF/LS/LF answers.

Answers added (11) - format: name [tier] aliases - note:
- "Activity" [T1] aliases "task"
- "Network diagram" [T1] aliases "network", "logic network", "logic diagram", "project network"
- "Relationship" [T1] aliases "dependency", "logic tie", "logic", "precedence relationship"
- "Node" [T2] aliases "event node", "event"
- "Time-cost tradeoff" [T3] aliases "time cost tradeoff analysis"
- "Earliest event time" [T3] aliases "EET", "early event time"
- "Latest event time" [T3] aliases "LET", "late event time"
- "Workday calendar" [T3] aliases "calendar", "workdays", "work calendar", "activity calendar"
- "Normal cost" [T4]
- "Crash cost" [T4]
- "Least-cost duration" [T4] aliases "least cost", "optimum duration", "minimum cost duration"

Aliases added to existing answers (5):
- "Early start" + alias "earliest start", "earliest start time", "EST"
- "Early finish" + alias "earliest finish", "earliest finish time", "EFT"
- "Late start" + alias "latest start", "latest start time", "LST"
- "Late finish" + alias "latest finish", "latest finish time", "LFT"
- "Duration" + alias "project duration"

## cm-schedule-type-technique

Justification: Last Planner System, pull planning, WBS, schedule compression, TIA, resource histogram, AOA and common schedule types (detailed, preliminary, procurement, submittal schedule, weekly work plan).

Answers added (14) - format: name [tier] aliases - note:
- "Last Planner System" [T2] aliases "last planner", "LPS"
- "Pull planning" [T2] aliases "pull plan", "pull scheduling"
- "Detailed schedule" [T2] aliases "detail schedule"
- "Preliminary schedule" [T2] aliases "conceptual schedule"
- "Work breakdown structure" [T2] aliases "WBS"
- "Schedule compression" [T2] aliases "compression"
- "Procurement schedule" [T2] aliases "material procurement schedule"
- "Activity on arrow" [T3] aliases "AOA", "arrow diagram", "ADM", "arrow diagramming method"
- "Time impact analysis" [T3] aliases "TIA"
- "Weekly work plan" [T3] aliases "WWP"
- "Time-cost tradeoff" [T3]
- "Submittal schedule" [T3]
- "Resource histogram" [T3] aliases "manpower histogram", "labor histogram", "manpower loading"
- "Phase scheduling" [T4] aliases "phase schedule", "phase pull"

Aliases added to existing answers (3):
- "Baseline schedule" + alias "contract schedule"
- "Network diagram" + alias "AON", "activity on node"
- "Linear scheduling method" + alias "time chainage", "time-chainage diagram"

## cm-earned-value-term

Justification: EVMS terms from ANSI/EIA-748 practice (EVT, IBR, CPR, rebaselining, LRE, BCWR, SV(t)) and progress-measurement methods (units complete, cost ratio).

Answers added (11) - format: name [tier] aliases - note:
- "Earned value management system" [T2] aliases "EVMS", "earned value management"
- "Variance analysis" [T3] aliases "VAR", "variance analysis report", "variance threshold"
- "Earned value technique" [T4] aliases "EVT", "earning rules", "earned value method"
- "Units complete" [T4] aliases "units completed", "units complete method"
- "Rebaselining" [T4] aliases "rebaseline", "replanning"
- "Integrated baseline review" [T5] aliases "IBR"
- "Contract performance report" [T5] aliases "CPR", "IPMR", "integrated program management report"
- "Cost ratio method" [T5] aliases "cost-to-cost", "cost to cost method"
- "SV(t)" [T5] aliases "time variance", "time-based schedule variance"
- "Budgeted cost of work remaining" [T5] aliases "BCWR"
- "Latest revised estimate" [T5] aliases "LRE"

Aliases added to existing answers (3):
- "Performance measurement baseline" + alias "baseline", "cost baseline", "performance baseline"
- "Earned schedule" + alias "ES"
- "Weighted milestone method" + alias "incremental milestone"

## cm-contract-clause-term

Justification: construction contract clauses common in AIA A201/EJCDC/ConsensusDocs-style documents. Severability, Entire agreement, Survival, Counterparts and Choice of law were deliberately NOT added because they made this prompt a near-duplicate (53%) of eth-contract-element-clause. "Owner's right to carry out the work" was shortened to "Owner's right to perform" (5-word name limit).

Answers added (43) - format: name [tier] aliases - note:
- "Payment terms" [T1] aliases "payment clause", "progress payments", "payment"
- "Contract time" [T1] aliases "contract duration", "time for completion"
- "Contract sum" [T1] aliases "contract price", "contract amount"
- "Time extension" [T1] aliases "extension of time", "EOT"
- "Insurance requirements" [T1] aliases "insurance", "insurance clause"
- "Dispute resolution clause" [T1] aliases "dispute resolution", "disputes clause", "disputes"
- "Arbitration clause" [T1] aliases "arbitration", "binding arbitration"
- "Changes clause" [T2] aliases "changes"
- "Claims clause" [T2] aliases "claims", "claims procedure"
- "Mediation clause" [T2] aliases "mediation"
- "Bonding requirements" [T2] aliases "bonds", "bond requirements", "performance and payment bonds"
- "Schedule of values" [T2] aliases "SOV"
- "Progress schedule" [T2] aliases "schedule", "schedule clause", "construction schedule"
- "Contingency" [T2] aliases "contractor's contingency", "owner's contingency"
- "Allowances" [T2] aliases "cash allowance"
- "Unit prices" [T2]
- "Submittals clause" [T2] aliases "submittals", "submittal requirements"
- "Safety clause" [T2] aliases "safety", "safety requirements", "protection of persons and property"
- "Excusable delay" [T2]
- "Weather delay" [T2] aliases "adverse weather", "weather days", "weather clause"
- "Delay clause" [T2] aliases "delays", "delays and extensions of time"
- "Mechanic's lien" [T2] aliases "lien", "construction lien", "lien clause"
- "Punch list" [T2]
- "Alternates" [T3] aliases "add alternate"
- "Acceleration" [T3] aliases "acceleration clause"
- "Correction period" [T3] aliases "one-year correction period", "correction of work"
- "Standard of care" [T3]
- "Duty to defend" [T3] aliases "defend", "defense clause"
- "Additional insured" [T3] aliases "additional insured requirement"
- "Right to audit" [T3] aliases "audit clause", "audit rights"
- "Confidentiality" [T3] aliases "confidentiality clause", "nondisclosure"
- "Compliance with laws" [T3] aliases "compliance with laws and regulations"
- "Permits clause" [T3] aliases "permits", "permits and fees"
- "Cleanup clause" [T3] aliases "cleanup", "cleaning up"
- "Right to cure" [T3] aliases "cure period", "cure notice", "notice to cure"
- "Equitable adjustment" [T3] aliases "request for equitable adjustment", "REA"
- "Constructive change" [T3]
- "Or-equal clause" [T3] aliases "or equal", "substitutions", "substitutions clause"
- "Venue" [T4] aliases "forum selection", "venue clause"
- "No oral modification" [T4] aliases "written modification clause"
- "Key personnel clause" [T4] aliases "key personnel"
- "Hazardous materials clause" [T4] aliases "hazardous materials"
- "Owner's right to perform" [T5] aliases "owner's right to carry out work"

Aliases added to existing answers (1):
- "Warranty" + alias "one year warranty", "warranty period"

## cm-bond-insurance-type

Justification: missing bond and insurance lines (surety bond as a generic answer, products-completed operations, retention/advance payment bonds, installation floater, contractual liability, CAR, marine P&I, maritime employer's liability).

Answers added (9) - format: name [tier] aliases - note:
- "Surety bond" [T1] aliases "contract surety bond", "construction bond", "contract bond"
- "Products-completed operations" [T3] aliases "completed operations"
- "Retention bond" [T4] aliases "retainage bond", "retention release bond"
- "Installation floater" [T4]
- "Contractual liability" [T4] aliases "contractual liability coverage"
- "Contractor's all risk" [T4] aliases "CAR insurance", "CAR"
- "Advance payment bond" [T4] aliases "advance payment guarantee"
- "Protection and indemnity" [T5] aliases "P&I", "P&I insurance"
- "Maritime employer's liability" [T5] aliases "MEL", "Jones Act coverage", "Jones Act"

Aliases added to existing answers (2):
- "General liability insurance" + alias "liability insurance"
- "Builder's risk insurance" + alias "property insurance", "builders all risk"

## cm-construction-admin-document

Justification: field and closeout documents (logs, reports, certificates, test reports, notices) a CM player would type. Alias "change log" removed (collision).

Answers added (36) - format: name [tier] aliases - note:
- "Project schedule" [T1] aliases "schedule", "construction schedule", "CPM schedule", "baseline schedule"
- "Contract documents" [T1] aliases "contract", "contract docs"
- "Contract drawings" [T1] aliases "drawings", "plans", "construction drawings", "IFC drawings"
- "Specifications" [T1] aliases "specs", "project manual"
- "Schedule update" [T2] aliases "updated schedule", "monthly schedule update"
- "Look-ahead schedule" [T2] aliases "lookahead", "three week lookahead", "3-week lookahead", "two week lookahead"
- "Incident report" [T2] aliases "accident report", "injury report", "incident investigation report"
- "Progress report" [T2] aliases "monthly report", "weekly report", "monthly progress report", "weekly progress report"
- "Toolbox talk" [T2] aliases "safety meeting", "tailgate meeting", "toolbox talk sign-in", "tailboard"
- "Field observation report" [T2] aliases "site visit report", "field observation", "site observation report"
- "Correspondence log" [T2] aliases "correspondence", "letters"
- "Warranties" [T2] aliases "warranty letter", "warranty documents"
- "Closeout documents" [T2] aliases "closeout", "closeout package", "closeout submittals"
- "Building permit" [T2] aliases "permit"
- "Product data" [T2] aliases "product data sheets", "cut sheets", "data sheets"
- "RFI log" [T2] aliases "RFI register", "RFI tracking log"
- "Change order log" [T2] aliases "CO log"
- "Cost report" [T3] aliases "budget report", "job cost report", "cost-to-complete report"
- "Near miss report" [T3]
- "Job hazard analysis" [T3] aliases "JHA", "JSA", "job safety analysis", "AHA", "activity hazard analysis"
- "Weather log" [T3] aliases "weather report"
- "Notice of delay" [T3] aliases "delay notice"
- "Notice of claim" [T3] aliases "claim notice", "claim"
- "Material receiving report" [T3] aliases "receiving report", "receiving log", "material receiving log"
- "Equipment log" [T3] aliases "equipment report", "equipment hours log"
- "Visitor log" [T3] aliases "sign-in sheet", "site sign-in sheet", "sign in log"
- "Inspection card" [T3] aliases "job card", "permit card", "inspection record card"
- "Certificate of compliance" [T3] aliases "certificate of conformance", "COC"
- "Certificate of insurance" [T3] aliases "COI", "insurance certificate"
- "Final pay application" [T3] aliases "final payment", "final pay app", "retainage release", "release of retainage"
- "Certificate of final completion" [T3] aliases "final completion certificate", "final acceptance", "final acceptance letter"
- "Compaction test report" [T3] aliases "compaction test", "compaction report", "density test", "nuclear density test", "proctor report"
- "Concrete cylinder report" [T3] aliases "cylinder breaks", "break report", "concrete test report", "compressive strength report"
- "Special inspection report" [T3] aliases "special inspection"
- "Proposal request" [T3] aliases "PR", "AIA G709"
- "Attic stock" [T4] aliases "spare parts", "extra materials"

Aliases added to existing answers (2):
- "Daily report" + alias "site diary", "field report"
- "Field order" + alias "field directive", "work directive", "work directive change", "WDC"

## cm-earthwork-mass-haul-term

Justification: common earthwork vocabulary missing at tier 0-2 (cut and fill, earthwork volume, compaction, cubic yard, grades, subgrade, profile, stationing, import/export, OMC, Proctor). Alias "in place" removed for the sweep.

Answers added (19) - format: name [tier] aliases - note:
- "Cut and fill" [T0]
- "Earthwork volume" [T1] aliases "volume", "earthwork quantity"
- "Compaction" [T1]
- "Cubic yard" [T1] aliases "CY", "yardage", "yd3"
- "Side slope" [T2] aliases "slope ratio", "cut slope", "fill slope"
- "Finished grade" [T2] aliases "finish grade", "FG", "proposed grade", "design grade"
- "Existing grade" [T2] aliases "existing ground", "EG", "natural ground", "original ground"
- "Subgrade" [T2] aliases "subgrade elevation"
- "Profile" [T2] aliases "centerline profile", "profile view", "grade line"
- "Stationing" [T2] aliases "station"
- "Import" [T2] aliases "import fill", "imported fill"
- "Export" [T2] aliases "export material", "haul off"
- "Unit weight" [T2] aliases "density", "dry density", "dry unit weight"
- "Haul road" [T3] aliases "haul route"
- "Moisture content" [T3] aliases "water content"
- "Optimum moisture content" [T3] aliases "OMC", "optimum moisture"
- "Proctor test" [T3] aliases "proctor", "maximum dry density"
- "Pay line" [T4] aliases "pay limits"
- "Spot elevation" [T4] aliases "spot grade"

Aliases added to existing answers (3):
- "Shrinkage" + alias "compaction factor", "shrink/swell"
- "Bank cubic yard" + alias "in-place volume"
- "Mass ordinate" + alias "cumulative volume", "cumulative yardage", "accumulated volume"

## cm-equipment-production-cost-term

Justification: equipment cost and production terms (ownership/operating cost components, cycle time, efficiency, rimpull, etc.).

Answers added (27) - format: name [tier] aliases - note:
- "Bucket capacity" [T1] aliases "bucket size", "rated capacity", "bucket volume"
- "Hourly cost" [T1] aliases "cost per hour", "hourly rate", "equipment rate"
- "Unit cost" [T1] aliases "cost per cubic yard", "cost per unit", "unit production cost", "cost per yard"
- "Cycles per hour" [T2] aliases "trips per hour", "cycles/hr", "loads per hour"
- "Travel speed" [T2] aliases "speed", "haul speed", "return speed"
- "Horsepower" [T2] aliases "hp", "engine power", "flywheel horsepower"
- "Fleet size" [T2] aliases "number of trucks", "number of haul units", "truck count", "number of units"
- "Useful life" [T2] aliases "life", "service life"
- "Straight-line depreciation" [T2] aliases "straight line"
- "Book value" [T2]
- "Fixed time" [T3] aliases "fixed cycle time"
- "Variable time" [T3] aliases "variable cycle time"
- "Wait time" [T3] aliases "waiting time", "idle time", "queue time"
- "Operating weight" [T3]
- "Required rimpull" [T3] aliases "required pull", "power required", "required power"
- "Push loading" [T3] aliases "pusher", "pusher tractor", "push-loaded scraper"
- "Blade capacity" [T3] aliases "blade load", "blade volume", "dozer blade capacity"
- "Dozer production" [T3] aliases "dozing production"
- "Compactor production" [T3] aliases "compaction production"
- "Number of passes" [T3] aliases "passes", "coverages"
- "Lift thickness" [T3] aliases "lift", "lift depth"
- "Economic life" [T3]
- "Declining balance" [T3] aliases "declining balance depreciation", "double declining balance", "DDB"
- "Lubrication" [T3] aliases "lube", "oil", "grease", "lubricants"
- "Mobilization" [T3] aliases "mob", "mobilization cost", "move-in"
- "Queuing" [T4] aliases "queue", "queueing", "queuing theory"
- "Wear parts" [T4] aliases "ground engaging tools", "GET", "cutting edges", "wear items"

Aliases added to existing answers (3):
- "Productivity" + alias "hourly production", "output", "LCY per hour", "BCY per hour", "production per hour"
- "Rimpull" + alias "tractive effort", "power available", "available rimpull"
- "Interest, insurance and taxes" + alias "interest", "insurance", "taxes"

## cm-temporary-structure-work

Justification: temporary works and site facilities (tower crane, barricades, temporary traffic control, guardrail systems, etc.).

Answers added (33) - format: name [tier] aliases - note:
- "Tower crane" [T1]
- "Barricades" [T1] aliases "traffic barricades"
- "Temporary traffic control" [T1] aliases "traffic control", "work zone traffic control", "TTC", "maintenance of traffic", "MOT", "work zone", "traffic cones", "cones"
- "Guardrail system" [T1] aliases "guardrail", "temporary guardrail", "handrail", "toe board", "perimeter cable"
- "Temporary concrete barrier" [T2] aliases "jersey barrier", "concrete barrier", "traffic barrier", "K-rail", "TCB"
- "Detour" [T2] aliases "temporary detour", "detour route", "bypass road"
- "Temporary lighting" [T2] aliases "temp lighting", "light tower", "light plant"
- "Temporary water" [T2] aliases "temp water"
- "Temporary heat" [T2] aliases "temp heat", "heaters", "temporary heaters"
- "Safety net" [T2] aliases "safety netting", "netting", "debris netting"
- "Work platform" [T2] aliases "platform", "working platform", "temporary platform"
- "Temporary ramp" [T2] aliases "ramp", "access ramp", "construction ramp"
- "Temporary stairs" [T2] aliases "stairs", "stair tower", "scaffold stairs"
- "Laydown area" [T2] aliases "laydown yard", "staging area", "storage area"
- "Storage container" [T2] aliases "conex", "conex box", "connex", "connex box", "shipping container"
- "Concrete washout" [T2] aliases "washout", "washout pit"
- "Inlet protection" [T2] aliases "storm drain inlet protection", "inlet filter", "inlet sock"
- "Fiber rolls" [T2] aliases "straw wattles", "wattles", "sediment logs"
- "Temporary retaining wall" [T2] aliases "earth retention", "excavation support", "support of excavation", "SOE", "temporary shoring wall"
- "Slipform" [T3] aliases "slipforming"
- "Table forms" [T3] aliases "flying forms", "flying tables", "flying formwork"
- "Gang forms" [T3] aliases "gang forming"
- "Temporary traffic signals" [T3] aliases "temporary signals", "temp signals", "portable signals"
- "Bypass pumping" [T3] aliases "bypass", "sewer bypass", "flow bypass"
- "Crane pad" [T3] aliases "crane platform", "crane foundation", "tower crane foundation"
- "Erosion control blanket" [T3] aliases "ECB", "erosion blanket", "erosion mat"
- "Check dam" [T3] aliases "rock check dam"
- "Tiebacks" [T3] aliases "tieback anchors", "ground anchors"
- "Soil nail wall" [T3] aliases "soil nails", "soil nailing"
- "Temporary roof" [T3] aliases "temporary roofing"
- "Temporary partitions" [T3] aliases "temporary walls", "dust walls", "dust barriers", "dust partition"
- "Wheel wash" [T4] aliases "wash station", "tire wash", "truck wash"
- "Catch platform" [T4]

Aliases added to existing answers (7):
- "Scaffolding" + alias "staging"
- "Shoring" + alias "screw jacks", "post shores", "jack shores", "temporary shoring"
- "Construction fence" + alias "fencing", "chain link fence", "hoarding"
- "Job trailer" + alias "site office"
- "Haul road" + alias "temporary access"
- "Crane mat" + alias "swamp mats", "access mats", "mats"
- "Weather enclosure" + alias "tarps", "tent", "temporary shelter"

## cm-construction-drawing-view

Justification: drawing views, sheet types and drawing conventions players type.

Answers added (30) - format: name [tier] aliases - note:
- "Front view" [T2] aliases "front"
- "Top view" [T2]
- "Side view" [T2] aliases "right side view", "left side view", "end view"
- "Working drawings" [T2] aliases "construction documents", "CDs", "CD set", "construction drawings", "issued for construction", "IFC drawings"
- "Sketch" [T2] aliases "SK", "field sketch"
- "Schematic drawings" [T3] aliases "schematic", "schematic design drawings", "SD drawings"
- "General notes" [T3] aliases "general notes sheet", "notes sheet"
- "Lighting plan" [T3] aliases "photometric plan", "roadway lighting plan"
- "Paving plan" [T3] aliases "pavement plan", "paving and grading plan"
- "Layout plan" [T3] aliases "geometric plan", "geometry plan", "staking plan", "horizontal control plan", "dimension plan"
- "Rendering" [T3] aliases "architectural rendering", "3D rendering"
- "3D view" [T3] aliases "3D drawing", "3D model view"
- "Plat" [T3] aliases "subdivision plat", "final plat", "plat map", "plat of survey"
- "Boundary survey" [T3] aliases "ALTA survey", "ALTA"
- "Redlines" [T3] aliases "redline drawings", "markups", "redline markups"
- "Design development drawings" [T4] aliases "DD drawings", "design development"
- "Sheet index" [T4] aliases "drawing index", "index of drawings", "sheet list"
- "Legend" [T4] aliases "symbols and abbreviations", "legend sheet", "abbreviations"
- "Riser diagram" [T4] aliases "riser", "plumbing riser diagram"
- "One-line diagram" [T4] aliases "single line diagram", "one line"
- "P&ID" [T4] aliases "piping and instrumentation diagram"
- "Signal plan" [T4] aliases "traffic signal plan"
- "Auxiliary view" [T4]
- "Half section" [T4]
- "Summary of quantities" [T4] aliases "quantity sheets", "quantity summary", "estimate of quantities", "tabulation of quantities"
- "General plan and elevation" [T4] aliases "GP&E", "bridge general plan", "general plan"
- "Bar bending schedule" [T4] aliases "BBS", "bar list", "rebar schedule", "bending schedule"
- "Revolved section" [T5]
- "Removed section" [T5]
- "Broken-out section" [T5] aliases "breakout section", "partial section"

Aliases added to existing answers (5):
- "Framing plan" + alias "beam layout", "framing layout"
- "Utility plan" + alias "water plan", "sanitary sewer plan", "sewer plan", "water and sewer plan"
- "MEP drawings" + alias "mechanical", "electrical", "plumbing", "mechanical plan", "electrical plan", "plumbing plan"
- "Drainage plan" + alias "storm sewer plan"
- "Striping plan" + alias "signing plan"

## cm-green-building-rating-system

Justification: further rating systems and certifications (regional and international systems, product and infrastructure programs).

Answers added (26) - format: name [tier] aliases - note:
- "FSC certification" [T3] aliases "FSC", "Forest Stewardship Council", "FSC certified wood"
- "ILFI Zero Energy" [T4] aliases "zero energy certification", "zero energy"
- "IgCC" [T4] aliases "International Green Construction Code"
- "CALGreen" [T4] aliases "California Green Building Standards Code", "Title 24 Part 11"
- "DOE Zero Energy Ready Home" [T4] aliases "zero energy ready", "ZERH", "zero energy ready home"
- "Home Energy Score" [T4]
- "WaterSense" [T4] aliases "EPA WaterSense"
- "Cradle to Cradle" [T4] aliases "C2C", "Cradle to Cradle Certified"
- "Health Product Declaration" [T4] aliases "HPD"
- "One Click LCA" [T4]
- "Athena Impact Estimator" [T4] aliases "Athena"
- "GHG Protocol" [T4] aliases "greenhouse gas protocol"
- "EnergyPlus" [T4]
- "ASHRAE 189.1" [T5] aliases "189.1", "Standard 189.1"
- "Zero Carbon Certification" [T5] aliases "zero carbon", "ILFI Zero Carbon"
- "GreenLITES" [T5]
- "BEAM Plus" [T5]
- "Earth Advantage" [T5]
- "Built Green" [T5]
- "GreenPoint Rated" [T5]
- "Indoor airPLUS" [T5]
- "Declare label" [T5] aliases "Declare"
- "RESET" [T5] aliases "RESET Air"
- "Tally" [T5] aliases "Tally LCA"
- "EnerPHit" [T5]
- "eQUEST" [T5]

Aliases added to existing answers (5):
- "LEED" + alias "USGBC", "LEED ND", "LEED for Neighborhood Development"
- "Living Building Challenge" + alias "Living Future", "Petal certification"
- "Green Globes" + alias "Green Building Initiative", "GBI"
- "National Green Building Standard" + alias "NAHB Green"
- "TRUE zero waste" + alias "TRUE", "TRUE zero waste certification"

## cm-project-party-role

Justification: missing project roles and parties. Alias "county" removed for the sweep.

Answers added (55) - format: name [tier] aliases - note:
- "Engineer" [T0] aliases "consulting engineer"
- "Laborer" [T0] aliases "labourer", "construction worker", "worker"
- "Structural engineer" [T1] aliases "SE", "structural engineer of record"
- "Civil engineer" [T1] aliases "civil engineer of record"
- "Design professional" [T1] aliases "designer", "design team", "designer of record", "A/E", "architect-engineer"
- "Craft worker" [T1] aliases "craftsman", "tradesman", "tradesperson", "craft", "trades", "tradespeople"
- "Carpenter" [T1]
- "Electrician" [T1]
- "Plumber" [T1]
- "Ironworker" [T1]
- "Equipment operator" [T1] aliases "operator", "operating engineer", "heavy equipment operator"
- "MEP engineer" [T2] aliases "mechanical engineer", "electrical engineer", "plumbing engineer", "MEP"
- "Consultant" [T2] aliases "design consultant", "subconsultant"
- "Assistant project manager" [T2] aliases "APM"
- "Crane operator" [T2]
- "Pipefitter" [T2]
- "Journeyman" [T2] aliases "journeyworker"
- "Apprentice" [T2]
- "Flagger" [T2] aliases "flagman", "flag person"
- "Public" [T2] aliases "general public", "community", "neighbors", "residents"
- "Stakeholders" [T2]
- "State DOT" [T2] aliases "DOT", "department of transportation", "highway agency"
- "Traffic engineer" [T3]
- "Cost engineer" [T3] aliases "cost manager"
- "Quantity surveyor" [T3] aliases "QS"
- "Landscape architect" [T3]
- "Interior designer" [T3]
- "Owner's engineer" [T3]
- "Environmental consultant" [T3]
- "Project executive" [T3] aliases "PX", "project director"
- "Project coordinator" [T3]
- "Accountant" [T3] aliases "project accountant"
- "General foreman" [T3]
- "Union" [T3] aliases "labor union", "trade union", "union hall"
- "Rigger" [T3]
- "Signal person" [T3] aliases "signalman", "signaler"
- "Spotter" [T3]
- "Competent person" [T3]
- "Security guard" [T3] aliases "security", "site security"
- "Fire marshal" [T3] aliases "fire department", "fire inspector", "fire official"
- "Regulatory agency" [T3] aliases "regulator"
- "OSHA" [T3] aliases "OSHA inspector", "OSHA compliance officer", "CSHO"
- "Attorney" [T3] aliases "lawyer", "counsel", "construction attorney"
- "Insurance broker" [T3] aliases "broker"
- "Tenant" [T3] aliases "occupant"
- "End user" [T3] aliases "user"
- "Facility manager" [T3]
- "Qualified person" [T4]
- "Document controller" [T4] aliases "document control"
- "Mediator" [T4]
- "Arbitrator" [T4]
- "Dispute review board" [T4] aliases "DRB", "dispute board"
- "Bond producer" [T4] aliases "surety agent", "bonding agent"
- "Property manager" [T4]
- "Peer reviewer" [T4] aliases "peer review engineer"

Aliases added to existing answers (4):
- "Project engineer" + alias "PE"
- "Foreman" + alias "crew leader", "crew lead", "lead man"
- "Authority having jurisdiction" + alias "municipality", "city", "permitting agency"
- "Special inspector" + alias "third party inspector", "deputy inspector"

## cm-takeoff-unit-measure

Justification: takeoff units and abbreviations. Alias "labor day" removed (sweep).

Answers added (15) - format: name [tier] aliases - note:
- "Day" [T2] aliases "working day", "workday", "calendar day"
- "Month" [T2] aliases "mo"
- "Week" [T3] aliases "wk"
- "Worker-day" [T3] aliases "man-day"
- "Crew hour" [T3]
- "Piece" [T3] aliases "pc", "pcs"
- "Load" [T3] aliases "truckload"
- "Sheet" [T3]
- "Set" [T4]
- "Pair" [T4] aliases "pr"
- "Lot" [T4]
- "Kilogram" [T4] aliases "kg"
- "Liter" [T4] aliases "litre"
- "Hectare" [T4] aliases "ha"
- "Kilometer" [T4] aliases "km", "kilometre"

Aliases added to existing answers (7):
- "Cubic yard" + alias "yards"
- "Linear foot" + alias "foot", "feet", "ft"
- "Ton" + alias "TN"
- "Labor hour" + alias "hour", "hr"
- "Square" + alias "SQ"
- "Thousand board feet" + alias "MBM"
- "Meter" + alias "LM"

## cm-claim-delay-dispute-resolution

Justification: claim, delay and dispute-resolution terms. Note: eth-dispute-resolution shares 13 names with this prompt (13/27 = 48% of the smaller prompt), close to the 50% limit.

Answers added (32) - format: name [tier] aliases - note:
- "Delay claim" [T1] aliases "delay"
- "Breach of contract" [T1] aliases "breach", "breach of contract claim"
- "Time extension" [T1] aliases "extension of time", "EOT", "time extension request"
- "Changes claim" [T2] aliases "change order claim", "extra work claim", "scope change", "scope change claim"
- "Owner-caused delay" [T2] aliases "owner delay"
- "Weather delay" [T2] aliases "adverse weather", "weather"
- "Force majeure" [T2] aliases "force majeure delay", "act of God"
- "Payment claim" [T2] aliases "nonpayment", "nonpayment claim", "payment dispute"
- "Payment bond claim" [T2] aliases "bond claim", "surety claim"
- "Liquidated damages" [T2] aliases "LDs", "LD", "LD assessment"
- "Unabsorbed home office overhead" [T3] aliases "home office overhead", "unabsorbed overhead", "HOOH"
- "Disruption claim" [T3] aliases "disruption"
- "Defective specifications" [T3] aliases "defective design", "design error", "defective plans"
- "Forensic schedule analysis" [T3] aliases "delay analysis", "schedule analysis", "FSA", "forensic delay analysis"
- "Termination for default" [T3] aliases "default termination", "termination for cause"
- "Termination for convenience" [T3] aliases "T for C", "T4C"
- "Wrongful termination" [T3] aliases "wrongful termination claim", "improper termination"
- "Escalation claim" [T3] aliases "escalation", "price escalation claim"
- "Step negotiation" [T3] aliases "stepped negotiation", "executive negotiation"
- "Adjudication" [T3] aliases "statutory adjudication", "construction adjudication"
- "Cumulative impact" [T4] aliases "cumulative impact claim", "ripple effect"
- "Trade stacking" [T4] aliases "stacking of trades"
- "Overtime inefficiency" [T4] aliases "overtime", "fatigue", "overtime fatigue"
- "Owner interference" [T4] aliases "interference", "duty to cooperate", "breach of duty to cooperate"
- "Retrospective analysis" [T4] aliases "retrospective", "hindsight analysis"
- "Prospective analysis" [T4] aliases "prospective"
- "Miller Act claim" [T4] aliases "Miller Act"
- "Little Miller Act claim" [T4] aliases "Little Miller Act"
- "Conciliation" [T4]
- "Facilitation" [T4] aliases "facilitated negotiation"
- "Superior knowledge" [T5] aliases "superior knowledge doctrine"
- "Stop notice" [T5] aliases "stop payment notice"

Aliases added to existing answers (6):
- "Litigation" + alias "trial", "jury trial", "bench trial"
- "Arbitration" + alias "AAA", "American Arbitration Association", "JAMS", "binding arbitration"
- "Negotiation" + alias "settlement"
- "Nonexcusable delay" + alias "contractor-caused delay", "contractor delay"
- "Dispute review board" + alias "DRAB"
- "Windows analysis" + alias "contemporaneous period analysis", "time-slice analysis", "time slice", "half-step analysis"

## cm-lean-construction-term

Justification: lean construction terms (TPS/Lean vocabulary, LPS metrics, 5S parts, waste types).

Answers added (37) - format: name [tier] aliases - note:
- "Pull" [T1] aliases "pull system", "pull production"
- "Flow" [T1] aliases "continuous flow", "work flow"
- "Value" [T1] aliases "customer value"
- "Value-added work" [T1] aliases "value added", "VA", "value-adding"
- "Non-value-added work" [T2] aliases "non-value added", "NVA", "non-value adding"
- "Standard work" [T2] aliases "standardized work"
- "Visual management" [T2] aliases "visual workplace", "visual controls", "visual board"
- "Prefabrication" [T2] aliases "prefab", "offsite construction", "modular construction", "modular"
- "Cycle time" [T2]
- "Root cause analysis" [T2] aliases "RCA", "root cause"
- "Daily huddle" [T2] aliases "huddle", "daily standup", "stand-up", "foreman huddle"
- "Collaborative planning" [T2] aliases "collaborative scheduling"
- "Push system" [T3] aliases "push"
- "One-piece flow" [T3] aliases "single piece flow", "small batches", "batch size reduction"
- "Work in progress" [T3] aliases "WIP"
- "Lead time" [T3]
- "Throughput" [T3]
- "Bottleneck" [T3]
- "Theory of constraints" [T3] aliases "TOC"
- "Fishbone diagram" [T3] aliases "fishbone", "Ishikawa", "Ishikawa diagram", "cause and effect diagram"
- "Pareto chart" [T3] aliases "Pareto", "Pareto analysis"
- "Respect for people" [T3]
- "Six Sigma" [T3] aliases "Lean Six Sigma"
- "Master schedule" [T3] aliases "milestone schedule", "milestone planning"
- "Production control" [T3] aliases "production planning", "production planning and control"
- "Supply chain management" [T3] aliases "supply chain", "lean supply chain"
- "Trade partner" [T3]
- "Reliable promise" [T3] aliases "promise", "promising", "commitment", "team commitment", "reliable promising"
- "DMAIC" [T4]
- "Jidoka" [T4] aliases "autonomation"
- "Location-based management" [T4] aliases "LBMS", "location-based scheduling"
- "Work structuring" [T4]
- "Last responsible moment" [T4] aliases "LRM"
- "Internal customer" [T4] aliases "customer", "next customer"
- "Hoshin kanri" [T5] aliases "policy deployment"
- "SMED" [T5] aliases "single minute exchange of dies", "quick changeover"
- "Total productive maintenance" [T5] aliases "TPM"

## cm-bim-term-tool

Justification: BIM terms, ISO 19650 information requirements, file formats and software. Alias "AIR" removed from Asset information requirements (collision). 6D/7D BIM carry the note "Meaning varies by source".

Answers added (46) - format: name [tier] aliases - note:
- "Design model" [T2] aliases "design intent model"
- "Discipline model" [T2] aliases "structural model", "architectural model", "MEP model", "discipline-specific model"
- "Revit family" [T2] aliases "family"
- "Clash report" [T2] aliases "clash detection report"
- "BIM manager" [T2]
- "BIM coordinator" [T2]
- "Visualization" [T2] aliases "rendering", "walkthrough", "fly-through"
- "6D BIM" [T3] aliases "6D" — Meaning varies by source: often sustainability/energy, sometimes facility management.
- "Virtual reality" [T3] aliases "VR"
- "MicroStation" [T3] aliases "Bentley MicroStation", "Bentley"
- "BIM object" [T3] aliases "object", "BIM content"
- "Construction model" [T3]
- "Fabrication model" [T3] aliases "shop model", "fabrication-level model"
- "Central model" [T3] aliases "central file"
- "Worksharing" [T3] aliases "worksets"
- "Linked model" [T3] aliases "linked file", "model linking"
- "Energy model" [T3] aliases "energy analysis", "energy modeling", "building energy model", "BEM"
- "Uniformat" [T3] aliases "UniFormat II"
- "MasterFormat" [T3]
- "GIS" [T3] aliases "GIS integration", "GeoBIM"
- "Reality capture" [T3] aliases "photogrammetry", "drone scanning", "drone survey"
- "7D BIM" [T4] aliases "7D" — Meaning varies by source: often facility management, sometimes sustainability.
- "Grasshopper" [T4]
- "Trimble Connect" [T4]
- "Revizto" [T4]
- "OmniClass" [T4]
- "National BIM Standard" [T4] aliases "NBIMS", "NBIMS-US"
- "BIM Level 2" [T4] aliases "BIM maturity levels", "BIM maturity", "BIM level 1", "BIM level 3"
- "Virtual mockup" [T4] aliases "VR mockup"
- "Model checking" [T4] aliases "code checking", "rule-based checking", "model validation"
- "Robotic total station" [T4] aliases "RTS", "BIM layout", "field layout"
- "Field BIM" [T4] aliases "BIM 360 Field", "mobile BIM"
- "Model element author" [T5] aliases "MEA"
- "Model progression specification" [T5] aliases "MPS"
- "Project information model" [T5] aliases "PIM"
- "Information delivery plan" [T5] aliases "MIDP", "TIDP", "master information delivery plan", "task information delivery plan"
- "Organizational information requirements" [T5] aliases "OIR"
- "Asset information requirements" [T5]
- "Uniclass" [T5]
- "UK BIM Framework" [T5]
- "Speckle" [T5]
- "Autodesk Platform Services" [T5] aliases "APS", "Forge", "Autodesk Forge"
- "BIMcollab" [T5]
- "iConstruct" [T5]
- "Fuzor" [T5]
- "Assemble" [T5] aliases "Autodesk Assemble"

Aliases added to existing answers (3):
- "4D" + alias "4D simulation", "construction simulation"
- "Navisworks" + alias "Navis"
- "IFC" + alias "IFC4", "IFC2x3"

## cm-masterformat-division

Justification: numeric aliases "0"-"9" etc. and trade-word aliases (steel, carpentry, roofing, paving). "Sitework" and "Mechanical" were added with notes that they are the pre-2004 16-division names.

Answers added (2) - format: name [tier] aliases - note:
- "Sitework" [T3] aliases "site construction" — Division 2 in the pre-2004 16-division MasterFormat.
- "Mechanical" [T3] aliases "division 15" — Division 15 in the pre-2004 16-division MasterFormat; now Divisions 21-23.

Aliases added to existing answers (14):
- "Concrete" + alias "3"
- "Metals" + alias "5", "steel", "structural steel"
- "Masonry" + alias "4"
- "General Requirements" + alias "1", "division one"
- "Electrical" + alias "division 16"
- "Wood, Plastics, and Composites" + alias "6", "carpentry", "wood and plastics"
- "Thermal and Moisture Protection" + alias "7", "roofing"
- "Openings" + alias "8", "doors", "windows"
- "Finishes" + alias "9"
- "Existing Conditions" + alias "2"
- "Conveying Equipment" + alias "conveying systems"
- "Fire Suppression" + alias "fire protection"
- "Exterior Improvements" + alias "paving", "landscaping"
- "Procurement and Contracting Requirements" + alias "0"

## Existing answers believed wrong or mis-tiered

- cm-construction-admin-document: none found to be wrong; some bare aliases are vague (for example "change") and may be worth reviewing.
- No other existing answer was judged wrong. (The task did not allow retiering, so nothing was retiered.)

## Unresolved sweep hits

None. All sweep hits caused by my additions were fixed by removing the alias or answer named above.

## Facts verified online

No CM fact in this topic needed a code or edition check. Additions are standard industry terms, and where usage varies (6D/7D BIM, the pre-2004 MasterFormat names) a note says so.

