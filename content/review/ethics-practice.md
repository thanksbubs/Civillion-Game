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
