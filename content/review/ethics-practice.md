# Review: ethics-practice

Skeptical-PE review of all 20 prompts: 647 answers before, 652 after (4 cuts, 9 additions, 2 retiers, 10 fixes).
NSPE Code items were checked against NCEES's 2019 handout comparing US engineering codes of ethics, which quotes the NSPE Code, and against secondary copies of the Code. NCEES exams, PDH rules and Model Law designations were checked on ncees.org.

- **RETIER** `eth-professional-society` / "ACI" 2→1: one of the first organizations any civil student names; better known to them than ITE.
- **RETIER** `eth-professional-society` / "ITE" 1→2: known mainly to transportation students and engineers.
- **RETIER** `eth-project-stakeholder` / "US Army Corps of Engineers" 5→3: well known to US civil engineers and often a permitting stakeholder; not a deep cut.
- **FIX** `eth-ethical-issue` / "Overruled engineering judgment": corrected the note to NSPE II.1.a: notify the employer or client and other appropriate authority when life or property is endangered (the old note said only "client or authority" and "life").
- **FIX** `eth-nspe-code-duty` / "Truthful advertising": added a note tying it to II.5.a (brochures and solicitation materials shall not misrepresent pertinent facts).
- **FIX** `eth-nspe-code-duty` / "Treat all with dignity": added (tier 4); NSPE III.1.f, verified in the NCEES code-comparison handout.
- **CUT** `eth-contract-element-clause` / "Parol evidence rule": a rule of evidence for interpreting contracts, neither an element of a valid contract nor a clause.
- **CUT** `eth-contract-element-clause` / "Notice to proceed": a notice issued under the contract, not a contract clause or element.
- **FIX** `eth-contract-element-clause` / "Statute of frauds": the note now frames it as the writing requirement, the sense in which it counts as an element.
- **FIX** `eth-contract-element-clause` / "Confidentiality clause", "Non-solicitation clause", "Right-to-audit clause", "Survival clause", "No-waiver clause", "Counterparts clause": added standard general-contract clauses (tiers 3–5). This also brings the prompt's answer overlap with `cm-contract-clause-term` back under the 50% near-duplicate limit.
- **CUT** `eth-dispute-resolution` / "Ombudsman": an organizational complaint channel, not a recognized way to resolve construction or engineering contract disputes.
- **FIX** `eth-dispute-resolution` / "Engineer's decision": added alias "Engineer's determination"; the note now cites FIDIC only (could not confirm that the current EJCDC C-700 has the Engineer decide claims).
- **FIX** `eth-ncees-exam` / "SE exam": added aliases "PE Structural" and "PE Structural exam" plus a note; NCEES now titles it the PE Structural exam (vertical and lateral components).
- **FIX** `eth-ncees-exam` / "PLSS exam": corrected the note. The first administration is September 29, 2027 (ncees.org), not October 2027.
- **CUT** `eth-pdh-activity` / "Professional society journal reading": the NCEES Model Rules do not list reading as a qualifying activity, and acceptance by "some boards" is unverifiable; overlaps "Self-study".
- **FIX** `eth-pdh-activity` / "Writing licensing exam items": added (tier 5); Model Rules list authoring accepted licensing examination items as a qualifying activity.
- **FIX** `eth-pdh-activity` / "K-12 outreach": added (tier 5); Model Rules allow 1 PDH/hour, up to 3 PDH, for licensure and engineering outreach to students.

Checked and kept, with no change needed: every other NSPE duty, including the six canons, II.1.a–f, II.2.b, II.4.a–d, II.5.a–b, III.1, III.2, III.5–III.9 and the part-time-work, employer-equipment, client-design and reviewing-another-engineer provisions. Also kept: Model Rules PDH conversions (1 semester hour = 45 PDH, 1 CEU = 10 PDH, 1 patent = 10 PDH, society officer or committee service), MLE/MLS/MLSE criteria, the PE exam discipline list (all disciplines in the file are still listed on ncees.org), the Brooks Act (1972), the AIA A201 Initial Decision Maker, Spearin (1918), and the founding facts for Chi Epsilon, Tau Beta Pi, ICE and ISSMGE.

Sources checked:
- https://ncees.org/exams/pe-exam/ (discipline list)
- https://ncees.org/exams/pe-exam/structural/ (PE Structural naming and format)
- https://ncees.org/exams/plss-exam/ (PLSS first administration September 29, 2027)
- https://ncees.org/wp-content/uploads/2024/09/Model-Rules_August-2024_web.pdf (CPC qualifying activities and PDH units)
- https://ncees.org/ncees-services/records-program/ (MLE, MLS, MLSE criteria)
- https://ncees.org/wp-content/uploads/U.S.-Codes-of-Ethics-handout-2019.pdf (NSPE Code text, 2019)
- Web search snippets of NSPE Code copies and NSPE BER case pages (supplier free designs, employer equipment, part-time work, project-will-not-succeed, review of another engineer's work); nspe.org itself was not reachable
- https://en.wikipedia.org/wiki/Engineering_ethics

## Curation (after review)
`eth-contract-element-clause` overlapped `cm-contract-clause-term` on 14 answers. This prompt now covers general contract law and clauses found in most contracts; construction-specific clauses live only in the construction prompt.
- **FIX** `eth-contract-element-clause`: text reworded to "Name an element of a valid contract or a standard clause found in most contracts".
- **CUT** `eth-contract-element-clause` / "Differing site conditions": construction-specific clause, kept in `cm-contract-clause-term`.
- **CUT** `eth-contract-element-clause` / "Retainage": construction-specific clause, kept in `cm-contract-clause-term`.
- **CUT** `eth-contract-element-clause` / "Pay-when-paid": construction-specific clause, kept in `cm-contract-clause-term`.
- **CUT** `eth-contract-element-clause` / "Pay-if-paid": construction-specific clause, kept in `cm-contract-clause-term`.
- **CUT** `eth-contract-element-clause` / "Flow-down clause": construction-specific clause, kept in `cm-contract-clause-term`.
- **CUT** `eth-contract-element-clause` / "Escalation clause": construction-specific clause, kept in `cm-contract-clause-term`.
- **CUT** `eth-contract-element-clause` / "No damages for delay": construction-specific clause, kept in `cm-contract-clause-term`.
- **CUT** `eth-contract-element-clause` / "Consequential damages waiver": construction-specific clause, kept in `cm-contract-clause-term`.

## Verification pass
Verify-or-cut pass over the NSPE items the review confirmed only from search snippets, the founding/date facts it kept from knowledge, and a spot check of 11 tier-4/5 answers. No cuts.

- **FIX** `eth-license-credential` / "Diplomate, Water Resources Engineer": added aliases "BC.WRE", "Board Certified Water Resources Engineer"; note says the credential has been styled BC.WRE since ASCE's August 2023 rename (the "D" became "BC").
- **FIX** `eth-license-credential` / "Diplomate, Geotechnical Engineer": added aliases "BC.GE", "Board Certified Geotechnical Engineer"; note updated for the same rename.
- **FIX** `eth-license-credential` / "Diplomate, Coastal Engineer": added aliases "BC.CE", "Board Certified Coastal Engineer"; note updated for the same rename.

Verified:
- `eth-nspe-code-duty` / "No supplier kickbacks" (NSPE III.5.a, free engineering designs from suppliers), "Notify before reviewing work" (III.7.a), "Employer equipment only with consent" (III.6.c), "Part-time work per employer policy" (III.6.b): https://www.engr.colostate.edu/CBE101/_downloads/17708963564e1cd509719fc4f79017da/nspe_code_of_ethics.pdf, https://www.nspe.org/career-growth/ethics/board-ethical-review-cases/review-engineer-work-design-engineer-client
- "Recuse as public official" (II.4.d) and "Treat all with dignity" (III.1.f): https://ncees.org/wp-content/uploads/U.S.-Codes-of-Ethics-handout-2019.pdf
- "Brooks Act" (1972, qualifications-based selection): https://en.wikipedia.org/wiki/Brooks_Act
- "Spearin doctrine" (US v. Spearin, 1918): https://en.wikipedia.org/wiki/United_States_v._Spearin
- "Chi Epsilon" (1922): https://en.wikipedia.org/wiki/Chi_Epsilon
- "Tau Beta Pi" (1885): https://en.wikipedia.org/wiki/Tau_Beta_Pi
- "Institution of Civil Engineers" (1818; Telford first president): https://en.wikipedia.org/wiki/Institution_of_Civil_Engineers
- "ISSMGE" (Terzaghi first president): https://en.wikipedia.org/wiki/International_Society_for_Soil_Mechanics_and_Geotechnical_Engineering
- "Initial decision maker" (AIA A201; architect by default): https://www.buildingenclosureonline.com/articles/82704-aia-contracts-and-the-initial-decision-maker
- "Engineer's decision" (FIDIC 2017 Sub-Clause 3.7 agree or determine): https://howardkennedy.com/Latest/Article/FIDIC-2017-Books-_Clause-3-_The-Engineer
- Spot check: "Smeatonian Society" (1771, first engineering society): https://en.wikipedia.org/wiki/Smeatonian_Society_of_Civil_Engineers
- Spot check: "BART whistleblowers" (three engineers fired 1972): https://onlineethics.org/print/pdf/node/36131
- Spot check: "Goodrich A7D brake" (Vandivier, falsified qualification report): https://www.jec.senate.gov/reports/91st%20Congress/Air%20Force%20A-7D%20Brake%20Problem%20(474).pdf
- Spot check: "Normalization of deviance" (Diane Vaughan, Challenger): https://en.wikipedia.org/wiki/Normalization_of_deviance
- Spot check: "Seven-step guide" (Michael Davis): https://onlineethics.org/node/44841
- Spot check: "Diplomate, Coastal Engineer" (ACOPNE) and the 2023 D-to-BC rename: https://www.asce.org/publications-and-news/civil-engineering-source/article/2023/08/24/are-you-a-board-certified-civil-engineer-your-career-and-projects-success-may-depend-on-it
- Spot check: "Safe harbor rate" (FHWA/state DOT safe harbor indirect cost rate): https://www.govinfo.gov/content/pkg/FR-2019-06-21/html/2019-13241.htm
- Spot check: "Unpaid child support" (42 U.S.C. 666(a), PRWORA license suspension): https://www.ncsl.org/research/human-services/license-restrictions-for-failure-to-pay-child-support.aspx

## Answer-gap pass, December 2026 (review)
Reviewed 305 added answers and 155 aliases added to existing answers (plus the aliases on the new answers): 5 answers cut, 0 retiered, 15 aliases cut, 2 notes added. Alias cuts that the matcher would still have reached through a partial match on another alias were not made.

- `eth-license-credential` / "NCEES Record": cut. A compiled record used for comity, not a license or credential.
- `eth-ethical-issue` / "Undisclosed financial interest": cut. Duplicates the existing "Conflict of interest".
- `eth-ethics-case-study` / "Silver Bridge collapse": cut. A technical failure (undetectable eyebar crack) with no recognised ethics dimension.
- `eth-ethics-case-study` / "Kemper Arena": cut. A technical failure (hanger bolt fatigue, ponding) not taught as an ethics case.
- `eth-dispute-resolution` / "Change order": cut. The document that records a negotiated outcome, not a way to resolve a dispute.
- `eth-license-credential` / "Six Sigma Green Belt": cut alias "Black Belt". A different credential from the Green Belt.
- `eth-ethical-issue` / "Billing fraud": cut alias "embezzlement". Embezzlement is a different offence from billing fraud.
- `eth-ethical-issue` / "Discrimination": cut alias "nepotism". Nepotism is not discrimination.
- `eth-ethical-issue` / "Discrimination": cut alias "favoritism". Favoritism is not discrimination.
- `eth-ethical-issue` / "Intellectual property theft": cut alias "IP". Bare abbreviation names the property, not the theft.
- `eth-ethical-issue` / "Disparaging other engineers": cut alias "supplanting another engineer". Supplanting is a separate issue from disparaging.
- `eth-ethical-issue` / "Forced labor": cut alias "human rights". Too broad for forced labor.
- `eth-soft-skill` / "Professionalism": cut alias "respect". Not a synonym for professionalism.
- `eth-project-stakeholder` / "Transit agency": cut alias "FTA". FTA is a federal funding agency, not a transit agency.
- `eth-project-stakeholder` / "Transit agency": cut alias "Federal Transit Administration". Federal funding agency, not a transit agency.
- `eth-nspe-code-duty` / "Truthful public statements": cut alias "expert testimony". Testifying is not itself a Code duty; the duty is to be objective and truthful.
- `eth-nspe-code-duty` / "Conduct yourself honorably": cut alias "integrity". Too vague to award a specific Code duty.
- `eth-nspe-code-duty` / "Seal only your own work": cut alias "responsible charge". Licensure-law term; the Code's wording is "direction and control".
- `eth-contract-element-clause` / "Non-solicitation clause": cut alias "non-compete". A non-compete is a different restriction from non-solicitation.
- `eth-contract-element-clause` / "Non-solicitation clause": cut alias "noncompete clause". Same reason as "non-compete".
- `eth-license-credential` / "QSD": note set to "California Construction General Permit credential." State-specific credential; note added.
- `eth-license-credential` / "QSP": note set to "California Construction General Permit credential." State-specific credential; note added.

### Answer-gap pass: owner follow-ups
- eth-license-credential: split "OSHA 10" off OSHA 30 card into its own answer **OSHA 10 card** [T1]; they are different Outreach cards (10-hour entry level, 30-hour supervisory).
- eth-ethical-issue: added alias "financial interest" to Conflict of interest, since the cut "Undisclosed financial interest" left that input scoring nothing.

## Obvious-answer pass review (2026-12-18)
Reviewed the obvious-answer pass (10 answers and 53 aliases added, 2 answers moved up a tier): 0 answers cut, 0 retiered, 2 aliases moved.

- `eth-nspe-code-duty` / "Truthful public statements": moved aliases "integrity" and "honesty and integrity" to "Conduct yourself honorably". Canon 3 is specifically about objective, truthful public statements. Integrity is the subject of Canon 6 (conduct honorably, responsibly, ethically, lawfully) and of Professional Obligation III.1 ("honesty and integrity"), so pointing it at the public-statements rule misattributes the duty. "honesty" stays where it was.
- Ruling on the generous aliases:
  - "LEED" → LEED AP: kept. On a credentials prompt "LEED" means the accreditation, and it scores the most common one (LEED Green Associate, at tier 3, still needs its own name).
  - "OSHA" → OSHA 10 card: kept. It lands on the lower-tier card, so it never earns more than the 10-hour answer. OSHA 30 and HAZWOPER keep their own keys.
  - "safety" → Endangering public safety, and "competence" → Working outside competence: kept. On "a type of ethical issue engineers face" each word names that issue directly.
  - "course"/"class" → College course: kept. It is the most generic course answer and sits at tier 1, the same as Online course, so it inflates nothing.
  - "integrity": moved, as above.
- Checked and kept: "PS"/"PSM" (Ohio P.S.; Florida's Professional Surveyor and Mapper), "ACI Grade 1", the NICET levels, Favoritism, Insider information, Cheating, State government, Court-annexed arbitration, Online dispute resolution, Ombudsman, Contracting officer's final decision (a Contract Disputes Act step), Practicing without a license, Design report, the NSPE II.2.b seal wording, the comity forms, "termination" on Termination for cause, "nonobvious", the case-study short names, "checking"/"checks", and the indemnification aliases on Mutual indemnification (a firm does get indemnity from clients). The two tier moves (License renewal, Fee proposal 1 → 2) are fine. Seal, comity, CE/PDH, responsible charge, board and PE remain at tiers 0–1.

## New prompts review (2026-12-18)
- eth-report-section: 2 cuts / 0 retiers / 0 added. Cut "Signature and seal page" (duplicate of Engineer's seal; aliases merged) and "Statement of limitations" (duplicate of Limitations; aliases merged). Alias "sources" on References (was misrouting to Data collection).
- eth-employer-type: 0 cuts / 0 retiers / 1 added. Added Department of Energy (4, DOE); alias Amtrak on Railroad. Peace Corps considered for a cut (volunteers, not employees) but kept at tier 4 with a note, since without it "Peace Corps" partially matched Army Corps of Engineers.
- eth-firm-job-title: 1 cut / 0 retiers / 9 added. Cut "Engineer of record" (a legal role on a project, not a job title). Added Senior project engineer (2), Assistant project manager (3, APM), Project coordinator (3), Bridge engineer (3), Site development engineer (3, "site engineer", "land development engineer"), Office manager (3; was an alias of Branch manager, a different role), Accountant (3), IT manager (4), Project controls specialist (4, "scheduler"; "project controls" removed from Project accountant). Alias "jr engineer".
- eth-firm-workplace-policy: 0 / 0 / 4. Added Leave of absence policy (3), Work hours policy (3), Separation policy (3, "termination", "resignation"), Grievance procedure (4).
- eth-sealed-document: 0 cuts / 0 retiers / 3 added. Added Foundation design (2; "foundation design" was misrouting to Sign structure design), Roadway plans (2; "roadway plans" was misrouting to Lighting plan), Bridge plans (2). Alias "stormwater management plan" on Drainage report. OSHA facts re-checked against 29 CFR 1926.451/452/652 (PE design for excavations > 20 ft, frame scaffolds > 125 ft, non-manufacturer tabulated data) and IBC 1704 (statement of special inspections).

## New prompts review, round 2 (2026-12-18)
- eth-vendor-gift-perk: 0 cuts / 0 retiers / 1 added. Added Holiday cookies (t3; "cookies", "candy" scored nothing). Aliases "meal", "free meal" on Lunch.
- eth-volunteer-outreach: 0 cuts / 0 retiers / 0 added.
- eth-decline-project-reason: 0 cuts / 0 retiers / 1 added. Added Illegal request (t2; "illegal", "fraud" scored nothing). Renamed "Skip permits" to "Client wants to skip permits" (kept "skip permits" alias). Contingent-fee note rewritten against the source: NSPE Code III.6.a bars contingent fees where judgment may be compromised, and BER Case 66-11 found contingent-fee expert-witness work unethical (later cases say not per se unethical, so the note cites the case rather than a blanket rule).
- eth-proposal-content: 0 cuts / 0 retiers / 0 added. Note on Fee: under qualifications-based selection (Brooks Act) fee is negotiated after ranking.

## Review: round 3 additions (2026-12-18)
Prompts reviewed: 4 new drafts (all kept) plus added answers/aliases on 24 existing prompts. Answers cut: 1. Aliases cut: 10 (one moved). Retiers: 1.

- `eth-student-activity` (draft) / "FE exam": cut. An exam, not a competition, club or activity; it also overlaps the exam-prep prompt.
- `eth-exam-prep` (draft) / "Reference handbook": cut alias "reference manual". That is the CERM (its own answer), not the NCEES handbook.
- `eth-exam-prep` (draft) / "Review course": alias "school" moved to "School of PE", the answer it actually names (otherwise the sweep flags it reaching School of PE by partial match).
- `eth-exam-prep` (draft) / "Study schedule": cut aliases "study" and "studying". Bare words too vague; "study" now reads as VAGUE.
- `eth-other-engineering-discipline` (draft) / "Geological engineering": cut alias "geoengineering". Geoengineering means deliberate climate intervention.
- `eth-civil-specialty` (draft) / "Coastal engineering": cut alias "ocean engineering". A separate discipline (offshore, naval, ocean systems), listed as its own answer in the other-discipline draft.
- `eth-project-stakeholder` / "People with disabilities": cut alias "ADA". A law, not a stakeholder group ("ADA community" stays).
- `eth-nspe-code-duty` / "Seal only your own work": cut aliases "sign and seal" (generic, describes the act not the duty) and "seal only competent work" (that is the competence rule, which has its own answer).
- `eth-contract-element-clause` / "Statute of frauds": cut alias "written contract". A form of contract, not the rule requiring certain contracts to be written ("in writing" stays, per the note).
- `eth-ethics-case-study` / "Titanic": retiered 3 → 4. Taught in some ethics courses, but not a standard engineering ethics case.
- Checked and kept: GBA (formerly ASFE), ASPE, SSRC; Davis's colleague, professional, organization, defensibility and virtue tests; California GE title authority; NCEES Record; F.ASCE; CQE; Instruments of service; Level of effort; AI use policy; Peer review letter; Red Cross, CERT. Draft facts checked: NCEES-approved calculators (Casio fx-115/fx-991, HP 33s/35s, TI-30X/TI-36X); ASCE/AISC steel bridge, Timber-Strong, GeoWall, EERI SDC, ITE Traffic Bowl, ACI FRC bowling ball, EPD and pervious concrete competitions, Mead Prize, NSPS student competition.
- Unsure, kept: academic degrees (BS, MS, PhD) under "license or professional credential" (they are credentials, if not professional ones); Environmental engineering appears both as a discipline other than civil and as a civil specialty (both are defensible).

## Review: round 4 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6. Cut: 0. Reworded: 0. Answers cut: 10. Aliases cut: 8. Retiers: 1.

- `eth-ethics-virtue`: cut Courage, Humility, Prudence, Excellence, Reliability. They are fine virtues, but none is asked for in the NSPE or ASCE codes, so they don't fit "that engineering codes of ethics ask engineers to uphold".
- `eth-ethics-virtue`: cut Avoiding deceptive acts and Whistleblowing. They are rules or actions, not values, and they repeat live `eth-nspe-code-duty` ("Avoid deceptive acts", "Report code violations").
- `eth-ethics-virtue`: cut Sustainable Development Goals (a UN goal set, not a value; Sustainability covers it) and Phronesis (a virtue-ethics concept, not in any engineering code).
- `eth-ethics-virtue` / "Paramountcy": retier 4→5, keeping tier 5 non-empty.
- `eth-ethics-virtue` / "Resilience": note added. Checked on asce.org: the 2020 ASCE Code's fundamental principles say "create safe, resilient, and sustainable infrastructure" and "treat all persons with respect, dignity, and fairness…" (which supports Equity, Inclusion, Dignity, Fairness and Respect).
- `eth-business-development` / "Shortlisting": cut. Being shortlisted is a stage in a selection, not a way to find or win work, and Interviews already covers it.
- `eth-non-engineer-collaborator`: cut aliases that name a different profession: "meteorologist" (Hydrologist); "financial analyst", "financial advisor", "municipal advisor" (Economist); "industrial hygienist" (Toxicologist); "agronomist" (Soil scientist); "fire protection consultant" (Code consultant; fire protection engineers are engineers); "real estate agent" (Real estate appraiser).
- Checked and kept: `eth-public-involvement` (all valid outreach methods; CSS, Section 106, tribal consultation correct); `eth-career-milestone` (ASCE Distinguished Member, formerly Honorary Member, is the highest grade; Dist.M.ASCE designation correct); `eth-forensic-investigation` (Chinese drywall, pyrite/pyrrhotite, hydrogen embrittlement, ASR, galloping, vortex shedding all real forensic subjects). The overlap with `eth-license-credential`, `eth-proposal-content` and `eth-consultant-selection-fee` is small and from a different angle.

## Review: round 5 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 5. Cut: 1 (48 answers). Reworded: 0. Answers cut (kept prompts): 6. Answers renamed: 1. Aliases cut: 7. Retiers: 1.

- Draft `eth-code-protects-hazard` cut (deleted from the draft). Natural and building hazards (fire, earthquake, wind, radon, frost heave) are codes content, not professional practice, and they sit alongside live `cod-fire-life-safety-feature` and `cod-disaster-that-changed-code`. Could be re-homed in codes-standards by that topic's owner.
- `eth-title-block-item` and `eth-calc-sheet-item` kept: both are document-practice prompts (seal, license and COA numbers, checker/drafter, revision control, calc documentation) in line with live `eth-quality-control-practice`, `eth-sealed-document` and `eth-report-section`; no live prompt asks for title block or calc sheet contents ("Title block" is only an answer elsewhere).
- `eth-title-block-item` / "Call 811 logo": cut. The 811 graphic goes on plan sheets, not reliably in the title block.
- `eth-title-block-item` / "QR code": cut. Unconfirmable as a title block item in standard practice.
- `eth-title-block-item` / "Border zone references": cut. Zone letters/numbers are on the sheet border (ASME Y14.1), not in the title block.
- `eth-calc-sheet-item` / "Safety factor": renamed "Safety or resistance factor" (alias "safety factor" added). Its aliases "resistance factor" and "phi" are LRFD resistance factors, a different thing from an ASD safety factor; the name now covers both.
- `eth-calc-sheet-item` / "Unit conversions": retier 5→3. Not a deep cut next to "Units" at tier 0.
- `eth-eit-first-year-task` / "Smoke testing": cut alias "dye testing". Dye testing is a separate I&I test.
- `eth-plan-review-comment` / "Common path of egress travel": cut alias "dead-end corridors" (a separate IBC limit, 1020.5).
- `eth-plan-review-comment` / "Fireblocking": cut alias "draftstopping" (a separate IBC 718 requirement).
- `eth-public-works-law-program` / "Americans with Disabilities Act": cut. It governs accessibility, not bidding, contracting or paying workers.
- `eth-public-works-law-program` / "Uniform Relocation Act": cut. It governs land acquisition and relocation, not bidding, contracting or pay.
- `eth-public-works-law-program` / "Heard Act": cut. Repealed and replaced by the Miller Act in 1935, so it no longer "sets rules".
- `eth-public-works-law-program` / "Equal Employment Opportunity": cut aliases "Executive Order 11246", "EO 11246" and "affirmative action". EO 11246 was rescinded on January 21, 2025 (Wikipedia).
- `eth-public-works-law-program` / "Copeland Act": cut alias "weekly payroll statements" (that is the certified payroll requirement, a separate answer). Copeland Act checked on Wikipedia: 1934, anti-kickback, weekly compliance statements.
- Checked and kept: Executive Order 14063 note (signed Feb 4, 2022; PLAs on federal construction projects of $35 million or more; Wikipedia shows no revocation); Build America, Buy America Act (part of the 2021 Infrastructure Investment and Jobs Act); FHWA-1273; 2 CFR 200; Anti-Deficiency Act; IBC special inspections, deferred submittals, incidental use separations, MAQs.
- Spot check: cut "Executive Order 14063" from eth-public-works-law-program; its current status after 2025 federal procurement changes could not be confirmed.

## Review: round 6 prompts (2026-12-19)
Prompts reviewed: 6. Kept: 6. Cut: 0. Reworded: 0. Answers cut: 22. Answers added: 4. Aliases cut: 1. Retiers: 0. Notes fixed: 1.

- `eth-reuse-old-design`: trimmed site-load answers, which dominated the prompt and shared about 14 answers with codes-standards draft `cod-design-value-by-location`. Folded "Wind speed", "Seismic" and "Snow load" into "Design loads" as aliases (wind, snow, seismic and their load forms). Cut "Frost depth", "Flood zone", "Wind exposure category", "Groundwater", "Site elevation", "Climate", "Site class", "Expansive soils", "Topographic factor", "Spectral accelerations", "Ice load", "Liquefaction", "Rain load" (site hazard lookups, covered by the codes prompt; the ethics prompt is about re-checking an old design).
- `eth-reuse-old-design`: added re-check answers "Design assumptions" (T2), "Specifications" (T2), "Errata" (T4, corrections to codes or standards issued since) and "Product evaluation reports" (T4, ICC-ES reports and listings that expire or change). Kept "Tornado loads" (T5) as the code-change example: ASCE 7-22 Chapter 32 added tornado loads for Risk Category III and IV buildings in tornado-prone regions.
- `eth-reuse-old-design` / "Site conditions": cut alias "site" (the prompt's own word).
- `eth-risky-word-in-report`: cut "Perfect", "Any", "Promise", "Optimal" and "Maximum". These are not words liability guidance commonly lists. Kept the standard list: guarantee, warrant, certify, ensure/insure/assure, all/every/always/never, inspect, supervise, control, direct, approve, best/highest, complete, expert/specialist, verify, comply, free of defects, fit for purpose, partner, fiduciary, safe, satisfactory.
- `eth-drawing-submittal-status` / "Deferred submittal": cut. It is an IBC permit category for components designed later, not a status stamp on a drawing set or submittal.
- `eth-safe-to-maintain-design` / "Double connection seats": note fixed to match 29 CFR 1926.756(c)(1). At least one bolt stays in the first member unless a seat or equivalent device holds it. The old note said only that a seat holds it.
- Checked against osha.gov and kept: 1926.755(a)(1) four anchor rods; 1926.756(e) perimeter columns extend 48 in. above the finished floor for perimeter safety cables.
