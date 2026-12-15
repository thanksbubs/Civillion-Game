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
