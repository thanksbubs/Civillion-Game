# Review log: construction-management

Skeptical-PE review of all 20 prompts (every answer, alias, note and tier). Answers before: 720; after: 736.
Changes: 2 cuts, 3 retiers, 39 fixes (aliases, notes, splits, verified additions). No prompt needed retiring.

- **FIX** `cm-project-delivery-contract-type` / "Lump sum": added aliases "firm fixed price", "FFP" (federal FAR name for the same contract type).
- **FIX** `cm-project-delivery-contract-type` / "Cost plus fixed fee": added at tier 3: the most common federal cost-reimbursement type was missing; distinct from the generic "Cost plus fee".
- **RETIER** `cm-project-delivery-contract-type` / "Design-build-operate" 5→4: DBO is at least as common as DBOM (tier 3) in water and wastewater work; tier 5 overstates it.
- **FIX** `cm-project-delivery-contract-type` / "Bridging": note reworded ("completes the design").
- **FIX** `cm-bid-process-document-event` / "Buy America certification": note added: "Buy America" and the "Buy American" alias are different statutes; note now covers both so the alias is defensible.
- **FIX** `cm-bid-process-document-event` / "Notice to proceed": added at tier 2: common closing step of the bid-award sequence (award, contract, bonds, NTP).
- **FIX** `cm-estimate-type-cost-component` / "Direct cost": added at tier 1: basic direct/indirect split taught in every estimating course was missing.
- **FIX** `cm-estimate-type-cost-component` / "Indirect cost": added at tier 1: see "Direct cost".
- **FIX** `cm-cpm-calculation-term` / "Independent float": note corrected to the textbook definition (old wording "no matter how early or late the neighbors run" was imprecise).
- **FIX** `cm-cpm-calculation-term` / "Critical path": added alias "longest path" (P6 "longest path" definition of the critical path).
- **FIX** `cm-schedule-type-technique` / "Linear scheduling method": removed alias "march chart": not a widely recognized US synonym; could not verify.
- **FIX** `cm-schedule-type-technique` / "Look-ahead schedule": added aliases "two-week lookahead", "2-week lookahead", "six-week lookahead".
- **FIX** `cm-schedule-type-technique` / "Network diagram": added aliases "precedence diagram", "PDM", "precedence diagramming method".
- **FIX** `cm-schedule-type-technique` / "Takt planning": added at tier 3: location-based technique now widely used on US building jobs.
- **CUT** `cm-contract-clause-term` / "Choice of law": generic contract boilerplate, not construction-specific; it is covered by `eth-contract-element-clause`, and the two prompts were over the validator near-duplicate limit (51%).
- **CUT** `cm-contract-clause-term` / "Integration clause": same reason as "Choice of law": generic boilerplate that duplicates `eth-contract-element-clause`.
- **FIX** `cm-contract-clause-term` / "Prompt payment clause": added at tier 3: standard clause tied to federal and state prompt payment acts.
- **FIX** `cm-bond-insurance-type` / "Contractor's professional liability": removed alias "CPrL": not a standard abbreviation; could not verify.
- **FIX** `cm-construction-admin-document` / "Field order": removed alias "field directive": "field directive" is used by many agencies for a priced/unpriced work directive (CCD-like), not the no-cost field order.
- **FIX** `cm-construction-admin-document` / "Commissioning report": removed alias "commissioning plan": the Cx plan is a different document; added as its own answer.
- **FIX** `cm-construction-admin-document` / "Lien waiver": added at tier 2: routinely collected with every pay application.
- **FIX** `cm-earthwork-mass-haul-term` / "Neat line": removed alias "pay line": pay line and neat line differ (rock and tunnel pay lines are often set outside the neat line).
- **FIX** `cm-earthwork-mass-haul-term` / "Neat line": note reworded to stop equating neat line with pay line.
- **FIX** `cm-equipment-production-cost-term` / "Effective grade": removed alias "total resistance": total resistance (lb) is a different quantity; added as its own answer.
- **FIX** `cm-equipment-production-cost-term` / "Total resistance": added at tier 3: split out of "Effective grade".
- **FIX** `cm-equipment-production-cost-term` / "Standby rate": removed alias "idle time": idle time is not the same thing as a standby rate.
- **FIX** `cm-equipment-production-cost-term` / "Owning and operating cost": added at tier 2: the standard combined equipment cost term was missing.
- **FIX** `cm-temporary-structure-work` / "Material hoist": renamed to "Construction hoist"; material and personnel hoists are different machines under OSHA 1926.552, so the old name with "personnel hoist" as alias equated two things.
- **FIX** `cm-temporary-structure-work` / "Construction hoist": added alias "material hoist" (kept old name as alias).
- **FIX** `cm-temporary-structure-work` / "Launching nose": removed alias "launching girder": a launching girder/gantry is a different machine (overhead erection gantry), not the nose on a launched girder.
- **RETIER** `cm-construction-drawing-view` / "Orthographic projection" 4→3: taught in first-year engineering graphics; less obscure than tier 4.
- **RETIER** `cm-construction-drawing-view` / "Perspective" 4→3: familiar to nearly every student from graphics courses.
- **FIX** `cm-construction-drawing-view` / "Rebar placing drawings": removed alias "bar bending schedule": British term for a bar list, not a drawing type.
- **FIX** `cm-construction-drawing-view` / "Structural drawings": added at tier 1: discipline drawing sets are among the first answers people give.
- **FIX** `cm-construction-drawing-view` / "Architectural drawings": added at tier 1: see "Structural drawings".
- **FIX** `cm-construction-drawing-view` / "Drainage plan": added at tier 3: standard civil sheet.
- **FIX** `cm-green-building-rating-system` / "TRUE zero waste": removed alias "TRUE": "true" is an everyday word (and a banned word in the matcher); exact alias would let junk score.
- **FIX** `cm-project-party-role` / "Contracting officer": added alias "CO" (standard federal abbreviation).
- **FIX** `cm-project-party-role` / "Surveyor": added at tier 2: obvious project party was missing.
- **FIX** `cm-claim-delay-dispute-resolution` / "Extended general conditions": added at tier 3: standard delay-damages claim element was missing.
- **FIX** `cm-bim-term-tool` / "OpenRoads": added at tier 4: civil BIM tool, relevant to the audience.
- **FIX** `cm-masterformat-division` / "Process Heating and Cooling": added at tier 5: verified MasterFormat division missing from the list.
- **FIX** `cm-masterformat-division` / "Process Gas and Liquid Handling": added at tier 5: verified MasterFormat division missing from the list.
- **FIX** `cm-construction-admin-document` / "Commissioning plan": added at tier 4: restored as its own answer after removing it as an alias of "Commissioning report".

## Sources checked
- CSI MasterFormat 2020 division numbers and titles: https://en.wikipedia.org/wiki/MasterFormat
- AIA document numbers and titles (A201, A305, G702, G703, G704, G706, G707, G710, G714): AIA Contract Documents lists (content.aia.org synopses by series; help.aiacontracts.com)
- OSHA 29 CFR 1926.552 (material vs personnel hoists): https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.552
- Textbook-level checks (CPM float definitions, EVM formulas, mass-haul terms, equipment production) against standard construction-engineering references; no change made where not confident.

## Verification pass
Verify-or-cut pass over the items the review checked only against "textbook-level" references (CPM float and EVM formulas, mass-haul terms), plus a spot check of 10 tier-4/5 answers. No cuts, no changes.

Verified:
- EVM formulas and terms ("Cost performance index", "Schedule performance index", "Critical ratio" = CPI x SPI): https://www.pmi.org/learning/library/earned-value-analysis-forecast-outcomes-7898
- "Earned schedule" (Lipke 2003; fixes SPI ending at 1.0) and "SPI(t)": https://en.wikipedia.org/wiki/Earned_schedule
- "ANSI/EIA-748" (32 guidelines) and "C/SCSC" (1967 DoD, 35 criteria): https://en.wikipedia.org/wiki/Earned_value_management
- Mass-haul terms ("Mass haul diagram", "Balance point", "Balance line", "Overhaul", "Free haul", average haul): https://www.webpages.uidaho.edu/niatt_labmanual/Chapters/roadwaydesign/theoryandconcepts/Earthwork.htm; "Bruckner curve" alias (Bruckner, 1870s): https://mghnasiri.github.io/MathematicalModeling/applications/construction-earthmoving.html
- Spot check: "Eichleay formula" (ASBCA No. 5183, 1960; unabsorbed home office overhead): https://law.justia.com/cases/federal/appellate-courts/F3/105/1418/598970/
- Spot check: "Severin doctrine" (Severin v. United States, 1943): https://en.wikipedia.org/wiki/Severin_doctrine
- Spot check: "Liquidating agreement": https://www.americanbar.org/groups/construction_industry/resources/under-construction/archive/liquidating-agreements-bridging-contractual-gap/
- Spot check: "Contract Disputes Act" (1978): https://en.wikipedia.org/wiki/Contract_Disputes_Act_of_1978
- Spot check: "Perch" (16.5 x 1.5 x 1 ft = 24.75 cu ft): https://chestofbooks.com/architecture/Building-Construction-V2/Measurement-Of-Stonework.html
- Spot check: "EP 1110-1-8" (USACE equipment ownership and operating expense schedule): https://webcf.waybackmachine.org/web/20231010135257/http://www.usace.army.mil/Cost-Engineering/EP1110-1-8
- Spot check: "Escrow bid documents" (AASHTO Guide Spec 103.08 model): https://www.fhwa.dot.gov/construction/contracts/881201.cfm and https://dot.alaska.gov/stwddes/dcspubs/assets/pdf/directives/25/052825_Escrow.pdf
- Spot check: "C/SCSC" and "ANSI/EIA-748" (see above)
- Spot check: "Critical ratio" (see above)
- Spot check: "Earned schedule" (see above)

## Answer-gap pass, December 2026 (review)
Reviewed 508 added answers and 190 aliases added to existing answers (plus the aliases on the new answers): 7 answers cut, 0 retiered, 15 aliases cut, 1 note added. Alias cuts that the matcher would still have reached through a partial match on another alias were not made.

- `cm-estimate-type-cost-component` / "Quantity takeoff": cut. A takeoff is an estimating step, not a type of estimate or a cost component.
- `cm-estimate-type-cost-component` / "Productivity": cut. A rate used to price labor, not a type of estimate or a cost component.
- `cm-construction-admin-document` / "Attic stock": cut. Spare materials turned over at closeout, not a document or log.
- `cm-green-building-rating-system` / "GHG Protocol": cut. Corporate greenhouse-gas accounting standard, not a green building or infrastructure rating system or tool.
- `cm-project-party-role` / "Public": cut. A stakeholder, not a party or role on the project.
- `cm-project-party-role` / "Stakeholders": cut. A category, not a party or role.
- `cm-lean-construction-term` / "DMAIC": cut. Six Sigma improvement cycle, not a lean construction tool or term.
- `cm-project-delivery-contract-type` / "Agency CM": cut alias "CM". Too generic: "CM" is as likely to mean CM at risk.
- `cm-bid-process-document-event` / "Bid leveling": cut alias "scope review". Too generic; not a synonym for bid leveling.
- `cm-earned-value-term` / "Rebaselining": cut alias "replanning". Replanning (changes within the baseline) is not the same as rebaselining.
- `cm-construction-admin-document` / "Field order": cut alias "work directive change". EJCDC's Work Change Directive is the counterpart of a construction change directive, not a field order.
- `cm-construction-admin-document` / "Field order": cut alias "WDC". Same reason as "work directive change".
- `cm-construction-admin-document` / "Field order": cut alias "work directive". Same reason as "work directive change".
- `cm-construction-admin-document` / "Final pay application": cut alias "retainage release". An event paid through the final application, not the document.
- `cm-construction-admin-document` / "Final pay application": cut alias "release of retainage". Same reason as "retainage release".
- `cm-construction-admin-document` / "Compaction test report": cut alias "proctor report". A Proctor report is the lab moisture-density curve, not a field compaction test report.
- `cm-earthwork-mass-haul-term` / "Earthwork volume": cut alias "volume". Bare word too vague to award the answer.
- `cm-temporary-structure-work` / "Guardrail system": cut alias "handrail". A handrail is a different component from a guardrail system.
- `cm-claim-delay-dispute-resolution` / "Arbitration": cut alias "AAA". A provider (which also runs mediation), not the method.
- `cm-claim-delay-dispute-resolution` / "Arbitration": cut alias "American Arbitration Association". A provider, not the method.
- `cm-claim-delay-dispute-resolution` / "Arbitration": cut alias "JAMS". A provider (arbitration and mediation), not the method.
- `cm-claim-delay-dispute-resolution` / "Dispute review board": cut alias "DRAB". Not a standard abbreviation for a dispute review board; could not confirm.
- `cm-claim-delay-dispute-resolution` / "Stop notice": note set to "Statutory remedy in some states, such as California's stop payment notice on public works." Remedy exists only in some states; note added so it does not read as universal.

## Obvious-answer pass review (2026-12-18)
Reviewed the obvious-answer pass (20 answers and 51 aliases added, 39 answers moved up a tier): 0 answers cut, 5 retiered, 3 aliases cut.

- `cm-bid-process-document-event` / "Agreement form": cut alias "contract". A bare "contract" could just as well mean the contract documents or the general conditions; without the alias it reads as vague. The specific forms ("signed contract", "executed contract", "contract signing", "contract execution") stay.
- `cm-temporary-structure-work` / "Wellpoint system": cut aliases "sump pump" and "dewatering pumps". Open sump pumping is a different dewatering method from a wellpoint system, so those inputs should not score this answer.
- `cm-project-party-role` / "Painter", "Roofer", "Framer", "Concrete finisher", "Drywall installer": retiered 3 → 2 (new answers). These are everyday trades, as easy to think of as the carpenter, mason and welder at tier 2. Tier 3 would pay mid-level points for them.
- Ruling, "schedule of values" on the bid prompt: a schedule of values is a post-award submittal (AIA A201 §9.2, due before the first pay application), not a bid document. It should not score "Bid schedule". This review could not fix it in content: in this prompt "bid" is a category word, so "Bid schedule" reduces to the single word "schedule", and the partial step matches any input made of "schedule" plus one more word ("schedule of values", "construction schedule", "project schedule", "baseline schedule"). Nothing in the content can block that. It needs a matcher change and is left for the owner.
- Checked and kept: every other added answer and alias. Single prime, Governing law, Severability, Entire agreement, Notice to proceed, Purchase order, Subcontract agreement, Sealed bid, Quantity takeoff (bid and BIM prompts), Temporary handrail, Temporary drainage, Specialty contractor, Mason and Welder are all correct for their prompts. "Subguard" is Zurich's SDI product name. "50 min hour" is the classic job-efficiency factor. ILFI Zero Energy was formerly the Net Zero Energy Building Certification. "insurance agent" is common usage, even though agents and brokers technically differ. "BIM takeoff" and "model takeoff" stay on Quantity takeoff because the matcher reaches it through the core key anyway. All 39 tier moves are fine: what nearly everyone says still sits at tier 0–1. Critical path, float, ES/EF/LS/LF are there for CPM. Owner, GC, architect, sub, engineer, laborer, PM, super and CM are there for parties. Scaffolding, formwork, shoring, falsework, trench box, cofferdam, fence and traffic control are there for temporary works. Forward pass and backward pass at tier 2 are acceptable under the tier-1 cap.

## New prompts review (2026-12-18)
- cm-delay-cause: 0 cuts / 0 retiers / 0 added. Aliases for missed obvious inputs: "bad design", "errors in plans" (Design errors), "labor" (Labor shortage), "budget" (Funding problems), "inspections" (Inspection delays), "utility" (Utility conflicts).
- cm-site-trailer-item: 0 cuts / 1 retier / 5 added. Retier Phone 3→2 (an everyday answer, not obscure). Added Code books (3), Pens and pencils (2), Office supplies (2, "paper"), Stapler (3), Fax machine (5); alias "a/c".
- cm-schedule-acceleration: 0 / 0 / 0. All 24 typical inputs scored; no changes.
- cm-project-milestone: 0 cuts / 0 retiers / 2 added. Added Start of construction (2, incl. "start"; fixes sweep-safe start inputs) and First concrete pour (4); alias "bid" on Bid opening. Moved FONSI / "finding of no significant impact" from Record of decision to Environmental clearance (a FONSI closes an EA; it is not a ROD).
- cm-labor-productivity-factor: 0 / 0 / 2. Added Working conditions (2) and Cell phone use (4, "phones", "distractions"); alias "age" on Aging workforce.
- cm-meeting-type: 0 / 0 / 2. Added Pre-task planning (3, PTP) and Risk workshop (4).
- cm-construction-software: 0 cuts / 1 retier / 3 added. Retier Bluebeam Revu 1→0 (as common a first answer as Procore or P6). Added Google Sheets (3), Trimble Accubid (4), CoConstruct (4, merged into Buildertrend 2021). AutoCAD / Revit / Civil 3D still correctly do not score (design tools).
- cm-construction-company: REMOVED from drafts. 56% answer overlap with job-engineering-construction-firm (another reviewer's draft, which stays); it never shipped, so removal is safe. A list of company names also ages fast (mergers, renames) and is hard to keep accurate.

## New prompts review, round 2 (2026-12-18)
- cm-punch-list-item: 0 cuts / 0 retiers / 0 added. Aliases: "scuffs", "scuff marks" on Paint touch-up; "door handle", "missing door handle" on Missing hardware.
- cm-house-building-step: 0 cuts / 0 retiers / 1 added. Added Hiring a builder (t2; "hire a builder", "get bids", "general contractor" scored nothing).
- cm-pre-pour-check: 0 cuts / 0 retiers / 0 added. Alias "inspection" on Pre-pour inspection (bare word was vague). Verified the hold-time note: ASTM C94 requires discharge within 1-1/2 h of introducing mixing water (purchaser may waive).
- cm-bridge-construction-method: 0 cuts / 2 retiers / 1 added. Incremental launching t0 -> t1 (not a first-thought answer for most players; "cantilever", "crane", "precast", "cast in place" are). Float-in t1 -> t2 (keeps tier 1 at 5; niche method). Added Field splicing (t3; "bolting", "welding" are typical inputs). Aliases "formwork", "forms" on Cast-in-place on falsework (were landing on Arch centering via partial). Verified the kite note: Homan Walsh's kite carried the first line across the Niagara gorge in Jan 1848 for Ellet's suspension bridge, which opened in 1848.

## Review: round 3 additions (2026-12-18)
Prompts reviewed: 4 new drafts (all kept) plus added answers/aliases on 25 existing prompts. Answers cut: 1. Aliases cut: 4. Retiers: 4.

- `cm-bim-term-tool` / "Rhino": cut. Rhino is a NURBS surface modeler, not a BIM authoring tool (BIM in Rhino needs add-ons such as VisualARQ).
- `cm-bim-term-tool` / "SketchUp": retiered 2 → 3. A general 3D modeler; BIM-adjacent at best, so not a first-thought BIM answer.
- `cm-project-party-role` / "Neighbors": retiered 3 → 4 and cut aliases "community" and "the public". Neighbors are stakeholders, not contract parties; "the public" and "community" are broader groups, not the same answer.
- `cm-equipment-production-cost-term` / "Rental rate": cut alias "lease". Leasing is a separate acquisition option (long-term, often with purchase terms), not the rental rate.
- `cm-construction-software` / "RSMeans Data Online": cut alias "Means". The matcher stems it to "mean" (same problem the economics review fixed); "RSMeans" and "rs means" still score.
- `cm-construction-acronym` (draft) / "EJ": retiered 5 → 4. Expansion joint callouts appear on most structural and paving sheets.
- `cm-construction-acronym` (draft) / "OC": retiered 1 → 2. Common on drawings, but not among the first acronyms people say.
- Checked and kept: lean eight wastes (DOWNTIME items) at tier 3; Swell factor; Mast climbing work platform; Civil drawings and Vicinity map; EarthCraft and IS Rating Scheme (both real programs); HCSS and Sage aliases (each lands on a valid product of that vendor); Asana/Trello/monday.com at tier 4; Togal.AI; punch-list and pre-pour aliases; all four drafts (building types, acronyms, PM duties, daily report entries).

## Review: round 4 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 5. Cut: 1. Reworded: 0. Answers cut: 1 (in kept prompts). Aliases cut: 5. Retiers: 2. Notes fixed: 2.

- Draft `cm-change-order-reason` ("Name a reason a change order gets written on a construction project"): cut whole prompt. Its answers (differing site conditions, design errors, owner changes, weather, rock, utilities, groundwater, hazmat, archaeology, endangered species, pandemic, UXO, owner-furnished equipment, survey errors, suspension, regulatory changes) mostly repeat live `cm-delay-cause`, so a player would hit it as a repeat. Narrowing didn't help: any wording about why a change happens gives the same list.
- `cm-submittal-item` / "Hot weather concreting plan": retier 5→4. It's no more obscure than the cold weather plan (4).
- `cm-submittal-item` / "Deferred submittal": note rewritten to cite IBC 107.3.4.1. The registered design professional in responsible charge reviews deferred submittals before they go to the building official, which is what makes it fit the prompt.
- `cm-closeout-item` / "11-month warranty walk": cut. It happens about 11 months after substantial completion, during the warranty period, not at closeout.
- `cm-closeout-item` / "Notice of completion": cut alias "certificate of completion". That is a different document from the recorded notice of completion.
- `cm-closeout-item` / "Release of claims": cut alias "release". Too vague, since retainage release and bond release are also answers.
- `cm-closeout-item` / "Final job cost report": cut alias "cost to complete report". A cost-to-complete report is a forecast used during the job, not a closeout document.
- `cm-closeout-item` / "Record BIM model": cut alias "digital twin". A digital twin is a live, data-connected model, not the record model.
- `cm-closeout-item` / "Contractor's affidavit of payment": tried adding alias "affidavit of payment of debts and claims" but dropped it because it is over 6 words. The existing "affidavit of debts and claims" covers it.
- `cm-closeout-item` / "Affidavit of release of liens": note now names the form (AIA G706A).
- AIA closeout forms checked: G704 = Certificate of Substantial Completion, G706 = Contractor's Affidavit of Payment of Debts and Claims, G706A = Contractor's Affidavit of Release of Liens, G707 = Consent of Surety to Final Payment. All four are on the right answers.
- `cm-make-ready-constraint` / "Long-lead items": retier 5→3. It is only a materials constraint, and live `cm-delay-cause` has it at tier 2.
- `cm-make-ready-constraint` / "Funding": cut alias "payment". Payment is not a precondition for a crew to start a task.
- Checked and kept: `cm-project-kpi` shares 11 earned value answers (SPI, CPI, CV, SV, EV, EAC, ETC, VAC, TCPI, critical ratio, percent complete) with live `cm-earned-value-term`. That is under the overlap limit, and the prompt is much broader (safety, quality, RFIs, cash), so it doesn't play as a repeat. Also kept the general conditions items that some estimators carry as markups instead (bonds, insurance, tower crane).
- Tool note: `content:drafts check` does not report schema errors whose location is the topic file (for example a note over 160 characters). It just prints "0 draft prompts, 0 answers — 0 errors", so that output means the drafts failed to load, not that they passed.

## Review: round 5 prompts (2026-12-18)
Prompts reviewed: 6. Kept: 6. Cut: 0. Reworded: 1. Answers cut: 0. Aliases cut: 4. Retiers: 3.

- `cm-new-road-build-step`: reworded "from clearing the land to opening it to traffic" to "from planning to opening it to traffic". Design, Right-of-way acquisition, Environmental permits and Utility relocation all come before clearing, so the old range excluded answers the prompt keeps.
- `cm-new-road-build-step` / "Utility locates": retier 4→3. 811 locates are everyday practice (tier 0 in the pipe prompt); 3 reflects that fewer people think of them for a road job.
- `cm-new-road-build-step` / "As-built drawings": retier 4→3, consistent with the pipe prompt.
- `cm-new-road-build-step` / "Raised pavement markers": retier 5→4. RPMs are familiar to any roadway engineer; not a deep cut.
- `cm-new-road-build-step` / "Geotextile": cut alias "geogrid". A geogrid is a reinforcement grid, a different product from geotextile fabric.
- `cm-water-sewer-pipe-install-step` / "Warning tape": cut alias "caution tape". Caution tape is barricade tape, not buried detectable warning tape.
- `cm-water-sewer-pipe-install-step` / "Initial backfill": cut aliases "embedment" and "pipe embedment". Embedment (ASTM D2321) covers bedding, haunching and initial backfill together, which are separate answers here.
- Checked and kept: AWWA C651 tablet, continuous-feed (24 h hold) and slug methods and their notes; air, vacuum, mandrel, infiltration/exfiltration tests; lamping; blue tops note; prime vs tack coat; RCSC pre-installation verification (Skidmore-Wilhelm) note; multiple lift rigging and CDZ (OSHA Subpart R); AIA G702/G703 lines (original contract sum, net change by change orders, contract sum to date, total completed and stored, total earned less retainage, less previous certificates, current payment due, balance to finish including retainage) and notarization; bill of sale and consent of surety; all above-ceiling and pre-bid site visit answers.

## Review: round 6 prompts (2026-12-19)
Prompts reviewed: 6. Kept: 6. Cut: 0. Reworded: 1. Answers cut: 1. Answers added: 1. Aliases cut: 4. Retiers: 0.

- `cm-before-drywall`: reworded "…inspected inside a wall before…" to "…inspected before the drywall goes up". Kept answers such as Windows installed, Dry-in and Photos of open walls are not "inside a wall"; the new text fits every answer.
- `cm-before-drywall` / "Rough-in inspection": cut alias "inspections" (only the prompt's own word; it would score a vague input).
- `cm-long-lead-item` / "Electrical panels": cut alias "panels" (too generic; it could equally mean precast or metal panels).
- `cm-long-lead-item` / "Bridge cranes": cut alias "crane rails" (the runway rail is a different item from the crane).
- `cm-weather-sensitive-activity` / "Dust control": cut. Weather does not shut dust control down; wind makes it more necessary.
- `cm-weather-sensitive-activity` / "Microsurfacing": cut alias "slurry seal" (a different surface treatment); added "Slurry seal" as its own answer at tier 4 (also temperature and rain limited).
- `cm-gc-job-title`: tried adding "Scheduler"; dropped because "schedule" fuzzes into it in the sweep.
- `cm-batch-ticket` / "Revolution counter": added note (ASTM C94 lists the revolution-counter reading among optional purchaser-required ticket information).
- `cm-highway-pay-item` / "Trainees": note checked and kept. FHWA's on-the-job training program (23 CFR 230 Subpart A) reimburses contractors a set hourly rate per trainee on federal-aid contracts, typically as a bid-tab pay item.
- Checked and kept without changes: `cm-long-lead-item`, `cm-highway-pay-item` tiers and aliases.
