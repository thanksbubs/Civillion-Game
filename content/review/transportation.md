# Review log: transportation

Skeptical-PE review of all 20 prompts in `content/topics/transportation.json`.
Answers: 760 before, 761 after (1 cut, 2 additions). No retiers were needed. No prompt needs retiring.
`validate-content.ts --topic transportation`: 0 errors, 0 warnings. `sweep.ts --topic transportation`: FLAGGED 0.

- **FIX** `tra-traffic-control-device` / "Pedestrian hybrid beacon": note corrected to the full sequence: dark, flashing yellow, steady yellow, steady red, alternating flashing red. The old note skipped the flashing yellow.
- **FIX** `tra-road-functional-class` / "Low-volume road": note made precise. AASHTO's *Guidelines for Geometric Design of Low-Volume Roads* (2nd ed., 2019) covers local and minor collector roads with ADT ≤ 2,000.
- **FIX** `tra-traffic-calming` / "Speed bump": added a note separating parking-lot speed bumps from street speed humps (ITE usage).
- **FIX** `tra-traffic-flow-parameter` / "Clearance": the old note defined clearance in terms of "gap" (circular). It now reads: spacing minus vehicle length, rear bumper to front bumper.
- **FIX** `tra-signal-timing-term` / "Dilemma zone": the old note described only the Type I zone, yet the existing alias "option zone" names the Type II zone. The note now covers both types, and alias "indecision zone" was added.
- **FIX** `tra-curve-element` / "Spiral curve": the old note said the radius changes linearly with length; it is the curvature (1/R) that does.
- **FIX** `tra-roundabout-feature` / "Fastest path": removed alias "R1 radius". R1 is one radius of the fastest path, not the path itself.
- **FIX** `tra-roundabout-feature` / "Circulating speed": renamed to "Circulating path radius". R2 is a radius, not a speed. Aliases are now R2, R2 radius, circulating speed and circulating radius, and the note was revised.
- **FIX** `tra-roundabout-feature` / "Entry path radius": added as tier 4 (aliases R1, R1 radius) to complete the NCHRP 672 R1 to R5 set.
- **FIX** `tra-airport-airside` / "PAPI": removed alias "VASI", which is a different (older) visual glide slope indicator.
- **FIX** `tra-airport-airside` / "VASI": added as tier 3 with a note, so a player who types VASI still scores.
- **CUT** `tra-railroad-track-component` / "Catenary": overhead electrification, not part of the track structure the prompt asks for.

Checked and kept, with no change:
- MUTCD 11th edition (Dec 2023, effective Jan 18, 2024): it incorporates the RRFB (Chapter 4L), green colored pavement for bike lanes and red colored pavement for transit lanes, so those notes are accurate.
- ICAO ACR-PCR replaced ACN-PCN on 28 Nov 2024, so the "PCN" note is accurate.
- Tarmac patented by Edgar Purnell Hooley in 1902.
- Green Book values: 3.5 ft driver eye; 2.0 ft (SSD) and 3.5 ft (PSD) object heights; 11.2 ft/s² deceleration; 10-mph critical grade-length criterion.
- BPR function 0.15 and power 4.
- HCM 7 follower density versus older PTSF and ATS.
- 1,500-ft ramp influence area; the 30th-highest-hour definition; AASHTO 93 S0 ≈ 0.45 for flexible pavements.

Allow-list proposals: none.

Not independently re-verified online, but standard textbook material left unchanged: interchange ramp-terminal spacings (TUDI 200–400 ft) and PCI distress names (ASTM D6433).

Sources checked:
- Federal Register Vol. 88 No. 242 (Dec 19, 2023), MUTCD 11th edition final rule: govinfo.gov/content/pkg/FR-2023-12-19/html/2023-27178.htm
- FHWA MUTCD interim approvals summary (IA-14 green, IA-22 red, IA-11/IA-21 RRFB incorporated into the 11th edition), via search results; mutcd.fhwa.dot.gov itself was not reachable from this session.
- California MUTCD 2026, Chapter 4L (RRFB text adapted from the 11th edition): dot.ca.gov
- AASHTO *Guidelines for Geometric Design of Low-Volume Roads*, 2nd ed. (2019), scope ADT ≤ 2,000: aashtojournal.transportation.org; NYSDOT HDM Ch. 4
- en.wikipedia.org/wiki/ACR-PCR_method; ICAO SAM ACR/PCR page (28 Nov 2024 applicability)
- en.wikipedia.org/wiki/Tarmacadam (Hooley, 1902)
