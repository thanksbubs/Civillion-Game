# Environmental: answer-gap fill report

File: /home/user/civillion-game/content/topics/environmental.json
Final state: 20 prompts, 1080 answers (731 before). validate: 0 errors, 0 warnings. sweep: 0 FLAGGED.

## Method and justification
For each prompt I typed 25–40+ likely player inputs into the real matcher (compilePrompt/match). The new answers below are inputs that missed or matched the wrong answer. Each is a standard term from environmental engineering texts or FE/PE environmental practice (Metcalf & Eddy-style unit processes, Safe Drinking Water Act / Clean Water Act vocabulary, and so on). Tiers follow the prompt's existing scale: T0–T1 for what nearly every player types, T2–T3 for common practitioner terms, T4–T5 for deep cuts. No existing answer was removed, retiered or renamed, and no existing alias was removed (checked by diffing against HEAD).

Wrong matches fixed by adding exact forms:
- "chlorine" was matching Chloride.
- "nitrite" was matching Nitrate.
- "iron salts" was matching Salt.
- Total solids and Nitrite were added as their own answers.

## Removed for the common-word sweep (allow-list candidates for the coordinator)
- env-landfill: I renamed my own "Food waste" answer to **Food scraps** (aliases: organics, organic waste) because "food" was flagged. If "food" is allow-listed here, the name could go back to "Food waste".
- I removed my own aliases "young sludge" and "dark sludge" (sweep: young, dark).

## Left out on purpose (accuracy)
- Anaerobic digestion as a *liquid-stream* wastewater unit. It is a solids process, so it stays under biosolids only.
- Executive Order 12898 (environmental justice), because it was revoked in 2025.

## Existing answers that look questionable (not changed)
- env-water-distribution-component: typing "branch" partially matches **Hydrant lateral** (T5), and "vault" matches **Meter pit** (T5). Both are loose matches.
- "coagulant" matches **Polymer**, though polymers are usually coagulant aids or flocculants. Worth a look.
- "nitrogenous BOD" partially matches **BOD** (T1), so a player gets T1 credit for what is really NBOD/CBOD territory.

## Prompts well over 60 answers
- env-landfill: 88
- Membrane: 74
- Environmental law: 75
- Water quality parameter: 66
- Hardness: 61
The coordinator may want to cap these.

## Facts verified online
None for this topic. Everything added is textbook terminology with no code or numeric claims. The one note I added (CEQA: "California's state counterpart to NEPA") is common knowledge but was not checked against an allowed host.

## Per-prompt changes

### env-water-distribution-component — Name a component of a municipal water distribution system (40 → 46)

Answers added:
- T2 **Pipe fittings** (aliases: fittings, tee, elbow, bend, reducer, coupling)
- T3 **Pipe joint** (aliases: mechanical joint, push-on joint, joints)
- T4 **Pressure sustaining valve** (aliases: PSV)
- T4 **Pressure relief valve** (aliases: relief valve)
- T4 **Advanced metering infrastructure** (aliases: AMI, AMR, automated meter reading, smart meter)
- T5 **District metered area** (aliases: DMA)

Aliases added to existing answers:
- Water main: ductile iron pipe, ductile iron main, cast iron main, distribution main
- Pressure reducing valve: PRVs
- Backflow preventer: RPZ valve, backflow prevention
- Air release valve: air vac, air/vac valve, air relief valve
- Sampling station: sample tap, sampling tap

### env-drinking-water-treatment-process — Name a drinking water treatment process (40 → 44)

Answers added:
- T2 **Boiling** (aliases: boil water, boiling water)
- T3 **Presedimentation** (aliases: presed, presettling, grit removal)
- T4 **Solids contact clarification** (aliases: solids contact clarifier, upflow clarifier, sludge blanket clarifier, upflow solids contact clarifier)
- T4 **Residuals handling** (aliases: residuals treatment, residuals management, sludge dewatering, sludge thickening, sludge handling)

Aliases added to existing answers:
- Filtration: dual media filtration, multimedia filtration, granular media filtration
- Sedimentation: clarifier
- Coagulation: coag, rapid mixing, flash mixing
- Activated carbon adsorption: GAC filter, GAC contactor
- Corrosion control: stabilization, remineralization, pH correction, phosphate addition, orthophosphate addition
- Air stripping: degasification, decarbonation
- Pre-oxidation: oxidation, permanganate oxidation
- Tube settlers: lamella clarifier, inclined plate clarifier

### env-water-quality-parameter — Name a water quality parameter you could measure (40 → 66)

Answers added:
- T2 **Total solids** (aliases: TS)
- T2 **Heavy metals** (aliases: metals, trace metals)
- T2 **Iron** (aliases: Fe)
- T3 **Nitrite** (aliases: NO2, nitrite nitrogen)
- T3 **Carbonaceous BOD** (aliases: CBOD, CBOD5, carbonaceous biochemical oxygen demand)
- T3 **Manganese** (aliases: Mn)
- T3 **Copper** (aliases: Cu)
- T3 **Sulfate** (aliases: SO4, sulphate)
- T3 **Sodium** (aliases: Na)
- T3 **Calcium** (aliases: Ca)
- T3 **Magnesium** (aliases: Mg)
- T3 **Taste** (aliases: taste and odor, flavor)
- T3 **Algae** (aliases: algal count, algae count)
- T3 **PFAS** (aliases: PFOA, PFOS, forever chemicals, per- and polyfluoroalkyl substances)
- T3 **Pesticides** (aliases: herbicides, atrazine)
- T3 **Total trihalomethanes** (aliases: TTHM, TTHMs, trihalomethanes, THMs)
- T3 **Enterococci** (aliases: enterococcus, fecal streptococci)
- T4 **Mercury** (aliases: Hg)
- T4 **Radionuclides** (aliases: gross alpha, radioactivity, radium, uranium, radon)
- T4 **Haloacetic acids** (aliases: HAA5, HAAs)
- T4 **Dissolved organic carbon** (aliases: DOC)
- T4 **Silica** (aliases: SiO2)
- T4 **Bromide**
- T4 **Cyanide**
- T4 **Hydrogen sulfide** (aliases: H2S, sulfide)
- T5 **Langelier saturation index** (aliases: LSI, Langelier index)

Aliases added to existing answers:
- Chlorine residual: chlorine
- Coliform bacteria: fecal bacteria, fecal indicator bacteria
- Color: colour
- Odor: odour
- Secchi depth: transparency, water clarity, clarity
- Total nitrogen: nitrogen

### env-air-pollutant — Name an air pollutant (36 → 49)

Answers added:
- T1 **Greenhouse gases** (aliases: GHG, GHGs, greenhouse gas)
- T1 **Smoke** (aliases: wildfire smoke)
- T2 **Hydrocarbons** (aliases: HC, unburned hydrocarbons)
- T3 **Toluene**
- T4 **Xylene**
- T4 **Hydrogen fluoride** (aliases: HF, hydrofluoric acid)
- T4 **Chlorine** (aliases: Cl2, chlorine gas)
- T4 **Cadmium** (aliases: Cd)
- T4 **Hexavalent chromium** (aliases: chromium, chromium VI, Cr(VI), chrome 6)
- T4 **Perchloroethylene** (aliases: perc, PCE, tetrachloroethylene)
- T4 **Trichloroethylene** (aliases: TCE)
- T4 **Halons**
- T4 **Arsenic** (aliases: arsenic compounds)

Aliases added to existing answers:
- Particulate matter: dust, fly ash
- Nitrogen dioxide: nitric oxide
- Chlorofluorocarbons: CFC, ozone depleting substances, ODS
- Hydrofluorocarbons: fluorinated gases, F-gases

### env-sanitary-sewer-component — Name a component of a sanitary sewer collection system (35 → 46)

Answers added:
- T3 **Manhole invert** (aliases: invert, manhole channel, invert channel, flow channel)
- T3 **Manhole base** (aliases: base section, manhole base slab)
- T3 **Manhole riser** (aliases: manhole barrel, riser section, barrel section, riser)
- T3 **Pipe joint** (aliases: joints, gasket, bell and spigot joint)
- T3 **Check valve** (aliases: swing check valve)
- T3 **Gate valve**
- T3 **Level controls** (aliases: float switch, floats, level sensor, level transducer)
- T3 **Standby generator** (aliases: backup generator, emergency generator, generator)
- T3 **Pump control panel** (aliases: control panel)
- T4 **Plug valve** (aliases: eccentric plug valve)
- T4 **SCADA** (aliases: telemetry, supervisory control and data acquisition)

Aliases added to existing answers:
- Lateral: service connection
- Sewage pump: pump
- Wye fitting: tee, sanitary tee
- Manhole cone: cone
- Odor control unit: odor control
- Junction chamber: junction box

### env-wastewater-treatment-process — Name a liquid-stream unit or process at a municipal wastewater treatment plant (38 → 57)

Answers added:
- T1 **Preliminary treatment** (aliases: headworks, preliminaries)
- T2 **Nitrification** (aliases: nitrifying)
- T2 **Denitrification** (aliases: denite)
- T2 **Biological nutrient removal** (aliases: BNR, nutrient removal)
- T2 **Influent pump station** (aliases: influent pumping, raw sewage pumping, lift station)
- T3 **Chemical phosphorus removal** (aliases: phosphorus removal, chemical precipitation, P removal)
- T3 **Anoxic zone** (aliases: anoxic tank, anoxic basin)
- T3 **Selector** (aliases: anaerobic selector, aerobic selector, anoxic selector)
- T3 **Scum removal** (aliases: skimming, scum skimmer, skimmer)
- T3 **Flow measurement** (aliases: Parshall flume, flow meter, flume)
- T3 **Coagulation and flocculation** (aliases: coagulation, flocculation, chemical coagulation)
- T3 **Outfall** (aliases: effluent outfall, outfall diffuser)
- T4 **Ozonation** (aliases: ozone, ozone disinfection)
- T4 **Reverse osmosis** (aliases: RO)
- T4 **Activated carbon adsorption** (aliases: carbon adsorption, GAC, activated carbon)
- T4 **Denitrification filter** (aliases: denite filter, denitrifying filter)
- T4 **pH adjustment** (aliases: neutralization, alkalinity addition, pH control)
- T4 **Bardenpho** (aliases: five-stage Bardenpho, four-stage Bardenpho, 5-stage Bardenpho, 4-stage Bardenpho)
- T4 **A2O process** (aliases: A2O, A2/O, anaerobic-anoxic-oxic)

Aliases added to existing answers:
- Activated sludge: aeration
- Grit chamber: degritting
- Disinfection: chlorine contact chamber
- Lagoon: facultative pond, polishing pond, maturation pond
- Tertiary filtration: sand filtration, sand filter, deep bed filter, granular media filtration

### env-activated-sludge-parameter — Name an activated sludge design or operating parameter (34 → 49)

Answers added:
- T2 **Temperature** (aliases: temp, mixed liquor temperature)
- T2 **pH**
- T2 **Aeration tank volume** (aliases: aeration volume, tank volume, reactor volume, aeration basin volume)
- T3 **Alkalinity**
- T3 **Substrate concentration** (aliases: S, S0, So, influent BOD, effluent BOD, soluble BOD)
- T3 **Nutrient ratio** (aliases: BOD:N:P, 100:5:1, C:N:P, nutrients, nutrient requirement)
- T3 **Ammonia** (aliases: NH3, ammonia-N, ammonium)
- T3 **Nitrate** (aliases: NO3, nitrate-N)
- T3 **Air flow rate** (aliases: airflow, aeration rate, blower airflow, scfm)
- T3 **Weir loading rate** (aliases: WLR, weir overflow rate)
- T4 **Oxygen transfer rate** (aliases: OTR, SOTR, standard oxygen transfer rate)
- T4 **Internal recycle ratio** (aliases: internal recycle, IMLR, IR, mixed liquor recycle, nitrate recycle)
- T4 **Nitrification rate** (aliases: AUR, ammonia uptake rate, specific nitrification rate)
- T4 **VSS/TSS ratio** (aliases: volatile fraction, MLVSS/MLSS, VSS/TSS, percent volatile)
- T5 **Specific denitrification rate** (aliases: SDNR)

Aliases added to existing answers:
- Food-to-microorganism ratio: food to mass ratio
- Return activated sludge: Xr, Qr, recycle flow, return sludge concentration
- Waste activated sludge: Qw, wasting flow
- Mixed liquor volatile suspended solids: X, biomass concentration
- Settled sludge volume: settleability, SV30, 30-minute settleability
- Yield coefficient: yield
- Half-saturation constant: Monod constant
- Surface overflow rate: surface loading rate

### env-treatment-chemical — Name a chemical added in water or wastewater treatment, other than a disinfectant (37 → 46)

Answers added:
- T2 **Salt** (aliases: sodium chloride, NaCl, brine)
- T2 **Ammonia** (aliases: anhydrous ammonia, aqua ammonia, ammonium sulfate, NH3)
- T3 **Hydrochloric acid** (aliases: HCl, muriatic acid)
- T4 **Calcite** (aliases: limestone, calcium carbonate, calcite contactor)
- T4 **Citric acid**
- T4 **Defoamer** (aliases: antifoam, antifoaming agent)
- T4 **Supplemental carbon** (aliases: carbon source, external carbon source, sugar, molasses, ethanol)
- T4 **Sodium sulfite**
- T5 **Ascorbic acid** (aliases: vitamin C, sodium ascorbate)

Aliases added to existing answers:
- Alum: aluminum salts
- Ferric chloride: iron salts
- Polymer: poly
- Orthophosphate: phosphate, phosphate inhibitor
- Sodium bisulfite: SBS
- Sodium bicarbonate: bicarb

### env-disinfectant-dbp — Name a disinfectant or a disinfection byproduct (DBP) (34 → 43)

Answers added:
- T3 **Heat** (aliases: boiling, pasteurization, thermal disinfection)
- T3 **Iodine**
- T3 **Bromine**
- T4 **Hydrogen peroxide** (aliases: H2O2, peroxide)
- T4 **Dichloramine** (aliases: NHCl2)
- T5 **Trichloramine** (aliases: nitrogen trichloride, NCl3)
- T5 **Halonitromethanes** (aliases: HNMs)
- T5 **Haloacetaldehydes** (aliases: HALs)
- T5 **MX** (aliases: mutagen X)

Aliases added to existing answers:
- Trihalomethanes: THM
- Haloacetonitriles: dichloroacetonitrile, dibromoacetonitrile

### env-environmental-law-regulation — Name a US environmental law, regulation, permit, or required plan or study (40 → 75)

Answers added:
- T2 **Water quality standards** (aliases: WQS)
- T2 **Phase I ESA** (aliases: Phase I environmental site assessment, Phase I, Phase 1 ESA)
- T2 **Erosion and sediment control plan** (aliases: ESC plan, E&S plan, erosion control plan)
- T3 **FONSI** (aliases: finding of no significant impact)
- T3 **Categorical exclusion** (aliases: CATEX)
- T3 **Title V permit** (aliases: Title V, Title V operating permit, Part 70 permit)
- T3 **Section 401 certification** (aliases: Section 401, 401 certification, water quality certification)
- T3 **303(d) list** (aliases: Section 303(d), 303(d), impaired waters list)
- T3 **WOTUS** (aliases: waters of the United States, WOTUS rule)
- T3 **National Historic Preservation Act** (aliases: NHPA, Section 106, Section 106 review)
- T3 **Phase II ESA** (aliases: Phase II environmental site assessment, Phase II, Phase 2 ESA)
- T3 **MCLG** (aliases: maximum contaminant level goal)
- T3 **National Priorities List** (aliases: NPL)
- T3 **Consumer confidence report** (aliases: CCR, CCR rule)
- T3 **Stormwater management plan** (aliases: SWMP, stormwater management program)
- T3 **Wetland delineation**
- T4 **Secondary drinking water standards** (aliases: SMCL, secondary MCL, secondary standards)
- T4 **PFAS drinking water rule** (aliases: PFAS rule, PFAS MCL, PFAS NPDWR)
- T4 **UCMR** (aliases: unregulated contaminant monitoring rule)
- T4 **Antidegradation policy** (aliases: antidegradation)
- T4 **Record of Decision** (aliases: ROD)
- T4 **RI/FS** (aliases: remedial investigation, feasibility study, remedial investigation/feasibility study)
- T4 **Risk Management Plan** (aliases: RMP, Section 112(r))
- T4 **Notice of intent** (aliases: NOI)
- T4 **Biological assessment** (aliases: Section 7 consultation, biological opinion)
- T4 **Section 4(f)** (aliases: 4(f))
- T4 **Brownfields Act** (aliases: Brownfields)
- T4 **Coastal Zone Management Act** (aliases: CZMA)
- T4 **Marine Mammal Protection Act** (aliases: MMPA)
- T4 **Migratory Bird Treaty Act** (aliases: MBTA)
- T4 **CEQA** (aliases: California Environmental Quality Act) — note: California's state counterpart to NEPA
- T5 **Wild and Scenic Rivers Act**
- T5 **Fish and Wildlife Coordination Act** (aliases: FWCA)
- T5 **Farmland Protection Policy Act** (aliases: FPPA)
- T5 **Noise Control Act**

Aliases added to existing answers:
- NPDES: Section 402
- Maximum contaminant level: MCLs
- SWPPP: SWPP
- Disinfection Byproducts Rule: DBPR

### env-pathogen-indicator — Name a waterborne pathogen or a microbial indicator of water quality (33 → 46)

Answers added:
- T2 **Enteric viruses** (aliases: viruses, virus, enteric virus)
- T2 **Protozoa** (aliases: protozoan, protozoan cysts)
- T3 **Cyanobacteria** (aliases: blue-green algae, cyanotoxins, microcystin, harmful algal bloom, HABs)
- T4 **Klebsiella** — note: A coliform genus
- T4 **Enterobacter** — note: A coliform genus
- T4 **Aeromonas** (aliases: Aeromonas hydrophila)
- T4 **Helicobacter pylori** (aliases: H. pylori)
- T4 **Leptospira** (aliases: leptospirosis)
- T4 **Schistosoma** (aliases: schistosomiasis, bilharzia)
- T4 **Guinea worm** (aliases: Dracunculus, Dracunculus medinensis, dracunculiasis)
- T5 **Citrobacter** — note: A coliform genus
- T5 **Sapovirus**
- T5 **Microsporidia**

Aliases added to existing answers:
- Norovirus: calicivirus
- Enterococci: fecal streptococci
- Hepatitis A virus: hep A
- Helminths: worms, parasitic worms

### env-bod-do-sag-term — Name a term from BOD testing or a stream dissolved oxygen sag analysis (34 → 50)

Answers added:
- T2 **Incubation** (aliases: incubation period, incubator, 20 degrees C, five-day incubation)
- T2 **BOD exerted** (aliases: BODt, yt, BOD at time t)
- T2 **BOD remaining** (aliases: Lt, remaining BOD)
- T2 **DO depletion** (aliases: depletion, oxygen depletion)
- T2 **Initial DO** (aliases: DOi, D1, initial dissolved oxygen)
- T2 **Final DO** (aliases: DOf, D2, final dissolved oxygen)
- T2 **Stream velocity** (aliases: velocity, river velocity)
- T2 **Travel time** (aliases: time of travel)
- T2 **Stream flow** (aliases: river flow, Qr)
- T2 **Wastewater flow** (aliases: Qw, effluent flow)
- T3 **Anaerobic conditions** (aliases: anaerobic, anoxic, septic conditions)
- T3 **Winkler method** (aliases: Winkler, Winkler titration, iodometric method)
- T3 **DO probe** (aliases: DO meter, membrane electrode, luminescent DO probe, LDO)
- T4 **Photosynthesis** (aliases: algal photosynthesis, algae)
- T4 **Respiration** (aliases: algal respiration)
- T4 **Dilution water blank** (aliases: blank, seed blank)

Aliases added to existing answers:
- Critical point: xc
- Saturation DO: saturation concentration
- Temperature correction: 1.047, 1.024, temperature

### env-water-chemistry-hardness — Name a term from water hardness, alkalinity or water softening (38 → 61)

Answers added:
- T1 **Calcium carbonate** (aliases: CaCO3)
- T1 **Lime** (aliases: Ca(OH)2, quicklime, CaO, slaked lime, hydrated lime, calcium hydroxide)
- T1 **Soda ash** (aliases: sodium carbonate, Na2CO3)
- T1 **Hard water**
- T2 **Soft water** (aliases: softened water)
- T2 **Carbon dioxide** (aliases: CO2)
- T3 **Softening sludge** (aliases: lime sludge, sludge)
- T3 **Precipitative softening** (aliases: precipitation softening, chemical precipitation, precipitation)
- T3 **Lime dose** (aliases: lime requirement, lime demand, soda ash dose, soda ash requirement)
- T3 **Magnesium hydroxide** (aliases: Mg(OH)2)
- T3 **Titration endpoint** (aliases: endpoint, equivalence point)
- T3 **Acidity**
- T3 **Corrosivity** (aliases: corrosive water, aggressive water)
- T3 **Sodium** (aliases: Na)
- T3 **Sulfate** (aliases: SO4, sulphate)
- T3 **Chloride** (aliases: Cl)
- T3 **Total dissolved solids** (aliases: TDS)
- T4 **Iron** (aliases: Fe) — note: Divalent iron counts toward hardness
- T4 **Manganese** (aliases: Mn) — note: Divalent manganese counts toward hardness
- T4 **Nanofiltration** (aliases: NF, membrane softening)
- T4 **Acid dissociation constant** (aliases: pKa, pK1, pK2, Ka)
- T4 **Solubility product** (aliases: Ksp)
- T5 **Strontium** (aliases: Sr) — note: A divalent cation that counts toward hardness

Aliases added to existing answers:
- Alkalinity: buffer capacity, buffering capacity, acid neutralizing capacity, ANC, buffer

### env-landfill-solid-waste — Name a part of a sanitary landfill or a solid waste management term (40 → 88)

Answers added:
- T1 **Compaction** (aliases: waste compaction, compacting)
- T1 **Reuse**
- T1 **Reduce, reuse, recycle** (aliases: 3 Rs, three Rs)
- T2 **Geotextile** (aliases: filter fabric)
- T2 **Drainage layer** (aliases: geonet, geocomposite, drainage geocomposite, leachate drainage layer)
- T2 **Gas collection system** (aliases: GCCS, gas collection and control system, LFG collection system)
- T2 **Landfill compactor** (aliases: compactor, sheepsfoot compactor)
- T2 **Construction and demolition waste** (aliases: C&D waste, C&D, C&D debris, demolition debris, C&D landfill)
- T2 **Yard waste** (aliases: green waste)
- T2 **Food scraps** (aliases: organics, organic waste)
- T2 **Curbside collection** (aliases: curbside pickup, curbside recycling, collection, waste collection)
- T2 **Waste generation rate** (aliases: generation rate, per capita generation, pounds per capita per day, lb/cap/day, lb per capita per day)
- T3 **Landfill closure** (aliases: closure, closure plan)
- T3 **Leachate sump** (aliases: sump, collection sump)
- T3 **Leachate treatment**
- T3 **Gas vents** (aliases: passive vents, vents, gas venting, passive gas vents)
- T3 **Landfill gas to energy** (aliases: LFGTE, LFG-to-energy, gas-to-energy)
- T3 **Waste density** (aliases: compaction density, in-place density, density)
- T3 **Intermediate cover**
- T3 **Perimeter berm** (aliases: berm, perimeter dike)
- T3 **Run-on and runoff control** (aliases: run-on control, runoff control, run-on, stormwater controls)
- T3 **Subgrade** (aliases: prepared subgrade)
- T3 **Barrier layer** (aliases: infiltration layer, hydraulic barrier layer)
- T3 **Vegetative layer** (aliases: erosion layer, topsoil, erosion control layer, vegetative cover)
- T3 **Waste composition** (aliases: waste characterization, waste characterization study)
- T3 **Household hazardous waste** (aliases: HHW)
- T3 **E-waste** (aliases: electronic waste)
- T3 **Waste hierarchy** (aliases: solid waste hierarchy, waste management hierarchy)
- T3 **Open dump** (aliases: dump, open dumping)
- T3 **Scale house** (aliases: scale, truck scale, gatehouse)
- T3 **Settlement** (aliases: differential settlement, waste settlement)
- T3 **Slope stability** (aliases: side slope stability, veneer stability)
- T3 **Moisture content**
- T3 **Tipping floor** (aliases: tip floor)
- T3 **Single-stream recycling** (aliases: single stream)
- T3 **Diversion rate** (aliases: recycling rate, waste diversion)
- T3 **Heating value** (aliases: BTU content, energy content, higher heating value, HHV, lower heating value)
- T3 **Anaerobic digestion**
- T4 **Leachate storage** (aliases: leachate pond, leachate tank, leachate lagoon)
- T4 **Gas blower** (aliases: blower, LFG blower)
- T4 **Condensate** (aliases: condensate knockout, condensate trap)
- T4 **Field capacity**
- T4 **Baler** (aliases: baling)
- T4 **Refuse-derived fuel** (aliases: RDF)
- T4 **Combustion ash** (aliases: bottom ash, fly ash, incinerator ash, ash)
- T4 **Pyrolysis**
- T4 **Gasification**
- T4 **Integrated solid waste management** (aliases: ISWM)

Aliases added to existing answers:
- Daily cover: cover soil
- Leachate collection system: leachate collection
- Geomembrane: HDPE
- Municipal solid waste: refuse, solid waste
- RCRA Subtitle D: 40 CFR 258, Part 258

### env-stormwater-pollutant — Name a pollutant commonly carried by urban stormwater runoff (33 → 42)

Answers added:
- T0 **Nutrients** (aliases: nutrient pollution, nutrient loading)
- T1 **Fuel** (aliases: gasoline, diesel, fuel spills)
- T2 **Automotive fluids** (aliases: hydraulic fluid, brake fluid, transmission fluid, vehicle fluids)
- T2 **Sewage** (aliases: sanitary sewage, illicit discharges, sewer overflows, septic leakage)
- T3 **Paint** (aliases: paint waste)
- T3 **Solvents** (aliases: degreasers)
- T3 **Concrete washout** (aliases: concrete wash water, cement)
- T3 **Ammonia** (aliases: NH3)
- T4 **Volatile organic compounds** (aliases: VOCs)

Aliases added to existing answers:
- Sediment: soil, dirt, sand, grit
- Trash: plastic, plastic bags, debris, cigarette butts
- Bacteria: viruses, virus
- Road salt: deicer, deicing chemicals
- Pet waste: dog poop, manure
- Organic matter: BOD
- Tire wear particles: rubber

### env-nutrient-removal — Name a nitrogen or phosphorus removal process or configuration (32 → 49)

Answers added:
- T1 **Anoxic zone** (aliases: anoxic, anoxic tank, anoxic selector)
- T2 **Anaerobic zone** (aliases: anaerobic selector, anaerobic tank)
- T2 **Internal recycle** (aliases: nitrate recycle, IR, IMLR, mixed liquor recycle)
- T2 **Supplemental carbon addition** (aliases: methanol addition, carbon addition, supplemental carbon, methanol, external carbon)
- T2 **Oxidation ditch** (aliases: Orbal, Carrousel)
- T2 **Sequencing batch reactor** (aliases: SBR)
- T3 **IFAS** (aliases: integrated fixed-film activated sludge)
- T3 **MBBR** (aliases: moving bed biofilm reactor, denitrifying MBBR)
- T3 **Constructed wetlands** (aliases: wetlands, treatment wetland)
- T3 **Tertiary filtration** (aliases: tertiary phosphorus removal, tertiary P removal)
- T3 **Fermentation** (aliases: primary sludge fermentation, fermenter, prefermenter, VFA generation)
- T3 **Cyclic aeration** (aliases: intermittent aeration)
- T4 **Aerobic granular sludge** (aliases: granular sludge, Nereda)
- T4 **Ballasted flocculation** (aliases: CoMag, BioMag, Actiflo)
- T4 **Land treatment** (aliases: spray irrigation, rapid infiltration, overland flow, land application)
- T5 **DEMON** (aliases: DEMON process)
- T5 **ANITA Mox**

Aliases added to existing answers:
- Chemical phosphorus removal: alum, ferric
- Enhanced biological phosphorus removal: luxury uptake
- Struvite recovery: nutrient recovery, phosphorus recovery, Ostara, Pearl process
- Nitrite shunt: nitritation, denitritation
- Sidestream treatment: side stream
- Ludzack-Ettinger: LE
- Selective ion exchange: zeolite

### env-activated-sludge-problem — Name an activated sludge settling or foaming problem, or a filament linked to one (32 → 39)

Answers added:
- T2 **High sludge blanket** (aliases: high blanket, rising blanket)
- T2 **Turbid effluent** (aliases: cloudy effluent, high effluent TSS)
- T3 **Low F/M bulking** (aliases: low F/M, low F:M)
- T4 **Low pH bulking** (aliases: low pH, fungal bulking, fungi)
- T5 **Skermania piniformis** (aliases: Skermania, pine tree-like organism, PTLO, Nocardia pinensis)
- T5 **Type 1863** (aliases: 1863)
- T5 **Type 0803** (aliases: 0803)

Aliases added to existing answers:
- Sludge bulking: high SVI, poor settling, poor settleability
- Rising sludge: denitrification
- Pin floc: over-oxidized sludge
- Nocardia foaming: actinomycetes, Mycolata
- Dispersed growth: deflocculation, floc breakup
- Septic sludge: black sludge
- Viscous bulking: polysaccharide, excess EPS, EPS
- Dark brown foam: dark foam, brown foam
- Gordonia amarae: GALO, Gordonia amarae-like organisms

### env-biosolids-treatment — Name a sludge or biosolids treatment process (38 → 56)

Answers added:
- T3 **Windrow composting** (aliases: windrow)
- T3 **Aerated static pile** (aliases: ASP, static pile)
- T3 **Sludge lagoon** (aliases: lagoon, anaerobic lagoon)
- T3 **Sludge blending** (aliases: blending)
- T3 **Biogas recovery** (aliases: biogas, CHP, cogeneration, combined heat and power)
- T4 **In-vessel composting**
- T4 **Fluidized bed incinerator** (aliases: FBI, fluidized bed combustion)
- T4 **Solar drying** (aliases: greenhouse drying, solar dryer)
- T4 **PFRP** (aliases: process to further reduce pathogens, Class A treatment, Class A)
- T4 **PSRP** (aliases: process to significantly reduce pathogens, Class B treatment, Class B)
- T4 **Vector attraction reduction** (aliases: VAR)
- T4 **Sludge grinding** (aliases: grinding, sludge grinder)
- T4 **Sludge degritting** (aliases: degritting, cyclone degritter)
- T4 **Sludge screening** (aliases: screening)
- T5 **Freeze-thaw conditioning** (aliases: freeze-thaw)
- T5 **Hydrothermal carbonization** (aliases: HTC)
- T5 **Ultrasonic treatment** (aliases: ultrasonication, sonication, ultrasonic)
- T5 **Electro-dewatering** (aliases: electrical dewatering, electro-osmotic dewatering)

Aliases added to existing answers:
- Anaerobic digestion: digestion
- Drying beds: air drying, drying
- DAF thickening: DAF
- Heat drying: dryer, sludge dryer, belt dryer, pelletizing, pellets
- Pyrolysis: biochar
- Supercritical water oxidation: supercritical

### env-remediation-technology — Name a soil or groundwater remediation technology (37 → 54)

Answers added:
- T2 **Activated carbon adsorption** (aliases: GAC, carbon adsorption, granular activated carbon, activated carbon)
- T3 **In situ thermal treatment** (aliases: ISTT, ISTR, in situ thermal, thermal remediation, thermal treatment)
- T3 **Incineration** (aliases: thermal destruction)
- T3 **Vertical barrier** (aliases: barrier wall, sheet pile wall, grout curtain)
- T3 **Interceptor trench** (aliases: collection trench, French drain, interception trench)
- T3 **Free product recovery** (aliases: LNAPL recovery, product recovery, product skimming, skimming, NAPL recovery, dual pump recovery)
- T3 **Sub-slab depressurization** (aliases: SSD, SSDS, vapor intrusion mitigation, vapor mitigation)
- T3 **Vapor barrier** (aliases: vapor membrane)
- T3 **Institutional controls** (aliases: land use controls, ICs, LUCs, deed restriction)
- T3 **Engineering controls**
- T3 **Advanced oxidation** (aliases: AOP, UV oxidation, UV/peroxide)
- T3 **Composting** (aliases: soil composting)
- T4 **Bioslurping**
- T4 **Enhanced aerobic bioremediation** (aliases: oxygen release compound, ORC, oxygen injection)
- T4 **Slurry-phase bioreactor** (aliases: bioreactor, slurry bioreactor)
- T4 **Solvent extraction** (aliases: chemical extraction)
- T5 **Environmental fracturing** (aliases: pneumatic fracturing, hydraulic fracturing, fracturing)

Aliases added to existing answers:
- Pump and treat: P&T, groundwater extraction, extraction wells, groundwater extraction and treatment
- Excavation: dig and dump, off-site disposal, landfill disposal
- Bioremediation: in situ bioremediation, ex situ bioremediation, biodegradation
- In situ chemical oxidation: permanganate injection, persulfate, Fenton's reagent, Fenton's, hydrogen peroxide, ozone sparging
- Multi-phase extraction: high vacuum extraction
- Enhanced reductive dechlorination: EVO, emulsified vegetable oil, molasses injection, lactate injection

### env-membrane-process-term — Name a membrane process, configuration or membrane treatment term (40 → 74)

Answers added:
- T1 **Desalination** (aliases: desal)
- T2 **Membrane module** (aliases: module, membrane element, element, cassette)
- T2 **Pretreatment** (aliases: membrane pretreatment)
- T2 **Pore size** (aliases: nominal pore size, absolute pore size)
- T3 **Salt passage**
- T3 **Pressure vessel** (aliases: membrane housing)
- T3 **Membrane train** (aliases: train, skid, rack)
- T3 **Array** (aliases: staging, stage, two-stage array)
- T3 **Cartridge filter** (aliases: cartridge filtration, prefilter)
- T3 **Antiscalant** (aliases: scale inhibitor)
- T3 **Air scour** (aliases: air scouring)
- T3 **Seawater RO** (aliases: SWRO, seawater reverse osmosis)
- T3 **Brackish water RO** (aliases: BWRO, brackish water reverse osmosis)
- T3 **Feed pressure** (aliases: feed, feed water, applied pressure)
- T3 **Net driving pressure** (aliases: NDP, net driving force)
- T3 **Size exclusion** (aliases: sieving, straining)
- T3 **Pressurized membrane** (aliases: pressure-driven, pressure-driven membrane)
- T4 **Tubular membrane** (aliases: tubular, tubular module)
- T4 **Plate-and-frame module** (aliases: plate and frame)
- T4 **Cake layer** (aliases: cake formation, filter cake)
- T4 **Membrane life** (aliases: membrane replacement, membrane lifespan)
- T4 **Relaxation** (aliases: membrane relaxation)
- T4 **Maintenance clean** (aliases: maintenance wash, enhanced flux maintenance, EFM, chemically enhanced backwash, CEB)
- T4 **Boron rejection** (aliases: boron)
- T4 **Solution-diffusion model** (aliases: solution diffusion)
- T4 **Hydrophobicity** (aliases: hydrophobic, hydrophilic, hydrophilicity)
- T4 **PVDF** (aliases: polyvinylidene fluoride)
- T4 **Polysulfone** (aliases: PSf, polyethersulfone, PES)
- T4 **Inside-out flow** (aliases: inside-out)
- T4 **Outside-in flow** (aliases: outside-in)
- T5 **Water permeability coefficient** (aliases: A value, A coefficient, water permeability)
- T5 **Salt permeability coefficient** (aliases: B value, B coefficient, salt permeability)
- T5 **Donnan exclusion** (aliases: charge repulsion, Donnan effect)
- T5 **Bubble point test** (aliases: bubble point)

Aliases added to existing answers:
- Clean-in-place: recovery clean
