# Dossier: Phytoremediation – the process itself, and what the field record shows
Compiled: 2026-11-27
Research question: phytoremediation with a useful yield – the base layer: taxonomy, organics vs metals, field-scale record, timescales, where it works, and whether it leaves the ecosystem better

## 1. Summary

- **The word covers mechanisms that do opposite things to the contaminant.** Of the seven GRO mechanisms in the GREENLAND guide, only two destroy anything (phyto-/rhizodegradation, and only for organics). Phytoextraction and rhizofiltration *move* the contaminant from soil/water into a plant that must then be disposed of; phytostabilisation, phytoexclusion and in-situ immobilisation remove *nothing*; phytovolatilisation moves it to the air. Metals cannot be destroyed under any mechanism. This is routinely blurred and is the sharpest thing this dossier can give the wiki (section 3a).
- **The field record is much thinner than the enthusiasm.** EPA's 2005 status report compiled 79 field-scale projects in the US. Only **31** reported any change in contaminant concentration (26 down, 5 unchanged); only **29** were full-scale; five reported hydraulic control; EPA says it could not fully describe the concentrations achieved for *any* contaminant class. That is the only audited count found. The GREENLAND "48 full-scale sites (ITRC, 2007)" figure could not be traced to a source I could open.
- **The CLU-IN project-profiles database still exists** (page last updated 7 Oct 2025) but its own text still says "180 projects as of August 2011", and the search form carries a separate "last updated 30 May 2018" stamp. It is a live but static database, not a growing one. I could not obtain a count of profiles that report a measured soil concentration.
- **The headline poplar result is weaker than it is cited.** The EPA/USGS Carswell (Fort Worth) cottonwood demonstration set targets of 30% then 50% reduction in TCE mass flux; it measured about 11% at the peak of the third growing season, and "no hydraulic control" through the third dormant season. Concentrations fell across the site, but upgradient wells fell too, so natural attenuation cannot be excluded (section 4).
- **Timescale arithmetic (mine):** for a realistic Zn-contaminated topsoil, the published annual removals of 3.7–20 kg Zn/ha/yr by *Thlaspi caerulescens* give **26 to 141 years** to take 200 mg/kg off a 20 cm layer. Cd is the exception: 14–60 years by my case, and the Swiss authors' own estimate of <10 years for their (lightly contaminated) soils. Willow at plausible Cd concentrations is of the order of 150 years in my worked case. "Decades to centuries" holds for Zn, Pb and heavy loads; for moderate Cd it is closer to "years to decades".
- **PFAS phytoremediation is a live hype claim and the measured evidence is thin to the point of absence.** The only field trial I could read (hemp, Loring AFB, Maine, one season, 7.2 m² plots) removed about 0.2% (drainage) to 2% (berm) of the soil PFAS in the root zone and saw no statistically significant soil decrease; the authors say it "does not currently offer a comprehensive solution". A published model (Evangelou & Robinson 2022) puts the time to *halve* soil PFOS at ~65 years of willow coppice. A "50% in two years, Lombardy" claim that circulates could not be found at source: **[UNSUPPORTED]**.
- **Regenerative test:** measured outcomes on soil biology/carbon/biodiversity at phytomanaged sites are few. The best measured one (Pierrelaye, Paris, 7 years, poplar) found soil organic carbon *not significantly different from the starting value* – the paper's text says "increase" but its table does not show one; the unplanted plot lost ~43%. Palmerton (Pennsylvania) is a genuine, decades-long ecological recovery but it is phytostabilisation: the metals are still in the soil.
- **Fit with Regenerative end of life:** phytoremediation is not an artefact's end of life and fits none of the five modes cleanly. Its yield chain is in fact an *inversion* of Mode 1 (the biomass cannot be returned to soil if it holds the metal). See section 3c.

## 2. Proposed pages

1. **Concepts / "Phytoremediation"** (hub, `type: concept`). The taxonomy, with a column "what happens to the contaminant" and the metal-vs-organic split, the GRO definition and the verification gap. Honest limit: the mechanisms are well-described; the field outcomes are sparse; most evidence is for organics and for hydraulic effects, least for metals removal at scale.
2. **Concepts / "Phytoremediation field record"** (`type: concept`). The audit: EPA 2005's 79 projects, 31 with measured concentration change, 29 full-scale; the CLU-IN database status; the ITRC 2001 admission of "few full-scale applications"; the dead/static resources. This is the page that makes the hub's claims checkable. Limit: the only audited count is from 2004 data.
3. **Concepts / "Phytoextraction timescales"** (`type: concept`) – or fold into page 1 if the wiki prefers fewer pages. The mass-balance arithmetic of section 5, with kg/ha, years, and the Zn/Cd/Pb split. Limit: depends on assumed soil depth and bulk density; the annual-removal inputs are from two field papers read at abstract level.
4. **Concepts / "PFAS and plants"** (`type: concept`, short). Only worth writing because the claim is loud and the answer is "not yet". Hemp trial numbers, the 65-year model, the unsourced Lombardy claim, and the biomass-disposal problem (PFAS is not destroyed by harvesting). Limit: field evidence is one short trial.
5. **Projects / "Carswell cottonwood demonstration"** (Fort Worth, TX). The best-documented poplar-containment site, which missed its own targets. Honest limit: report is 2005; later status not found.
6. **Projects / "Palmerton Zinc Pile revegetation"**. A named site with 30+ years of record, the best stabilisation case here and the clearest "nothing removed" case. Limit: the EPA case study is a government summary; soil-metal change over time not located.
7. **Should NOT be written as standalone pages:** "Chernobyl sunflowers" (the pond rhizofiltration result is real but I could only reach secondary accounts; the Fukushima sunflower failure is better as a two-line note in the hub, and only after the MAFF report is read); "Piketon poplar failure" (one unsourced local news line – see section 4). Do not write an "ITRC 48 sites" claim into any page until traced.

## 3. The yield question

### 3a. Does the mechanism remove anything? (the sharp version)

Reconstructed from GREENLAND Table 1 (see note on reconstruction below), plus the hydraulic-control application that EPA lists but the GRO table does not.

| Mechanism | Works on | What happens to the contaminant | Net removed from the site? | Yield-relevant? |
|---|---|---|---|---|
| Phytoextraction | metals (and in principle organics) | Moved from soil into harvestable shoots | Moved, not destroyed; becomes a contaminated biomass that has to be smelted, incinerated, landfilled or similar (Sas-Nowosielska et al. 2004 call disposal "an unsolved problem") | Yes: biomass, ash, sometimes recoverable metal (see agromining dossier) |
| Phytodegradation / phytotransformation | organics only | Taken up and transformed in the plant | Destroyed in principle; intermediates and tissue accumulation may remain (Carswell found TCE and daughters in tree tissue) | Little |
| Rhizodegradation | organics only | Root-zone microbes degrade it | Destroyed; but planted-vs-unplanted differences are often modest (section 4) | Biomass is incidental |
| Rhizofiltration | metals, radionuclides in water | Roots adsorb/absorb from water | Moved to root mass; roots must be harvested and disposed of | Not a yield |
| Phytostabilisation (aided) | metals, metalloids | Bioavailability reduced; erosion/leaching cut; cover established | **Nothing removed.** Total soil concentration unchanged | Biomass possible (willow, energy crops) but the point is the cover |
| In situ immobilisation / phytoexclusion | metals | Amendment binds metal; excluder plants avoid uptake | **Nothing removed**; GREENLAND itself notes stabilisation is perceived as reversible if pH/Eh/cover change | Crop possible (non-food) |
| Phytovolatilisation | volatile organics, Hg, Se | Transpired to the atmosphere | Moved to the air; GREENLAND's own definition says "disperse"; not destroyed | None |
| Hydraulic control (EPA term; not in GREENLAND Table 1) | groundwater plumes | Trees draw down the water table, limiting plume movement | Contains; destroys only if combined with degradation | None |

**How I reconstructed GREENLAND Table 1.** The text extract (`scratchpad/phyto/txt/greenland.txt`) interleaves the two columns: the seven mechanism names appear first as a block (Phytoextraction; Phytodegradation/phytotransformation; Rhizodegradation; Rhizofiltration; Phytostabilisation; Phytovolatilisation; In situ immobilisation/phytoexclusion) and the seven definitions follow as a second block, in the same order. I paired them by order and checked each against the plain meaning of the definition (e.g. the one beginning "The removal of pollutants from aqueous sources by plant roots" is rhizofiltration; the one beginning "Use of plants to remove pollutants from the growth matrix, transform them and disperse them" is phytovolatilisation). The pairing is confident, but it is my reconstruction, not a clean read. Note that the guide's own phytoextraction definition covers "metal(loid)s or organics" and the first definition in the extract (phytodegradation) actually mixes "uptake, store and degrade" – "store" is not destruction.

**GRO** (Gentle Remediation Options) in the guide is defined by *outcome for the soil*: "net gain (or at least no gross reduction) in soil functionality as well as risk management". That is a definition of what the approach hopes to deliver, not of a measured result. The guide itself says phytoextraction "has poor acceptance… because contaminant removal may take decades" and that stabilisation is accepted less because "source removal does not take place".

### 3b. Where harvested/yield cases stand (base layer only; yield clusters are covered elsewhere)

| Case | 1. Anything harvested, scale, period? | 2. Where did it go? | 3. Could a designer specify it today? | 4. Still running? |
|---|---|---|---|---|
| Carswell cottonwood (TX) | Trees planted 1996, two plantations; no commercial harvest; research tissue sampling | No harvest stream | No | EPA report (Nov 2005) says "1996 to present (expected completion 2006)"; later status not found |
| Murdock, NE (carbon tetrachloride) | ~2,000 trees on 4.5 acres planted 2005 (from search summaries – not opened at source) | n/a | No | Not confirmed |
| Palmerton, PA | 850 acres revegetated 1991–98; ~1,300 acres by mid-2006; native warm-season grasses | Not harvested; stays as prairie | No | EPA case study Feb 2011 says maintained >10 years at >70% cover and managed with Lehigh Gap Nature Center; later status not checked |
| Pierrelaye, FR (Phytopop) | 5 ha trial planted April 2007; 14 poplar cultivars; biomass 12–16 t DW/ha/yr reported as a side note | Not stated in the paper I read | No; biomass use left to separate paper | Sampled after 7 years (2014); current status not found |
| Loring AFB hemp (ME) | 7.2 m² plots; one season 2022; ~18 kg + ~7 kg biomass | Lab hydrothermal liquefaction of 0.5 g subsamples; no fuel yield reported | No | One-season trial |
| Wheal Jane (Cornwall) pilot passive/wetland | 1994 pilot treating ~2% of flow | n/a | No | Active lime plant commissioned 2000 "continues to operate today" (gov.uk); the pilot is not described as operating |

**Commentary.** Almost none of the base-layer projects have a yield at all. The yield that *is* documented is energy-crop biomass (Pierrelaye) with no sale recorded, and an experimental conversion route for hemp (HTL) with no product. This is the honest answer to the wiki's yield question for this cluster: the base technology mostly produces a contaminated or merely incidental biomass.

### 3c. Does it fit "Regenerative end of life"?

Read in full. The five modes (return to soil; become substrate; become landform; close a specific loop; fund or trigger protection) describe what an *artefact's disposal* gives an ecosystem. Phytoremediation is a *site practice*, so:

- **It is not an end-of-life mode.** The plant is not the artefact; the contaminated land is the thing being repaired.
- **Closest fits, each partial.** Phytostabilisation as at Palmerton resembles Mode 3 (become landform: a cover that stops erosion and lets a community rebuild) but with the key difference that the contaminant stays; Mode 5 (fund or trigger protection) in so far as Palmerton's land sits under easements held by the nature centre and state agencies. Neither is the mechanism by which the remediation works.
- **The yield chain inverts Mode 1.** Mode 1 wants the object "digested into soil organic matter". Metal-bearing phytoextraction biomass must *not* be returned to soil; its correct end of life is smelting/ash recovery or secure disposal. The page's own warning that modes 1 and 2 are opposites has a third relative here: "return to soil" is prohibited for contaminated biomass.
- **Do we need a sixth mode?** My recommendation: **no, not for phytoremediation as such** – adding a mode for "repairing prior damage" would stretch the page's definition (an artefact's disposal) past usefulness. A sixth mode, **"Extract and concentrate"** (the disposal takes a contaminant out of the ecosystem and places it where it cannot do harm), is defensible only for phytoextraction/agromining where a metal is actually recovered. Whether to propose that belongs to the writer of the agromining page. I would instead add a sentence to the Limits section of Regenerative end of life noting that remediation biomass is the exception to Mode 1.

## 4. Claims and evidence

### 4.1 Only a minority of listed US field-scale projects report a measured change in contaminant concentration
- status: [PRIMARY]
- what the evidence says: EPA, "Use of Field-Scale Phytotechnology for Chlorinated Solvents, Metals, Explosives and Propellants, and Pesticides" (EPA 542-R-05-002, 2005; data compiled summer/autumn 2004) covers **79 field-scale projects** in 31 US states, from published literature and vendors. Project scale was reported for 68: **29 full-scale, 39 pilot/field demonstrations**. Performance information was available for 52 (25 demonstrations, 27 full-scale). **31 projects reported changes in contaminant concentration: 26 decreased, 5 no change.** Five reported hydraulic control, four of which said it was achieved. Cost information for 40; only 8 itemised to the suggested standard. Treatment area was 1.5 acres or less for 36 of the 61 projects that gave a size. "Information was not available to fully describe the contaminant concentrations achieved by phytotechnology for any of the contaminant types covered." Five projects gave only qualitative plant survival data (three thrived, two did not). EPA could not verify the information for all projects and says "some of the projects were successful… while others were not."
- limits: US-only, 2004 data, excludes constructed wetlands and evapotranspiration caps; compiled from reported literature (publication bias towards success); concentration change does not distinguish plant effect from natural attenuation or unplanted controls.
- source: [2]

### 4.2 The CLU-IN project profile database still exists; its stated count is 2011
- status: [PRIMARY] for existence and stated dates
- what the evidence says: clu-in.org/products/phyto/includes/description.cfm, fetched 2026-11-27, states "As of August 2011, the website included information on 180 phytotechnology projects" and carries "Last updated on Tuesday, October 7, 2025". The search page (phyto_list.cfm) is a form that filters by scale (bench, full, large greenhouse, pilot/field demonstration), status, contaminant and media; its stamp reads "Last updated on Wednesday, May 30, 2018". The EPA description says profiles hold site background, contaminants, vegetation, planting date, project size, cost and monitoring/performance results. Outcome and concentration are **not** search fields.
- limits: I could not list the profiles to count how many carry a measured soil concentration; "180" is a 2011 self-count. The database is therefore not dead, but whether it has been extended since 2011 is not shown on its own pages.
- source: [3]

### 4.3 "ITRC lists 48 full-scale phytotechnology sites (2007)" – not traced
- status: [ATTRIBUTED] to the GREENLAND guide, which states it ("US Interstate Technology & Regulatory Council listing 48 sites… 'full-scale' phytotechnology trials (as of 2007)"). **I could not open the ITRC source.** The ITRC 2009 revision (PHYTO-3) sits behind 403s (apps.dtic.mil, itrcweb.org) and I did not find the 48 figure in the April 2001 ITRC text I did read.
- what the evidence says: the April 2001 ITRC guidance says a major hurdle is "the lack of performance data… there are few full-scale applications". ITRC announced a **Phytotechnologies Update team, started January 2026**, whose proposal PDF (2025) lists an update of the 2009 guidance as a deliverable. The proposal is advocacy: it states that "outdated perceptions" limit use, lists "misunderstandings about cleanup timeframes" among barriers, and leans on Doty's endophyte/transgenic work, with Doty and Edenspace/Intrinsyx collaborators among the cited authors.
- limits: nothing there states how many of any sites measured a reduction.
- source: [1], [4], [5]

### 4.4 Carswell cottonwood demonstration: met neither of its own targets
- status: [PRIMARY] (EPA cost-and-performance report, Nov 2005)
- what the evidence says: Former Carswell AFB / NAS-JRB Fort Worth, eastern cottonwood planted from April 1996 over a shallow TCE plume. Objectives: **30% reduction in TCE mass flux across the downgradient edge in the second growing season; 50% in the third.** Result: maximum reduction in volumetric outflow attributable to trees "approximately 12 percent", TCE mass flux reduction "closer to 11 percent" at the peak of the third growing season; "No hydraulic control was observed as of the third dormant season". A MODFLOW model predicted 20–30% reduction in volumetric flux at canopy closure (50–90% of the original flow transpired). Average site TCE fell from **532 µg/L (July 1997) to 182 µg/L (July 2001)**; upgradient TCE also fell, "indicating the possibility that natural attenuation was occurring". The TCE:cis-DCE ratio fell inside the plantations (evidence of reductive dechlorination beneath mature trees), then rose again from 2.7 to 4.5 in Jan–Jul 2001. TCE and daughters were found in roots, stems and leaves of trees.
- limits: The report is 2005 and the system was immature; the stated 50% target was for year three, not at canopy closure. Concentration fall is confounded by upgradient decline. Later status unknown.
- source: [7]
- **This is also the result against the dossier's best claim** (see 4.8).

### 4.5 Poplar and TCE in controlled and engineered settings: strong in cells, modest in the field
- status: [PRIMARY] for Doty 2017; [PRIMARY, via EPA compilation] for Newman 1999
- what the evidence says: In lined field test cells, hybrid poplar-exposed groundwater lost 98–99% of 50 ppm TCE over three years vs about 33% in an unplanted cell (Newman et al. 1999, as summarised in EPA/540/S-01/500). 5–7% of added TCE was mineralised in soil; about 9% was collected as transpired TCE in leaf bags. In the Silicon Valley MEW Superfund trial (Doty et al. 2017, *Environ. Sci. Technol.*) endophyte-inoculated poplars showed 32% greater trunk diameter and 50% more rhizosphere chloride; groundwater TCE fell from **300 µg/L in the upgradient well to <5 µg/L in the downgradient well**.
- limits (Doty 2017, stated by the authors): "it would be difficult to have an equivalent unplanted control" – there was **one upgradient and one downgradient well**, no unplanted control and no replication of the planted block; cuttings were planted in 2013; the field trial was three years. The upgradient/downgradient pair cannot separate tree effect from plume heterogeneity. Several authors are commercial (Edenspace Systems, Intrinsyx Technologies); an Edenspace commercial product is the downstream interest. The 2025 ITRC proposal presents this work as showing in "real-world settings" improved uptake.
- source: [6], [8]

### 4.6 Rhizodegradation of petroleum: planted beats unplanted, but unplanted does a lot
- status: [PRIMARY, secondary compilation] – EPA/540/S-01/500 Table (data attributed to AATDF 1998 and others)
- what the evidence says: Gulf Coast pipeline site, TPH dissipation at 21 months **35–50% in planted plots vs 21% in unplanted**; Craney Island, 24 months: TPH decreased 50% (clover), 45% (fescue), ~40% (bermudagrass) and ~30% in **unvegetated** plots; planted-vs-unplanted differences reported as statistically significant. The planted advantage is 10–20 percentage points on a baseline of 20–30% natural loss.
- limits: second-hand table; plot sizes and replication not recovered; weathered diesel at 3000 mg/kg is one case.
- source: [6]

### 4.7 Explosives: field result negative at Eglin AFB
- status: [PRIMARY] (SERDP/ESTCP project page, final report 17 Dec 2011, PI J. Schnoor, Univ. Iowa; ER-1499)
- what the evidence says: three 0.4-acre bahiagrass plots with unplanted perimeter as control, 18 months. TNT transformed in soil but the planted areas "showed no apparent treatment benefit"; RDX and HMX migrated downward "before the bahiagrass could treat them". Quote of the report: phytoremediation "was not effective in treating explosives contamination in the sandy soil at Eglin AFB". Lab work in the same project and the predecessor ER-1317 (final report 9 July 2010) shows poplar takes up and transforms TNT/RDX/HMX in tissue, and that HMX leaches from leaf litter largely as the parent compound.
- limits: bahiagrass not poplar; sandy soil; one site. The pages are project summaries, not the reports themselves.
- source: [15]

### 4.8 Phytoextraction of metals: timescale and per-year removal
- status: [PRIMARY at abstract level] for Hammer & Keller 2003 and McGrath et al. 2006
- what the evidence says: Hammer & Keller (*Soil Use and Management* 19:144–149, 2003), *T. caerulescens* field trials on two Swiss soils contaminated ~20 years earlier: annual exports about **130 g Cd/ha and 3.7 kg Zn/ha** (calcareous soil), **540 g Cd/ha and 20 kg Zn/ha** (acidic soil). Authors' conclusion: Cd could be cleaned "in less than 10 years with one crop per year", but total Zn was too high to remediate in a realistic time; the plant did not reduce NaNO₃-extractable Cd or Zn in either soil. McGrath et al. (*Environ. Pollut.* 141:115–125, 2006): over 1998–2000, *T. caerulescens* removed about **1.3% of total soil Cd and 0.3% of total soil Zn**; in one season of 14 months' growth **21.7% Cd and 4.4% Zn**; none of the mobilising agents tested raised uptake; they conclude it can clean soils *moderately contaminated by Cd*. EPA 2001 also cites older estimates: a hyperaccumulator could not do metals in 10–20 years (Ernst 1996); 13–14 years from a *Thlaspi* trial (Salt et al. 1995); **12 years to remove 0.6 mg/kg Cd with willow** at realistic biomass (Greger & Landberg 1999).
- limits: abstract/landing-page level only; the McGrath 1.3%/21.7% figures are for different plots and growing periods (average over plots exceeding limits vs a single 14-month season) – I did not reconcile them. Hyperaccumulators produce low biomass; no yield product.
- source: [11], [12], [6]; arithmetic in section 5.

### 4.9 PFAS and plants: not removed at meaningful rates; not destroyed by harvest
- status: [PRIMARY] (Nason et al. 2024; Evangelou & Robinson 2022); [UNSUPPORTED] for the Lombardy claim
- what the evidence says: Nason et al., *Environ. Sci.: Adv.* 3:304–313 (2024), Loring AFB former burn-house, Maine. Five plots 1.2 × 6 m; hemp sown 30 May / 16 June 2022, harvested 22 Aug 2022; ~18 kg + ~7 kg biomass; 28 PFAS in soil, PFOS 107 ± 34 ng/g in the drainage area, 7.5 ± 1.3 ng/g on the berm; hemp took up 10 of them. About 1.4 mg total targeted PFAS removed; **0.21 mg/m² (drainage) and 0.09 mg/m² (berm)**, i.e. about 0.2% and 2.0% of root-zone soil PFAS. ~85% of removed mass in leaves; PFPeA 56% of total. **No statistically significant spring-to-fall soil decrease** (paired t-tests all p ≥ 0.05). Hydrothermal liquefaction of 0.5 g dried shoots at 300 °C for 2 h: carboxylic acids almost completely degraded; sulfonic acids (PFOS) incompletely, and PFOS mass increased in some products. The authors: hemp "does not currently offer a comprehensive solution". Roots were not analysed. Evangelou & Robinson (*Int. J. Environ. Res. Public Health* 19:6817, 2022): no measured removal fraction in the review; a modelled *Salix viminalis* crop (BAC 3.0, 10 t/ha/yr) needs ~65 years to halve soil PFOS; conclusion that cleanup is unlikely within <100 years; PFAS-rich biomass needs disposal, incineration "may" destroy it (not demonstrated); even low-BAC crops can exceed food limits so edible crops should be avoided.
- limits: Nason is one season, small plots, two replicates in the highest plot, short-chain-biased. Evangelou & Robinson is a model; I read the first 100,000 characters of ~154,000 only. A "50% soil PFAS reduction in two years with engineered poplars in Lombardy" turned up in a preprint reference via search; I searched specifically for it and found no source, pilot name or data: treat as **[UNSUPPORTED]**. A 2026 review in *Int. J. Environ. Sci. Technol.* (s13762-026-07128-x) that reportedly lists "limited field-scale validation" as a gap was behind a redirect and not read.
- source: [9], [10]

### 4.10 Stabilisation without removal: Palmerton
- status: [FIRST-PARTY / government] – EPA TIFSD case study EPA542-F-11-005, Feb 2011
- what the evidence says: Two primary zinc smelters (1898/1911–Dec 1980) defoliated >2,000 acres of Blue Mountain (3,000 acres in the case study's lead). Full-scale revegetation began 1991: ~850 acres to 1998 with a sludge:fly-ash mix (2:1 by volume, ~60 dry tons of sludge/acre); ~1,300 acres of Blue Mountain, 220 acres of cinder bank and 40 acres of Stoney Ridge by mid-2006; a further 700 acres by aerial application in 2008. Trees failed (fungal disease, competition, browsing; limited sampling suggested trees may have taken up metals), so native warm-season grasses were substituted. The 850 acres have kept >70% vegetative cover for over 10 years. Cost about **$9 million for the first 850 acres** against a >$4 billion, 45-year estimate for removal. Cleanup including leachate treatment reduced metals loading to the creek by "more than 60 percent". "Some level of soil contamination has remained in place" and institutional controls are in force.
- limits: this is a stabilisation and cover remedy – no contaminant was extracted; the 60% loading reduction is attributed to the combined cleanup, not to vegetation alone; no biodiversity census or soil-metal time series is given in the document; sewage sludge was a contested input. No yield.
- source: [14]

### 4.11 Soil carbon and biology at phytomanaged sites: measured evidence is sparse and, where found, flat
- status: [PRIMARY] (Foulon et al. 2016) and [UNSUPPORTED] for carbon-sequestration claims in the GRO literature
- what the evidence says: Foulon et al., *FEMS Microbiol. Ecol.* 92(10):fiw163 (2016), Pierrelaye, NW of Paris: sandy soil irrigated with Paris wastewater for 100+ years; 5-ha Phytopop trial planted April 2007, 14 poplar cultivars, SRC (1,000 trees/ha) and vSRC (10,000 trees/ha), maize and unplanted plots; sampled after 7 years. Organic C: initial **32.43 ± 9.23 g/kg**; after 7 years SRC 30.95 ± 7.75, vSRC 31.68 ± 9.28, maize 31.52 ± 3.71 g/kg – none significantly different from initial; unplanted **18.63 ± 1.84 g/kg**, a significant loss of ~43%. Poplar soils had significantly higher bacterial diversity than unplanted and maize soils; CaCl₂-extractable Cd and Zn fell in planted soils while Zn rose in the unplanted plot. Authors' caveats: soil >80% sand; saprotroph dominance (54–61%) reflects a century of wastewater; cultivar effects. **The paper's text says "an increase of organic carbon" under poplar, but its table does not show one.**
- Soil-carbon standard check: against the wiki's *Soil carbon verification* page, a change of the size claimed in modelled sources could not have been detected here: initial SD is ~28% of the mean (9.23/32.43), the poplar means moved by 1–1.5 g/kg, and the design was a single time point per plot after 7 years. The "loss" in the unplanted plot is detectable because it is 43%, but it is a bare-soil comparison on a site where carbon came from wastewater, not a measure of sequestration. The GREENLAND guide lists "C sequestration" only as a potential benefit with no number. A 2020 modelling paper on willow and poplar carbon sequestration (*Appl. Sci.* 10:8011) is a model; its page returned 403 and was not read.
- Other biology: the Gironde (France) Cu/PAH wood-preservation site run by Mench and colleagues has multi-year microbial and ecotoxicity studies (phytomanagement with compost and sunflower–tobacco rotation; a 2019 lysimeter study linking Cu stabilisation to changed microbial communities). Those full texts were behind bot protection (hal.science / hal.inrae.fr "Anubis") or ResearchGate; I did not read them and did not attempt to bypass the block.
- limits: one measured site read in full; no earthworm or invertebrate data found; no site shows biodiversity *above* a reference condition.
- source: [13], [1]

### 4.12 Rhizofiltration and water treatment: real but narrow
- status: [ATTRIBUTED / secondary] for Chernobyl and Ashtabula; [PRIMARY] for Wheal Jane
- what the evidence says: Phytotech, Inc. sunflower rafts on a ~75 m² pond near Chernobyl (1996) and the Ashtabula uranium trial (Dushenkov et al. 1997 *Environ. Sci. Technol.* 31:3468) are repeatedly described as successful; I reached only search summaries (e.g. uranium 21–874 µg/L reduced to <20 µg/L; also quoted as ≤450 to ≤5 ppb on a vendor page – the two summaries disagree on the starting range). Wheal Jane (Cornwall): a 1994 pilot treated ~2% of the flow in lined lagoons; it showed passive processes removed Cd, Cu and Al, but passive systems "require much more land" and were not considered feasible for the 330 L/s average flow; an active lime plant commissioned in 2000 "continues to operate today" (gov.uk, accessed 2026-11-27).
- limits: Chernobyl and Ashtabula original papers not opened. Wheal Jane pilot removal percentages not retrieved.
- source: [16]

### 4.13 Fukushima sunflowers
- status: [ATTRIBUTED] via news/aggregator summaries only
- what the evidence says: summaries of a Japanese agriculture ministry (MAFF) experiment say sunflowers absorbed roughly 1/2,000 (~0.05%) of soil caesium, whereas scraping 3 cm of topsoil cut it by ~97%. I did not reach the MAFF report; the one JAEA/AESJ PDF found was in Japanese and its text was not extractable. Treat both numbers as unconfirmed.
- source: none opened (see section 9)

### 4.14 Piketon (Ohio) poplar failure
- status: [UNSUPPORTED] as stated
- what the evidence says: a 13 Feb 2025 local news article states that DOE planted "over 3,300 hybrid poplar trees" at the Portsmouth/Piketon site and that the method "failed to remove contaminants at meaningful levels", attributing this only to unnamed "critics". It names no year, no report, no data.
- limits: do not repeat. The claim may be true; the article offers nothing to check.
- source: [17]

### 4.15 Search against my best claim
My strongest finding is *"the field record is thin and mostly does not support the removal claims"*. I searched for work that disputes it, specifically for robust demonstrations. What I found on the other side: (a) EPA 2005 itself reports 26 of 31 projects with decreases, i.e. most measured projects show reductions; (b) Newman 1999 cells (98–99% TCE loss vs 33%); (c) Doty 2017 TCE <5 µg/L downstream; (d) Aberdeen J-Field "hydraulic control was the primary process" in a search summary I did not open at source; (e) Hammer & Keller and McGrath: Cd can be cleaned in under ~10 years in moderate cases; (f) Palmerton's 30-year cover. **None of these overturns the finding; they refine it**: success is real for *organics in groundwater at modest depth*, *Cd at moderate loadings* and *stabilisation of barren land*, and the exact claims where the wiki's readers would want evidence (metals removed at scale; carbon gained; PFAS removed) are those with the least. The selection bias in (a) matters: the 26-of-31 comes from reported literature and vendors.

## 5. Arithmetic (all mine)

Assumptions, stated: topsoil layer 0.20 m; bulk density 1,300 kg/m³; 1 ha = 10,000 m².

**Soil mass per hectare** = 10,000 m² × 0.20 m × 1,300 kg/m³ = **2.6 × 10⁶ kg/ha** (0.30 m layer: 3.9 × 10⁶ kg/ha).
Conversion: 1 mg/kg × 2.6 × 10⁶ kg = 2.6 kg/ha.

**Zinc, 500 mg/kg cleaned to 300 mg/kg**
- total burden 500 × 2.6 = 1,300 kg Zn/ha; to remove 200 mg/kg = 200 × 2.6 = **520 kg Zn/ha**.
- at Hammer & Keller's **20 kg Zn/ha/yr** (acidic Swiss soil, *T. caerulescens*): 520 / 20 = **26 years**.
- at **3.7 kg Zn/ha/yr** (calcareous): 520 / 3.7 = **141 years**.
- Note both rates are for a *hyperaccumulator that makes little biomass*, on soils where the authors themselves said Zn was unremediable in a realistic time.

**Cadmium, 5 mg/kg cleaned to 2 mg/kg**
- remove 3 mg/kg × 2.6 = **7.8 kg Cd/ha**.
- at **540 g/ha/yr**: 7,800 / 540 = **14 years**; at **130 g/ha/yr**: 7,800 / 130 = **60 years**.
- Cross-check against the authors: their "<10 years" is consistent with lighter Cd loads – 10 years × 130–540 g = 1.3–5.4 kg/ha = 0.5–2.1 mg/kg on my soil mass. So it works for soils only ~0.5–2 mg/kg above target. Caution: I do not know their soils' actual Cd, so this is an inference, not their figure.

**Willow check against Greger & Landberg (1999), via EPA 2001**
- 12 years to remove 0.6 mg/kg Cd: 0.6 × 2.6 = 1.56 kg/ha ÷ 12 = **130 g Cd/ha/yr** implied removal – the same order as *Thlaspi*.
- My illustrative willow case: 10 t DM/ha/yr × 5 mg Cd/kg dry biomass = 50 g Cd/ha/yr. 7.8 kg ÷ 0.050 kg/yr = **156 years** to take 3 mg/kg off. (The 5 mg/kg tissue figure is an assumption for illustration, not a sourced value; see the willow dossier for sourced concentrations.)

**Lead, 1,000 mg/kg (Indian mustard illustration)**
- burden = 1,000 × 2.6 = 2,600 kg/ha. Even an optimistic 10 t/ha shoot × 3,000 mg/kg Pb = 30 kg/ha per crop; three crops = 90 kg/ha = **3.5% of the 0–20 cm burden**. (EPA 2001 records the Trenton "Magic Marker" lead trial as moving 40% of the area >400 mg/kg to 28% after three crops, with no significant change at 15–30 and 30–45 cm; my 10 t/ha and 3,000 mg/kg are generous, so 3.5% is an upper bound for what such a harvest can do.)

**PFAS, Nason et al.**
- 0.21 mg/m² × 10⁴ m²/ha = 2,100 mg = **2.1 g/ha** removed (drainage plot). At the paper's 0.2% of root-zone soil PFAS per season, a straight-line clean-up would be 100 / 0.2 = **500 seasons**; the berm, at 2.0% per season, 100 / 2 = **50 seasons** (25 to halve). Linear extrapolation from one season of one variety is not a forecast, only an order of magnitude.
- Evangelou & Robinson check: soil mass at 0.3 m = 3.9 × 10⁶ kg/ha; annual removal fraction = BAC 3.0 × 10,000 kg/ha ÷ 3.9 × 10⁶ = **0.77%/yr**; linear halving = 50 / 0.77 = **65 years** (their number); exponential halving = ln2 / 0.0077 = **90 years**. Their 65 years reproduces, which confirms the model's assumptions (0.3 m depth, linear).

**EPA 2005 counts**
- 31 of 79 reported a concentration change = 39%; 26 of 79 reported decreases = 33%; 29 of 68 with scale data were full-scale = 43%.

**Carswell**
- 11% achieved vs 50% third-season objective = 22% of the objective; vs the 30% second-season objective, below that too.

## 6. Verification analysis

- **No third-party verification scheme exists for phytoremediation as a product claim.** Phytoremediation outcomes are judged inside regulatory frameworks (US Superfund / state programmes, EU/national contaminated land rules) against **threshold-based** soil or water criteria (e.g. the 5 µg/L TCE drinking-water MCL cited by Doty) – generally *total-concentration* targets, which GREENLAND argues are the reason phytoextraction is rejected.
- **Who measures:** the responsible party's consultants, or the researchers running the trial. In every case read here (Carswell, MEW, Pierrelaye, Nason, SERDP), measurement is by the project team. Carswell's evaluation was by USGS/EPA scientists for a USAF-funded demonstration; the MEW trial has commercial co-authors. No independent re-measurement of any site was found.
- **Taxonomy position:** where an outcome is measured at a site, it is **outcome-based**; where a project is a planting under a Record of Decision (Palmerton, stabilisation) the regulator's criterion is closer to **plan-based/practice-based** (cover achieved, loading cut). Neither is independent of the party that benefits.
- **Could the measurement detect the claim?** Pierrelaye: no, for carbon (section 4.11). Doty 2017: one well pair, no control. Nason: two replicates in the strongest plot, so no test possible. Stabilisation: total soil metal is never expected to change, so the right measure (bioavailable fraction, leachate, runoff) is different and is not what "removal" claims imply.
- **Institutional controls:** GREENLAND says GRO "can be durable solutions as long as land use… does not undergo substantive change" and that "some form of institutional or planning control may be required". Palmerton confirms it.

## 7. People

- **Michel Mench** (INRAE, Univ. Bordeaux, BIOGECO; "Mench" is lead author of the 2010 COST Action 859 review) – runs the Gironde Cu/PAH wood-treatment site's aided phytostabilisation trials; GREENLAND consortium member. Recurs in the willow and agromining ground. Review not opened (see section 9).
- **Jaco Vangronsveld** (Hasselt University) – GREENLAND consortium; author of the 2009 "lessons from the field" review. Bibliographic details only confirmed. Also a Campine willow/SRC voice.
- **Markus Puschenreiter** (BOKU Vienna) – GREENLAND coordinator; **Andrew Cundy** (Univ. Brighton), **Petra Kidd** (CSIC), **Jannis Dimitriou** (SLU, willow) – consortium members; Dimitriou matters to the Swedish willow cluster.
- **Sharon L. Doty** (Univ. of Washington) – lead author of the MEW endophyte trial; her work drives the ITRC 2026 proposal's "science has moved" argument. Co-authors include Michael J. Blaylock (Edenspace Systems Corp., the vendor of the Indian mustard lead work and commercial phytoremediation) – a commercial interest to flag.
- **Jerald Schnoor** (Univ. Iowa) – PI on the SERDP explosives projects; carries the negative Eglin AFB result.
- **Stephen P. McGrath** (Rothamsted Research) – Cd/Zn field phytoextraction, the clearest source for per-year removal. Recurs in the agromining cluster.
- **Edward Sears / Argonne:** the brief names "Edward Sears" with the Oregon work; I could not identify a person of that name in the phytoremediation literature and did not guess. Argonne's Murdock, Nebraska carbon tetrachloride trees-and-wetland system and its Argonne-East poplar plantation are real projects (search summaries), not further chased.

## 8. Organizations and projects

- **US EPA CLU-IN Phytotechnology Project Profiles** – database; exists; page "last updated 7 Oct 2025"; self-count 180 as of Aug 2011. https://clu-in.org/products/phyto/
- **ITRC (Interstate Technology & Regulatory Council)** – 2026 Phytotechnologies Update team started January 2026 (from the team's proposal PDF; the ITRC web pages returned 403). https://itrcweb.org
- **GREENLAND (EU FP7-KBBE-266124)** – project ended; guidance dated December 2014; site network of >5-year field experiments in Europe. www.greenland-project.eu (not tested for liveness).
- **Carswell / NAS JRB Fort Worth** – demonstration begun 1996, report November 2005; later status not found.
- **Palmerton Zinc Pile Superfund Site / Lehigh Gap Nature Center** – case study 2011; ongoing management reported then.
- **Pierrelaye plain (Phytopop)** – trial planted April 2007, sampled 2014.
- **Wheal Jane (Coal Authority, UK)** – active lime treatment operating, per gov.uk page accessed 2026-11-27.
- **Murdock, Nebraska grain fumigant site (Argonne/USDA/EPA Region 7)** – trees planted 2005; surface-water mechanism partly volatilisation by spray and wetland polishing per Argonne; status unverified.

## 9. Leads not chased

- **Murdock, NE: Paul et al. (2020), *Journal of Cleaner Production*, "integrated phytomanagement of a CT-impacted site" (~59,000 m²).** The only phytomanagement paper found that explicitly claims wider benefits at a US field site. Southampton eprint (eprints.soton.ac.uk/445856) returned 403; Argonne archive pages returned empty. It is the best candidate for a measured wider-benefits claim and should be read. Separate work reported that CT biodegradation was not enhanced in poplar-vegetated soils, which suggests volatilisation, not plant degradation, did much of the removal.
- **Mench et al. (2010), "Successes and limitations of phytotechnologies at field scale: outcomes, assessment and outlook from COST Action 859", *J. Soils Sediments* 10:1039–1070** – DOI 10.1007/s11368-010-0190-x. The single best audit of European field-scale phytotechnology; its conclusion that few phytotechnologies have left demonstration scale is reported only by catalogue summary. Hasselt repository returned 503.
- **Vangronsveld et al. (2009), "Phytoremediation of contaminated soils and groundwater: lessons from the field", *Environ. Sci. Pollut. Res.* 16:765–794**, DOI 10.1007/s11356-009-0213-6. Not opened.
- **Sas-Nowosielska et al. (2004), "Phytoextraction crop disposal – an unsolved problem", *Environ. Pollut.* 128:373–379**, DOI 10.1016/j.envpol.2003.09.012. Cited in section 3a on abstract-level confirmation only; the full text would give the disposal comparison (incineration, composting, compaction, pyrolysis, ashing, liquid extraction).
- **Maxted et al. (2007), *Plant and Soil* 290:157–172** (Salix on sludge-amended soil: best genotypes achieved <20% of the uptake needed to remove one third of the soil Cd). Found only in a search summary; verify at source before using.
- **Dickinson & Pulford (2005), "Cadmium phytoextraction using short-rotation coppice Salix: the evidence trail", *Environ. Int.* 31:609–613** – the Swedish-willow cluster's essential citation; not opened.
- **Burges et al. (HAL, Cu-contaminated wood-preservation site, seven-year phytomanagement)** and the Biogeco microbial-diversity papers – the best measured soil-biology evidence at a French phytomanaged site; HAL blocks bots (Anubis).
- **Aberdeen J-Field (MD) poplar TCE, USGS/EPA**: "hydraulic control was the primary process in the first 5 years" came from a search summary; EPA/600/R-99/107 *Introduction to Phytoremediation* (clu-in introphyto.pdf) is on disk in the tool-results folder and has Carswell data at its section 6.2 – I only read the text of the cost-and-performance report, not this one.
- **Fukushima sunflower MAFF experiment**; **Chernobyl/Ashtabula Dushenkov 1997 (DOI 10.1021/es970220l)** and **Dushenkov 1999**.
- **Greenland guide's three worked examples** (DE phytoextraction, FR aided phytostabilisation, AT phytoexclusion) are graphics in the PDF and are absent from the text extract: look at the original PDF pages and the greenland-project.eu site network for the figures.
- **A 2026 review in *Int. J. Environ. Sci. Technol.* (doi 10.1007/s13762-026-07128-x)** on biomass-based PFAS remediation: redirected to Springer's cookie handshake, not read.
- **SLU thesis "Phytoremediation of soil contaminated with PFAS"** and a 2025 SLU/ScienceDirect paper on PFAS in willow and poplar with soil amendments: both SLU URLs redirected to the SLU home page; DOI path found via search (S2352186425000343) not fetched. Directly relevant to the Swedish cluster.

## 10. Could not reach

- **ITRC PHYTO-3 (2009) and the "48 full-scale sites as of 2007" claim**: apps.dtic.mil/ADA501376 and itrcweb.org pages returned 403; the UNT web-archive copy returned empty. I read the April 2001 ITRC guidance instead (from clu-in.org), which does not contain the 48 figure.
- **ITRC "Phytotechnologies Update" and "phytotechnology-revised" web pages**: 403. The 2026 proposal PDF was readable (downloaded text via pdftotext).
- **PMC9180636 (Evangelou & Robinson)** direct fetch returned a browser-verification page; I read it via the Europe PMC full-text XML, first 100,000 of ~154,000 characters only.
- **Springer** pages (s13762-026-07128-x; s12665-019-8675-4): redirect to cookie handshake.
- **MDPI app10228011 (willow/poplar carbon model)**, **Southampton eprints 445856**, **sciencedirect S2352186425000343**: 403 / not fetched.
- **HAL (hal-01889812; hal-03312452)**: Anubis bot-protection page; not circumvented.
- **ResearchGate** results (Gironde microbial diversity; Pierrelaye PDF): not fetched.
- **Argonne Murdock / EVS pages on the UNT web archive**: returned empty to the fetcher; only search-engine summaries.
- **Hammer & Keller 2003** and **McGrath 2006**: read as abstract / repository landing page only (full text paywalled/embargoed; Rothamsted manuscript under embargo).
- **CLU-IN profile list**: the search page is a form; I could not list the profiles to count entries or see how many state outcomes.
- **Original Dushenkov et al. papers; Newman et al. 1999 (*Environ. Sci. Technol.* 33)**: not opened; Newman's figures were taken from EPA/540/S-01/500's summary.
- **Carswell USGS Fact Sheet 2004-3087**: 403. I used EPA's Nov 2005 cost-and-performance report instead.

## 11. Source list

1. GREENLAND consortium (Puschenreiter M. coordinator), "Gentle remediation of trace element contaminated land – Best practice guidance for practical application of Gentle Remediation Options (GRO)", December 2014, FP7-KBBE-266124. Text extract supplied by the user (`scratchpad/phyto/txt/greenland.txt`); site network and examples are graphics not recovered. www.greenland-project.eu. Read 2026-11-27.
2. US EPA, "Use of Field-Scale Phytotechnology for Chlorinated Solvents, Metals, Explosives and Propellants, and Pesticides", EPA 542-R-05-002, 2005. https://clu-in.org:443/download/remed/542-r-05-002.pdf – accessed 2026-11-27 (full text via pdftotext).
3. US EPA CLU-IN, "Phytotechnology Project Profiles" – description page https://clu-in.org/products/phyto/includes/description.cfm (last updated 7 Oct 2025; 180 projects as of Aug 2011) and search page https://www.clu-in.org/products/phyto/search/phyto_list.cfm (last updated 30 May 2018) – accessed 2026-11-27.
4. ITRC, "2026 ITRC Project Team Proposal Form: Advancing Nature-Based Remediation with Enhanced Phytotechnologies", 2025. https://itrcweb.org/wp-content/uploads/2025/09/ITRC-2026-Phytotechnologies-Team-Proposal.pdf – accessed 2026-11-27 (full text via pdftotext).
5. ITRC, "Phytotechnology Technical and Regulatory Guidance Document", April 2001. https://clu-in.org/download/toolkit/thirdednew/phytotech.pdf – accessed 2026-11-27. (This is the 2001 edition, not the 2009 revision.)
6. Pivetz, B.E., "Phytoremediation of Contaminated Soil and Ground Water at Hazardous Waste Sites", US EPA Ground Water Issue EPA/540/S-01/500, February 2001. https://www.clu-in.org/download/remed/epa_540_s01_500.pdf – accessed 2026-11-27.
7. US EPA OSRTI, "Cost and Performance Report: Phytoremediation at Naval Air Station – Joint Reserve Base Fort Worth, Fort Worth, TX", November 2005. https://frtr.gov/costperformance/pdf/CarswellAFB-Phyto.pdf – accessed 2026-11-27 (via pdftotext).
8. Doty, S.L., Freeman, J.L., Cohu, C.M., Burken, J.G., Firrincieli, A., Simon, A., Khan, Z., Isebrands, J.G., Lukas, J., Blaylock, M.J., "Enhanced Degradation of TCE on a Superfund Site Using Endophyte-Assisted Poplar Tree Phytoremediation", *Environmental Science & Technology* 51(17): 10050–10058, 2017. DOI 10.1021/acs.est.7b01504. PDF at https://cese.utulsa.edu/wp-content/uploads/2018/11/IPEC-2018-TCE-Superfund-Poplar-Endophyte-acs.est_.7b01504.pdf – accessed 2026-11-27.
9. Nason, S.L., Stanley, C., Silliboy, R., Berger, B.W. et al., "A comprehensive trial on PFAS remediation: hemp phytoextraction and PFAS degradation in harvested plants", *Environmental Science: Advances* 3(2): 304–313, 2024. Via Europe PMC PMC10841816: https://www.ebi.ac.uk/europepmc/webservices/rest/PMC10841816/fullTextXML – accessed 2026-11-27.
10. Evangelou, M.W.H., Robinson, B.H., "The Phytomanagement of PFAS-Contaminated Land", *Int. J. Environ. Res. Public Health* 19(11): 6817, 2022. DOI 10.3390/ijerph19116817. Via https://www.ebi.ac.uk/europepmc/webservices/rest/PMC9180636/fullTextXML – first 100,000 characters read, accessed 2026-11-27.
11. Hammer, D., Keller, C., "Phytoextraction of Cd and Zn with *Thlaspi caerulescens* in field trials", *Soil Use and Management* 19(2): 144–149, 2003. DOI 10.1079/SUM2002182. Abstract record read at https://agris.fao.org/search/en/records/65dfc4670f3e94b9e5dc1bba – accessed 2026-11-27.
12. McGrath, S.P., Lombi, E., Gray, C.W., Caille, N., Dunham, S.J., Zhao, F-J., "Field evaluation of Cd and Zn phytoextraction potential by the hyperaccumulators *Thlaspi caerulescens* and *Arabidopsis halleri*", *Environmental Pollution* 141(1): 115–125, 2006. DOI 10.1016/j.envpol.2005.08.022. Repository record https://repository.rothamsted.ac.uk/item/8993q/field-evaluation-of-cd-and-zn-phytoextraction-potential-by-the-hyperaccumulators-thlaspi-caerulescens-and-arabidopsis-halleri – abstract-level, accessed 2026-11-27.
13. Foulon, J., Zappelini, C., Durand, A., Valot, B., Blaudez, D., Chalot, M., "Impact of poplar-based phytomanagement on soil properties and microbial communities in a metal-contaminated site", *FEMS Microbiology Ecology* 92(10): fiw163, 2016. https://academic.oup.com/femsec/article/92/10/fiw163/2198024 – first ~100,000 of 157,000 characters read, accessed 2026-11-27.
14. US EPA TIFSD, "Ecological Revitalization of Contaminated Sites Case Study: Palmerton Zinc Pile, Palmerton, Carbon County, Pennsylvania", EPA542-F-11-005, February 2011. https://clu-in.org/download/issues/ecotools/PalmertonZincCaseStudy-2-2011.pdf – accessed 2026-11-27.
15. SERDP/ESTCP, project ER-1499, "Phytoremediation for the Containment and Treatment of Energetic and Propellant Material Releases on Testing and Training Ranges" (PI J. Schnoor; final report 12/17/2011), https://serdp-estcp.mil/projects/details/1b7ccc3f-2d20-45f9-ae10-5f48ea5778ef; and ER-1317 (final report 7/9/2010), https://serdp-estcp.mil/projects/details/231a2773-353f-44c7-8bb2-c22bc636939f – project pages, accessed 2026-11-27.
16. UK Government (Coal Authority), "Wheal Jane mine water treatment scheme", case study. https://www.gov.uk/government/case-studies/wheal-jane-mine-water-treatment-scheme – accessed 2026-11-27.
17. Scioto Valley Guardian, "TCE contamination at Piketon Atomic Plant: EPA reviews DOE groundwater treatment report", 13 February 2025. https://sciotovalleyguardian.com/2025/02/13/tce-contamination-at-piketon-atomic-plant-epa-reviews-doe-groundwater-treatment-report/ – local news; accessed 2026-11-27.

Also read in full for conventions only: D:\wiki\Regen\README.md; Concepts\Soil carbon verification.md; Concepts\Regenerative end of life.md.
