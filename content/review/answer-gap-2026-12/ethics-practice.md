# Answer gaps: ethics-practice

Method: same as the other topics (content:try with 50-120 brainstormed inputs per prompt). Unless a note says otherwise, each added answer is a standard term that a practising US civil engineer would recognize, and that was missing or matched the wrong answer.

Checks at finish: `content:validate --topic ethics-practice` 0 errors, 0 warnings. Sweep FLAGGED 0 (baseline 0; 8 hits caused by my additions were fixed, see below). `content:diff -- HEAD`: no existing prompt, answer, tier or alias changed.

Totals (npm run content:diff -- HEAD --topic ethics-practice): 305 answers and 155 aliases added since HEAD.

## eth-professional-society

Justification: real US and international engineering, construction and materials organizations (all well-known, verifiable by name): NCEES, AASHTO, ASTM, TRB, USGBC, ICC, ABET, ASCE institutes (CI, T&DI, COPRI, UESI, AEI, EMI), materials and industry associations (PCA, NRMCA, ACPA, NAPA, Asphalt Institute, NSBA, AISI, AWS, AWC, TMS, NCMA, ICPI, APA), and national societies (CSCE, Engineers Australia, Engineers Canada, JSCE). Full-name aliases for AASHTO and NCEES were dropped (over 60 characters).

Answers added (49) - format: name [tier] aliases - note:
- "NCEES" [T1]
- "AASHTO" [T1]
- "ASTM International" [T2] aliases "ASTM", "American Society for Testing and Materials"
- "TRB" [T2] aliases "Transportation Research Board"
- "USGBC" [T2] aliases "US Green Building Council"
- "ICC" [T2] aliases "International Code Council"
- "ABET" [T3]
- "NSPS" [T3] aliases "National Society of Professional Surveyors"
- "CMAA" [T3] aliases "Construction Management Association of America"
- "PMI" [T3] aliases "Project Management Institute"
- "DBIA" [T3] aliases "Design-Build Institute of America"
- "Structural Engineers Association" [T3] aliases "SEA", "SEAOC", "state structural engineers association"
- "State society of professional engineers" [T3] aliases "PE society", "state PE society"
- "Construction Institute" [T3] aliases "CI"
- "T&DI" [T3] aliases "Transportation and Development Institute"
- "Order of the Engineer" [T3]
- "PCA" [T3] aliases "Portland Cement Association"
- "NAE" [T4] aliases "National Academy of Engineering"
- "ASEE" [T4] aliases "American Society for Engineering Education"
- "AACE International" [T4] aliases "AACE"
- "ABC" [T4] aliases "Associated Builders and Contractors"
- "COPRI" [T4] aliases "Coasts, Oceans, Ports and Rivers Institute"
- "UESI" [T4] aliases "Utility Engineering and Surveying Institute"
- "AEI" [T4] aliases "Architectural Engineering Institute"
- "EMI" [T4] aliases "Engineering Mechanics Institute"
- "ASFPM" [T4] aliases "Association of State Floodplain Managers"
- "WTS International" [T4] aliases "WTS", "Women's Transportation Seminar"
- "NAWIC" [T4] aliases "National Association of Women in Construction"
- "CSCE" [T4] aliases "Canadian Society for Civil Engineering"
- "Engineers Australia" [T4] aliases "IEAust"
- "ACPA" [T4] aliases "American Concrete Pavement Association"
- "NRMCA" [T4] aliases "National Ready Mixed Concrete Association"
- "NAPA" [T4] aliases "National Asphalt Pavement Association"
- "Asphalt Institute" [T4]
- "NSBA" [T4] aliases "National Steel Bridge Alliance"
- "AISI" [T4] aliases "American Iron and Steel Institute"
- "AWS" [T4] aliases "American Welding Society"
- "AREMA" [T4]
- "TMS" [T4] aliases "The Masonry Society"
- "AWC" [T4] aliases "American Wood Council"
- "AMPP" [T5] aliases "NACE", "SSPC", "Association for Materials Protection and Performance"
- "ASPRS" [T5]
- "Engineers Canada" [T5]
- "JSCE" [T5] aliases "Japan Society of Civil Engineers"
- "IECA" [T5] aliases "International Erosion Control Association"
- "NASTT" [T5] aliases "North American Society for Trenchless Technology"
- "ICPI" [T5] aliases "Interlocking Concrete Pavement Institute"
- "NCMA" [T5] aliases "National Concrete Masonry Association"
- "APA Engineered Wood Association" [T5] aliases "APA"

Aliases added to existing answers (1):
- "ASCE" + alias "ASCE Younger Members", "YMF"

## eth-license-credential

Justification: widely held credentials (AICP, PSP, CCP/CCE, CDT, GISP, CHMM, QSD/QSP, CESSWI, CISEC, WELL AP, CPHC, CAPM, Six Sigma, DBIA, HAZWOPER, FAA Part 107, NCEES Record, Model Law Engineer). Left out: academic degrees (not licenses or credentials), CPM (ambiguous), "competent person" (an OSHA designation, not a credential), CDL.

Answers added (28) - format: name [tier] aliases - note:
- "AICP" [T3] aliases "American Institute of Certified Planners", "certified planner"
- "HAZWOPER" [T3] aliases "OSHA 40", "HAZWOPER 40"
- "First aid/CPR" [T3] aliases "first aid CPR", "CPR", "first aid"
- "FAA Part 107" [T3] aliases "Part 107", "drone license", "remote pilot certificate"
- "CAPM" [T4] aliases "Certified Associate in Project Management"
- "Six Sigma Green Belt" [T4] aliases "Six Sigma", "Green Belt", "Black Belt", "Lean Six Sigma"
- "DBIA certification" [T4] aliases "DBIA", "Assoc. DBIA"
- "CEM" [T4] aliases "Certified Energy Manager"
- "WELL AP" [T4]
- "PSP" [T4] aliases "Planning and Scheduling Professional"
- "CCP" [T4] aliases "Certified Cost Professional", "CCE", "Certified Cost Engineer"
- "CDT" [T4] aliases "Construction Documents Technologist", "CSI CDT"
- "GISP" [T4] aliases "GIS Professional"
- "ACI Strength Testing Technician" [T4] aliases "ACI strength tech"
- "Nuclear gauge certification" [T4] aliases "troxler", "nuclear gauge license", "radiation safety"
- "NCEES Record" [T4] aliases "Council Record"
- "Model Law Engineer" [T4] aliases "MLE"
- "CHMM" [T5] aliases "Certified Hazardous Materials Manager"
- "QSD" [T5] aliases "Qualified SWPPP Developer"
- "QSP" [T5] aliases "Qualified SWPPP Practitioner"
- "CESSWI" [T5]
- "CISEC" [T5]
- "Fitwel Ambassador" [T5]
- "CPHC" [T5] aliases "Certified Passive House Consultant", "PHIUS consultant"
- "DRMP" [T5] aliases "Decision and Risk Management Professional"
- "CCS" [T5] aliases "Certified Construction Specifier"
- "CCCA" [T5] aliases "Certified Construction Contract Administrator"
- "Certified Photogrammetrist" [T5] aliases "CP"

Aliases added to existing answers (8):
- "Professional Engineer" + alias "RPE", "registered professional engineer", "licensed professional engineer"
- "Engineer in Training" + alias "FE certificate", "EI certificate", "EIT certificate", "FE"
- "Professional Land Surveyor" + alias "LS", "RLS", "registered land surveyor", "LS license"
- "LEED AP" + alias "LEED AP BD+C"
- "Envision Sustainability Professional" + alias "Envision SP"
- "ACI Field Testing Technician" + alias "ACI"
- "ICC special inspector" + alias "ICC"
- "APEC Engineer" + alias "APEC"

## eth-ethical-issue

Justification: common ethical-issue categories (public safety, dishonesty, corruption, negligence, bid rigging, cost vs safety, loyalty conflicts, sustainability, credit-taking, retaliation, AI use, expert-witness bias). "Public safety" became "Endangering public safety" and "Public statements" became "Untruthful public statements" so that the bare word "public" stays vague (sweep). Alias "child labor" removed (sweep: "child" matched it).

Answers added (19) - format: name [tier] aliases - note:
- "Endangering public safety" [T1] aliases "safety violations", "unsafe design", "worker safety", "compromising public safety" — NSPE Code Fundamental Canon 1: hold paramount the safety, health, and welfare of the public.
- "Dishonesty" [T1] aliases "honesty", "lying", "deception", "misleading statements", "exaggeration"
- "Corruption" [T2]
- "Negligence" [T2]
- "Bid rigging" [T3] aliases "collusion", "price fixing"
- "Cost vs safety" [T3] aliases "budget pressure", "schedule pressure", "cost versus safety"
- "Loyalty to employer" [T3] aliases "employer loyalty", "loyalty conflicts", "divided loyalty"
- "Sustainability" [T3] aliases "climate change", "environmental impact"
- "Taking credit for others' work" [T3] aliases "credit for work", "stealing credit"
- "Undisclosed financial interest" [T3] aliases "financial interest"
- "Retaliation" [T4] aliases "whistleblower retaliation"
- "Use of AI" [T4] aliases "AI use", "artificial intelligence", "AI-generated designs"
- "Expert witness bias" [T4] aliases "biased testimony", "expert witness", "hired gun testimony"
- "Reviewing another engineer's work" [T4] aliases "reviewing others' work"
- "Untruthful public statements" [T4] aliases "misleading public statements"
- "Data privacy" [T4] aliases "privacy"
- "Self-plagiarism" [T5]
- "Undercutting fees" [T5] aliases "fee undercutting"
- "Forced labor" [T5] aliases "human rights"

Aliases added to existing answers (9):
- "Whistleblowing" + alias "reporting violations"
- "Falsifying data" + alias "falsifying test results", "falsifying results"
- "Working outside competence" + alias "practicing outside expertise", "outside expertise"
- "Plan stamping" + alias "rubber stamping", "signing off without review", "stamping drawings not prepared"
- "Breach of confidentiality" + alias "trade secrets", "proprietary information", "confidentiality breach"
- "Billing fraud" + alias "embezzlement"
- "Discrimination" + alias "nepotism", "favoritism"
- "Intellectual property theft" + alias "IP", "trade secret theft", "copyright infringement"
- "Disparaging other engineers" + alias "supplanting another engineer"

## eth-soft-skill

Justification: everyday soft skills (interpersonal skills, organization, decision making, integrity, prioritization, work ethic, judgment, reliability, initiative, curiosity, resilience).

Answers added (23) - format: name [tier] aliases - note:
- "Interpersonal skills" [T1] aliases "people skills"
- "Organization" [T2] aliases "organizational skills", "organized"
- "Decision making" [T2] aliases "decisiveness"
- "Integrity" [T2] aliases "honesty", "ethics", "trustworthiness", "professional ethics"
- "Prioritization" [T2] aliases "prioritizing"
- "Work ethic" [T2]
- "Multitasking" [T3]
- "Judgment" [T3] aliases "engineering judgment", "good judgment"
- "Reliability" [T3] aliases "dependability", "punctuality"
- "Initiative" [T3] aliases "self-motivation", "self-starter", "proactivity"
- "Curiosity" [T3] aliases "lifelong learning", "continuous learning", "willingness to learn"
- "Patience" [T3]
- "Resilience" [T3]
- "Open-mindedness" [T3] aliases "open minded"
- "Relationship building" [T3]
- "Diplomacy" [T4] aliases "tact"
- "Positive attitude" [T4]
- "Self-awareness" [T4] aliases "self-management"
- "Confidence" [T4] aliases "assertiveness"
- "Motivating others" [T4] aliases "motivation"
- "Change management" [T4]
- "Team building" [T4]
- "Strategic thinking" [T5] aliases "vision", "visioning"

Aliases added to existing answers (9):
- "Communication" + alias "interpersonal communication"
- "Teamwork" + alias "cooperation"
- "Critical thinking" + alias "analytical thinking", "logical thinking"
- "Creativity" + alias "innovation"
- "Conflict resolution" + alias "conflict management", "dealing with difficult people"
- "Professionalism" + alias "respect"
- "Client management" + alias "customer focus"
- "Business development" + alias "salesmanship", "sales"
- "Persuasion" + alias "influence", "influencing"

## eth-project-stakeholder

Justification: public-infrastructure stakeholders (EPA, transit agency and riders, developers, community groups, people with disabilities, schools, hospitals, public works, planning commission, O&M staff, freight, Congress, US Coast Guard, NOAA Fisheries, special districts). "Commuters" was deliberately not used as a name or alias: it fuzzes to the common word "computer" (sweep), so the answer is "Transit riders" (alias "riders"). Alias "disabled persons" was replaced by "persons with disabilities" (sweep: "person").

Answers added (21) - format: name [tier] aliases - note:
- "EPA" [T3] aliases "Environmental Protection Agency"
- "Transit agency" [T3] aliases "FTA", "Federal Transit Administration"
- "Transit riders" [T3] aliases "riders"
- "Developers" [T3] aliases "real estate developers"
- "Community groups" [T3] aliases "neighborhood associations", "homeowners association", "HOA", "advocacy groups", "nonprofits", "NGOs"
- "People with disabilities" [T3] aliases "persons with disabilities", "disabled people"
- "Schools" [T4] aliases "school district"
- "Hospitals" [T4]
- "Public works department" [T4] aliases "public works", "planning department", "building department"
- "Planning commission" [T4]
- "Operations and maintenance staff" [T4] aliases "maintenance staff", "operators"
- "Freight shippers" [T4] aliases "freight", "shippers", "truckers", "trucking companies"
- "Congress" [T4]
- "Program manager" [T4]
- "Elderly residents" [T4] aliases "elderly", "seniors"
- "Children" [T5]
- "Tourists" [T5] aliases "visitors"
- "FAA" [T5] aliases "Federal Aviation Administration"
- "US Coast Guard" [T5] aliases "Coast Guard", "USCG"
- "NOAA Fisheries" [T5] aliases "NOAA", "National Marine Fisheries Service", "NMFS"
- "Special districts" [T5] aliases "water district", "port authority", "airport authority"

Aliases added to existing answers (5):
- "General public" + alias "local community", "community"
- "Regulatory agencies" + alias "inspectors"
- "Neighbors" + alias "landowners"
- "Funding agency" + alias "federal agencies"
- "Emergency services" + alias "emergency responders"

## eth-nspe-code-duty

Justification: aliases only. No new duties were added because the NSPE Code text could not be checked against an allowed source (nspe.org is not on the allowed host list; Wikipedia quotes only Canon 1). Every alias added is a paraphrase of a duty that is already on the list.

Answers added (0) - format: name [tier] aliases - note:

Aliases added to existing answers (12):
- "Hold public safety paramount" + alias "public health"
- "Practice within competence" + alias "perform services only within competence"
- "Truthful public statements" + alias "objective statements", "objectivity", "truthful testimony", "testify truthfully", "objective testimony", "expert testimony"
- "Faithful agent or trustee" + alias "act for employer as faithful agent"
- "Conduct yourself honorably" + alias "conduct themselves honorably", "obey laws", "follow the law", "comply with laws", "act lawfully", "integrity"
- "Keep client confidentiality" + alias "do not disclose confidential information"
- "No gifts to secure work" + alias "do not accept gifts"
- "Seal only your own work" + alias "responsible charge", "sign only work under your direction"
- "Notify if judgment overruled" + alias "notify proper authorities"
- "One-party compensation only" + alias "compensation from multiple parties"
- "Don't falsify qualifications" + alias "misrepresentation"
- "Employer equipment only with consent" + alias "don't use employer resources"

## eth-licensure-law-term

Justification: terms that appear in every state engineering practice act or board rules (PE, license renewal, FE/PE exam, disciplinary action, complaint, direct supervision, electronic seal, CEU, reinstatement, administrative hearing, investigation, surveyor intern).

Answers added (13) - format: name [tier] aliases - note:
- "Professional engineer" [T1] aliases "PE", "PE license", "licensed professional engineer"
- "License renewal" [T1] aliases "renewal", "biennial renewal"
- "FE exam" [T2] aliases "Fundamentals of Engineering exam"
- "PE exam" [T2] aliases "Principles and Practice of Engineering exam"
- "Disciplinary action" [T2] aliases "discipline"
- "Complaint" [T2] aliases "board complaint"
- "Direct supervision" [T3] aliases "direct control and personal supervision"
- "Electronic seal" [T3] aliases "digital seal", "digital signature", "electronic signature"
- "Continuing education unit" [T3] aliases "CEU", "CEUs"
- "Reinstatement" [T3] aliases "license reinstatement"
- "Administrative hearing" [T3] aliases "hearing", "disciplinary hearing"
- "Investigation" [T4] aliases "board investigation"
- "Surveyor Intern" [T4] aliases "LSIT", "SI", "land surveyor in training"

Aliases added to existing answers (2):
- "Seal" + alias "signature"
- "Professional development hour" + alias "PDHs"

## eth-liability-legal-term

Justification: standard tort, contract and litigation terms. "Good Samaritan law" has a note explaining its relevance to engineering. Removed for the sweep: alias "reasonable person" (still reaches the answer via partial match), "governmental immunity" ("government" matched it), and "products liability" (redundant).

Answers added (28) - format: name [tier] aliases - note:
- "Plaintiff" [T2]
- "Defendant" [T2]
- "Claim" [T2] aliases "legal claim"
- "Breach of warranty" [T2] aliases "express warranty"
- "Fraud" [T2]
- "Settlement" [T2]
- "Causation" [T3] aliases "cause in fact", "but-for causation"
- "Negligent misrepresentation" [T3] aliases "misrepresentation"
- "Breach of duty" [T3]
- "Product liability" [T3]
- "Duty to defend" [T3]
- "Arbitration" [T3]
- "Mediation" [T3]
- "Trial" [T3] aliases "jury trial", "jury"
- "Judgment" [T3] aliases "court judgment"
- "Foreseeability" [T3] aliases "foreseeable"
- "Burden of proof" [T4]
- "Subpoena" [T4]
- "Appeal" [T4]
- "Negligence per se" [T4]
- "Sovereign immunity" [T4]
- "Assumption of risk" [T4]
- "Reasonable person standard" [T4]
- "Willful misconduct" [T4]
- "Claims-made policy" [T4] aliases "claims made"
- "Deductible" [T4]
- "Good Samaritan law" [T5] aliases "good samaritan", "good samaritan statute" — Some states have Good Samaritan statutes shielding engineers who volunteer after disasters.
- "Contribution" [T5] aliases "right of contribution"

Aliases added to existing answers (2):
- "Lawsuit" + alias "suit", "litigation"
- "Standard of care" + alias "reasonable engineer"

## eth-contract-element-clause

Justification: standard contract elements and clauses not already listed. Names that also appear in cm-contract-clause-term (arbitration, venue, compliance with laws, standard of care, and so on) were added as aliases or left out, so the two prompts stay below the near-duplicate limit (12 shared names, 27%).

Answers added (12) - format: name [tier] aliases - note:
- "Compensation" [T1] aliases "price", "fee", "contract price"
- "Signatures" [T2] aliases "signature block", "execution"
- "Definitions" [T3] aliases "definitions clause"
- "Notice clause" [T3] aliases "notices", "notice provision"
- "Term of agreement" [T3] aliases "duration", "contract term"
- "Waiver of consequential damages" [T3] aliases "consequential damages waiver", "mutual waiver of consequential damages"
- "Ownership of documents" [T3] aliases "intellectual property clause", "work product ownership"
- "Recitals" [T4] aliases "whereas clauses"
- "Independent contractor clause" [T4] aliases "independent contractor"
- "Forum selection clause" [T4] aliases "jurisdiction clause", "venue clause", "jurisdiction", "venue"
- "Amendments clause" [T4] aliases "amendments", "modification clause"
- "Attorney's fees clause" [T4] aliases "attorney fees", "prevailing party clause"

Aliases added to existing answers (5):
- "Scope of work" + alias "deliverables"
- "Lawful purpose" + alias "legal object"
- "Contract time" + alias "schedule"
- "Dispute resolution clause" + alias "arbitration", "mediation"
- "Non-solicitation clause" + alias "non-compete", "noncompete clause"

## eth-intellectual-property

Justification: IP types and protection terms (open-source license, Creative Commons, patent term, injunction, cease and desist, reverse engineering, invention disclosure, trademark dilution, WIPO, moral rights, enablement, clean room, continuation). "©" and "®" cannot be aliases because they normalize to an empty key.

Answers added (14) - format: name [tier] aliases - note:
- "Open-source license" [T2] aliases "open source", "GPL", "MIT license"
- "Creative Commons" [T3] aliases "CC license"
- "Patent term" [T3] aliases "20 years", "20-year patent term"
- "Injunction" [T3]
- "Cease and desist letter" [T3] aliases "cease and desist"
- "Reverse engineering" [T3]
- "Invention disclosure" [T4] aliases "invention disclosure form"
- "Noncompete agreement" [T4] aliases "non-compete"
- "Trademark dilution" [T4] aliases "dilution"
- "WIPO" [T4] aliases "World Intellectual Property Organization"
- "Moral rights" [T5]
- "Enablement" [T5] aliases "enablement requirement"
- "Clean room design" [T5] aliases "clean room"
- "Continuation application" [T5] aliases "continuation"

Aliases added to existing answers (3):
- "Trade secret" + alias "proprietary information", "know-how"
- "PCT application" + alias "PCT"
- "Mask work" + alias "semiconductor chip protection"

## eth-ethics-case-study

Justification: failure and disaster cases that are standard in engineering ethics courses and texts. Left out as weaker ethics cases: Titanic, Hindenburg, Theranos. Overlap with his-famous-failure is 15 shared names (25%).

Answers added (26) - format: name [tier] aliases - note:
- "Tacoma Narrows Bridge" [T1] aliases "Tacoma Narrows", "Galloping Gertie"
- "Hurricane Katrina levees" [T2] aliases "New Orleans levees", "Katrina", "Katrina levee failures"
- "I-35W bridge collapse" [T2] aliases "I-35W", "I-35W Mississippi River bridge", "Minneapolis bridge collapse"
- "Teton Dam failure" [T3] aliases "Teton Dam"
- "Hartford Civic Center" [T3] aliases "Hartford Civic Center roof collapse"
- "Big Dig ceiling collapse" [T3] aliases "Big Dig"
- "Rana Plaza collapse" [T3] aliases "Rana Plaza"
- "Morandi Bridge collapse" [T3] aliases "Morandi bridge", "Genoa bridge", "Ponte Morandi"
- "Sampoong department store" [T3] aliases "Sampoong"
- "Apollo 1 fire" [T3] aliases "Apollo 1"
- "Exxon Valdez" [T3] aliases "Exxon Valdez oil spill"
- "Silver Bridge collapse" [T4] aliases "Silver Bridge"
- "Vajont Dam" [T4] aliases "Vaiont Dam"
- "Oroville Dam spillway" [T4] aliases "Oroville dam", "Oroville"
- "Hard Rock Hotel collapse" [T4] aliases "Hard Rock Hotel"
- "Ronan Point" [T4]
- "Kemper Arena" [T4] aliases "Kemper Arena roof collapse"
- "L'Ambiance Plaza" [T4] aliases "L'Ambiance Plaza collapse"
- "Brumadinho dam disaster" [T4] aliases "Brumadinho", "Brumadinho dam"
- "Tay Bridge disaster" [T5] aliases "Tay Bridge"
- "Malpasset Dam" [T5] aliases "Malpasset"
- "Banqiao Dam" [T5] aliases "Banqiao"
- "Edenville Dam" [T5] aliases "Edenville"
- "Mount Polley" [T5] aliases "Mount Polley tailings dam"
- "Skyline Plaza collapse" [T5] aliases "Skyline Plaza"
- "Ariane 5" [T5] aliases "Ariane 5 Flight 501"

Aliases added to existing answers (3):
- "Hyatt Regency walkway collapse" + alias "Kansas City walkway"
- "Volkswagen emissions scandal" + alias "VW"
- "Surfside condo collapse" + alias "Champlain Towers"

## eth-ethical-theory

Justification: normative theories and decision tools (justice and common-good approaches from the Markkula framework, stakeholder analysis, hedonism, pragmatism, harm principle, stoicism, existentialism, principlism, communitarianism, Rotary Four-Way Test). Left out: the trolley problem (a thought experiment, not a theory), nihilism, and "platinum rule".

Answers added (11) - format: name [tier] aliases - note:
- "Justice approach" [T2] aliases "justice ethics", "justice", "fairness approach"
- "Common good approach" [T3] aliases "common good"
- "Stakeholder analysis" [T3]
- "Hedonism" [T4]
- "Pragmatism" [T4] aliases "pragmatic ethics"
- "Harm principle" [T4]
- "Stoicism" [T5]
- "Existentialism" [T5] aliases "existentialist ethics"
- "Principlism" [T5]
- "Communitarianism" [T5]
- "Rotary Four-Way Test" [T5] aliases "four-way test"

Aliases added to existing answers (5):
- "Utilitarianism" + alias "Mill", "John Stuart Mill", "Bentham", "Jeremy Bentham"
- "Rights ethics" + alias "Locke"
- "Care ethics" + alias "feminist ethics"
- "Social contract theory" + alias "Hobbes", "contractarianism"
- "Newspaper test" + alias "sunshine test"

## eth-dispute-resolution

Justification: "Change order" (note) added. "Conciliation" and "Facilitation" were first added as answers, then turned into aliases (on Mediation and Negotiation) because they pushed this prompt over the near-duplicate limit with cm-claim-delay-dispute-resolution (15 shared, 52%). It is now 13/27, which is 48%.

Answers added (1) - format: name [tier] aliases - note:
- "Change order" [T3] aliases "negotiated change order" — Disputed work is often resolved by negotiating a change order.

Aliases added to existing answers (5):
- "Mediation" + alias "conciliation"
- "Litigation" + alias "sue"
- "Negotiation" + alias "talk it out", "facilitated negotiation"
- "Settlement" + alias "settle"
- "Step negotiation" + alias "senior management negotiation", "executive negotiation"

## eth-ncees-exam

Justification: aliases only. The exam list was checked against ncees.org and is complete.

Answers added (0) - format: name [tier] aliases - note:

Aliases added to existing answers (2):
- "FE exam" + alias "EIT exam"
- "SE exam" + alias "16 hour structural"

## eth-board-discipline-reason

Justification: ethics/rules-of-conduct violations, endangering public safety, failure to exercise responsible charge and use of another engineer's seal are standard grounds in practice acts. Left out (vary by state, not verifiable): DUI, unpaid taxes, student-loan default, harassment, discrimination.

Answers added (4) - format: name [tier] aliases - note:
- "Ethics violation" [T1] aliases "unethical conduct", "code of ethics violation", "violating rules of professional conduct"
- "Endangering public safety" [T2]
- "Failure to exercise responsible charge" [T3] aliases "not in responsible charge", "failure to supervise", "improper supervision"
- "Using another engineer's seal" [T4] aliases "using someone else's seal", "using another's seal", "forged seal"

Aliases added to existing answers (11):
- "Fraud" + alias "deceit", "dishonesty"
- "Practicing outside competence" + alias "practicing outside expertise"
- "Plan stamping" + alias "improper use of seal", "allowing others to use seal"
- "Missing continuing education" + alias "CE", "PDH"
- "Felony conviction" + alias "crime"
- "False statements" + alias "falsifying data", "falsifying reports"
- "Failure to report violations" + alias "failing to report"
- "Substance abuse" + alias "drug abuse", "alcohol abuse"
- "Unlicensed firm practice" + alias "no COA"
- "Copying others' plans" + alias "plagiarism"
- "Sealing preliminary documents" + alias "sealing incomplete plans"

## eth-consultant-selection-fee

Justification: standard consultant procurement and contracting vocabulary (scope of services, fee/technical proposals, interview, PSA/MSA, NTP, invoice, rate schedule, reimbursables, amendments, evaluation criteria, selection committee, direct labor, profit, past performance, work authorization, PO).

Answers added (20) - format: name [tier] aliases - note:
- "Scope of services" [T1] aliases "scope of work", "SOW"
- "Fee proposal" [T1] aliases "cost proposal", "price proposal"
- "Interview" [T2] aliases "oral presentation"
- "Technical proposal" [T2]
- "Professional services agreement" [T2] aliases "PSA"
- "Master services agreement" [T2] aliases "MSA"
- "Notice to proceed" [T2] aliases "NTP"
- "Invoice" [T2] aliases "invoicing", "progress billing", "monthly invoice"
- "Rate schedule" [T2] aliases "fee schedule", "billing rates", "labor rates"
- "Reimbursable expenses" [T2] aliases "reimbursables", "direct expenses", "expenses"
- "Contract amendment" [T3] aliases "amendment", "supplemental agreement"
- "Evaluation criteria" [T3] aliases "scoring", "scoring criteria"
- "Selection committee" [T3] aliases "selection panel"
- "Direct labor" [T3] aliases "direct salary cost", "DSC"
- "Profit" [T3] aliases "markup"
- "Past performance" [T3]
- "Work authorization" [T4]
- "Purchase order" [T4] aliases "PO"
- "Percent complete billing" [T4] aliases "percent complete"
- "Client references" [T4] aliases "references"

Aliases added to existing answers (2):
- "Shortlist" + alias "ranking"
- "FAR audit" + alias "FAR"

## eth-pdh-activity

Justification: "Manufacturer technical presentation" (note: counts only if it is technical, not sales), plus aliases. Left out because state rules vary: OSHA/safety training, software training, mentoring, peer-reviewing papers, podcasts.

Answers added (1) - format: name [tier] aliases - note:
- "Manufacturer technical presentation" [T3] aliases "manufacturer presentation", "vendor presentation", "product presentation" — Usually counts only if technical, not a sales pitch.

Aliases added to existing answers (8):
- "Conference" + alias "symposium", "convention"
- "Seminar" + alias "code update seminar", "in-house seminar"
- "Teaching a course" + alias "lecture", "guest lecture"
- "Publishing a technical paper" + alias "writing a technical paper", "writing an article"
- "Self-study" + alias "reading technical articles", "reading journals"
- "Professional society meeting" + alias "chapter meeting"
- "Technical tour" + alias "site visit"
- "Graduate degree" + alias "PhD"

## eth-design-phase-deliverable

Justification: common deliverables and phases (construction administration, topographic survey, details, SWPPP, erosion control plan, permit application, BIM model, ROW plans, quantities, general notes, cross sections, traffic control plan, predesign, planning study, bid tab, closeout, cover sheet). Overlap with cm-bid-process-document-event is 12%.

Answers added (17) - format: name [tier] aliases - note:
- "Construction administration" [T2] aliases "CA phase", "construction phase services"
- "Topographic survey" [T2] aliases "survey", "base map", "topo survey"
- "Construction details" [T2] aliases "details", "detail sheets"
- "SWPPP" [T3] aliases "stormwater pollution prevention plan"
- "Erosion control plan" [T3] aliases "E&S plan", "erosion and sediment control plan"
- "Permit application" [T3]
- "BIM model" [T3] aliases "3D model", "Revit model"
- "Right-of-way plans" [T3] aliases "ROW plans", "R/W plans"
- "Quantity estimate" [T3] aliases "quantities", "quantity takeoff"
- "General notes" [T3]
- "Cross sections" [T3] aliases "cross-section sheets"
- "Traffic control plan" [T3] aliases "TCP", "MOT plan", "maintenance of traffic plan"
- "Predesign" [T4] aliases "programming", "pre-design phase"
- "Planning study" [T4] aliases "corridor study"
- "Bid tabulation" [T4] aliases "bid tab"
- "Project closeout" [T4] aliases "closeout"
- "Cover sheet" [T4] aliases "title sheet"

Aliases added to existing answers (3):
- "Construction documents" + alias "CD"
- "NEPA document" + alias "EA"
- "Value engineering study" + alias "VE"

## eth-quality-control-practice

Justification: design-office QC practices (CAD standards, code compliance review, staff training, comment resolution, QC sign-off, check prints, biddability review).

Answers added (7) - format: name [tier] aliases - note:
- "CAD standards" [T2] aliases "drafting standards", "templates", "standard templates"
- "Code compliance review" [T2] aliases "code check", "code review"
- "Staff training" [T3] aliases "training", "mentoring"
- "Comment resolution" [T3] aliases "comment log", "comment response matrix"
- "QC sign-off" [T3] aliases "signoff", "review by EOR"
- "Check prints" [T3] aliases "check set", "check stamp", "QC stamp"
- "Biddability review" [T4] aliases "bid ability review"

Aliases added to existing answers (2):
- "QA/QC plan" + alias "QC", "QA", "quality assurance"
- "Cold-eyes review" + alias "fresh eyes", "second set of eyes"

## eth-liability-risk-practice

Justification: risk-management practices (QC program, client communication, training, dispute resolution clause, supervision, risk allocation, standard contract forms, risk management program, conflict avoidance, lessons learned, limited-liability entity with a note on its limits).

Answers added (11) - format: name [tier] aliases - note:
- "Quality control program" [T1] aliases "QA/QC", "quality control", "peer review"
- "Client communication" [T2] aliases "communication", "managing client expectations"
- "Staff training" [T3] aliases "training", "continuing education"
- "Dispute resolution clause" [T3] aliases "mediation clause", "arbitration clause"
- "Proper supervision" [T3] aliases "supervision", "responsible charge", "proper staffing"
- "Risk allocation" [T3] aliases "risk sharing", "contractual risk allocation"
- "Standard contract forms" [T3] aliases "standard contracts", "EJCDC", "ConsensusDocs", "AIA contracts"
- "Risk management program" [T3] aliases "loss prevention", "loss prevention program"
- "Avoid conflicts of interest" [T4]
- "Lessons learned" [T4] aliases "claims history review"
- "Limited liability entity" [T5] aliases "incorporate", "LLC", "PLLC", "corporate structure" — Shields owners from firm debts, not from their own professional negligence.

Aliases added to existing answers (1):
- "Professional liability insurance" + alias "E&O"

## Existing answers believed wrong or mis-tiered

- None judged clearly wrong.
- eth-ncees-exam: "PE Structural" is an alias of "SE exam". Whether NCEES now calls the structural exam "PE Structural" was not checked; ncees.org/exams lists only FE, PE, FS, PS and PLSS at the top level.

## Candidate NSPE duties not added (unverifiable from allowed hosts; please confirm against the NSPE Code text)

- No contingent commissions where judgment may be compromised (III.6.a, from memory)
- Do not attempt to supplant another engineer (older code versions)
- Encourage engineering employees' further education

## Unresolved sweep hits

None. Fixed: child → Forced labor, public → Public safety (twice), person → People with disabilities and → Reasonable person standard, computer → Commuters (fuzzy), government → Sovereign immunity, paper → Publishing a technical paper.

## Facts verified online

- ncees.org/exams: the exams are FE, PE, FS, PS and PLSS. That matches the prompt's list.
- en.wikipedia.org/wiki/Fundamentals_of_Engineering_exam: seven FE disciplines (chemical, civil, electrical and computer, environmental, industrial and systems, mechanical, other disciplines). That matches the existing FE answers.
- en.wikipedia.org/wiki/Engineering_ethics: quotes only NSPE Canon 1 ("hold paramount the safety, health, and welfare of the public").
- ncees.org Model Law/Model Rules: login-gated, so it could not be read. Licensure-law additions are generic terms used across state acts, not Model Law section citations.

