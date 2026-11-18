# Dossier: Climate Beneficial™ Agriculture — programme, implementation and effectiveness

Source corpus: fibershed.org and climatebeneficial.com, their self-published PDFs, plus targeted literature.
Compiled: 2026-11-18. Pages written from it: `Concepts/Climate Beneficial Agriculture.md`, `Materials/Climate Beneficial cotton.md`; corrections to `Organizations/Fibershed.md`, `Materials/Climate Beneficial wool.md`, `README.md`.

**Method note.** This is not a corpus-mining run; it is a single-organisation deep dive. Three of the organisation's own PDFs were downloaded and converted with `pdftotext -layout`, so quoted figures are verbatim from the document, not from a model summary of a web page. Where a figure comes from a WebFetch summary of an HTML page it is marked "(page summary)" and should be re-checked before being quoted anywhere new. The key move that produced most of the findings below was **reading Fibershed against Fibershed** — the 2025 impact report against the February 2025 designer deck against the July 2025 standard.

## 1. Summary

- The headline carbon figure is **modelled**, and the organisation says so, in small type on the contents page of its 2025 report: COMET-Planner, CDFA COMET-Planner, COMET-Farm, plus Ryals & Silver 2013. This settles an open question that `Climate Beneficial wool` and `Fibershed` had both recorded as unanswerable. [PRIMARY]
- **CBV Standard 2.0 verifies the two fibres to different standards.** Cropland/cotton: soil sampling required, annually for three years then triennially. Rangeland/wool: "recommended but not required." One mark, two rows of the README's verification table. [PRIMARY]
- **Cropland sampling depth was reduced from 0–12 *and* 12–24 inches to 0–12 inches only**, explicitly "to balance agronomic robustness with implementation costs". That is ~30 cm, the depth at which Tautges et al. 2019 — same state, same irrigated annual cropping, same cover-crop-plus-compost practices — found the sign of the answer reverses. Strongest finding in the run. [PRIMARY]
- The USDA PCSC funding question is **resolved**: terminated April 2025 after $486,151 of cost-share across 22 projects and 5,960 acres; partners reconstituted as the Climate Beneficial Fiber Alliance; replaced largely by a $5M CDFA Healthy Soils block grant. [PRIMARY]
- **Practice counts reconcile across reporting years** (724 through 2024 + 251 in 2025 = 975 vs 984 reported). **Cumulative CO₂e does not** (82,500+ Mg through 2024 vs 80,174 Mg through 2025 — a cumulative total that falls). [PRIMARY, both]
- The **soil-organic-carbon percentages are not credible and are never defined**: "72% improvement" (2016–24, 2024 deck) and "140% improvement by early adopters" (2021–24, 2025 report). Load-bearing, since the LCA attributes its carbon-negative result "primarily" to soil carbon drawdown. [PRIMARY for the quotes; the implausibility is my judgement, see limits]
- Genuine strengths that should not be lost in the critique: no carbon credits are issued; $319.74/Mg CO₂e goes to growers against a $30–120 market; the cotton GHG report is ISO 14064 and **verified by AusQual**, an accredited external certifier — the only genuinely external assurance anywhere in this wiki's verification table; input-reduction claims (glyphosate eliminated, −40% pesticide, −37% synthetic N) are checkable from purchase records and are the programme's best evidence.
- Materials that are **more than a trial run**: wool and cotton only. Alpaca is a producer network, flax is a pilot ("Climate Beneficial Transitional"), hemp is research.

## 2. Claims and evidence

### 2.1 The tonnage is modelled, not measured
- status: **[PRIMARY]**
- evidence: *Carbon Farming Impact Report 2025*, contents page: "Carbon sequestration estimations were calculated using COMET-Planner, California Department of Food and Agriculture (CDFA) COMET-Planner, COMET Farm, and data sourced from Rebecca Ryals and Whendee L. Silver, 'Effects of Organic Matter Amendments on Net Primary Productivity and Greenhouse Gas Emissions in Annual Grassland Ecosystems,' *Ecological Applications* 23 (2013): 46–59."
- limits: COMET methodology documents were **not** read. I have not verified how COMET-Planner handles compost on rangeland specifically, nor whether the CDFA variant differs materially. Do not claim anything about the model's internals.

### 2.2 Implementation figures, 2025
- status: **[PRIMARY]**
- evidence: 251 practices in 2025, 39% cost-shared by CDFA HSP or USDA; 984 practices since 2016; 26,894 Mg CO₂e sequestered from 2025 practices and 53,943 Mg projected over 20 years; 80,174 Mg to date and 238,655 Mg over 20 years since 2016; 159,169 acres "enrolled… in 2025".
- limits: **The per-category CO₂e bar chart could not be read reliably.** `pdftotext` returned the labels and values interleaved in an order I could not pair with confidence; my attempted pairings for 2025 produce an agroforestry "since 2016" figure *lower* than the 2024 report's, which is impossible. The 20-year category values sum to 238,475 ≈ the stated 238,655, so that half is probably right, but **do not quote the per-category breakdown without re-reading the chart visually.** The page therefore quotes only the report's prose statement that compost on rangeland accounted for the largest share.
- also unreconciled: the programme-wide practice chart appears to show 10 compost applications to rangeland in 2025, while the HSP breakdown on a later page shows 57. Same extraction caveat applies. Not claimed on any page.

### 2.3 "Enrolled" versus "implemented"
- status: **[PRIMARY]** for the quote; the reading is mine.
- evidence: "159,169 acres were enrolled in the Climate Beneficial Agriculture Program in 2025, representing a 189 percent increase over the average acreage implemented in the prior four years." The Fiber Alliance table later in the same report totals 154,308 acres across all four regions for all years (CA 130,821; N. Great Plains 22,835; Southeast 521; NY 131).
- reading: 159,169 is almost certainly cumulative enrolment, not a single year's; and the sentence compares enrolled acreage against implemented acreage. Stated on the page as an observation about the wording, not as an accusation.

### 2.4 Two standards under one mark
- status: **[PRIMARY]**
- evidence: CBV Standard 2.0, July 2025 — "For croplands and cotton, soil sampling is conducted annually for the first three (3) years and once [every three thereafter]"; "For rangelands and wool production, soil sampling is recommended but not required. Verification is [based on practice implementation and monitoring data]."
- rangeland protocol (Appendix D, dated June 2021, "Citizen Soil Collaboration"): a 24-foot grid with 16 stakes, 3 points chosen at random, subsamples at 0–15 / 15–30 / 30–45 cm, 9 subsamples per land area, one control point for 3 subsamples; bulk density from two 3-inch rings.
- cropland protocol (Appendix B, v.2 updated Fall 2024): indicators incl. SOC, bulk density, aggregate stability, active carbon, microbial respiration, inorganic carbon, CEC, pH; **depth 0–12 inches**, with the note "this is a reduction from testing at both 0-12 and 12-24 for historical CBV fields"; density varies by field size in high/low tiers; same lab year to year; Agri Technovation named as provider.

### 2.5 The depth reduction against Tautges et al. 2019
- status: **[PRIMARY]** for both documents; the juxtaposition is mine and is argued, not asserted.
- the argument: Tautges is Californian, irrigated, annual cropping, cover crops and composted amendment — a close match to CBV cotton's practice list. It found +3.5% C in 0–30 cm and −10.8% in 30–200 cm for cover crops alone, a net loss, and concluded shallow sampling "may lead to false conclusions".
- limits: **This does not show CBV cotton is losing subsoil carbon.** Tautges is one site, one trial, and its authors flag high variance at depth. The claim made on the page is strictly the weaker one: the chosen depth cannot distinguish the two cases. Keep it that way.

### 2.6 Ryals & Silver 2013
- status: **[PRIMARY, via the project's own paper summary]**
- design: one-time ½-inch surface application of OMRI-certified green-waste compost (N 1.87%, C:N 11, Feather River Organics); two sites — Sierra Foothill REC, Browns Valley (28.7 in rain) and Nicasio Native Grass Ranch (37.4 in); 25 × 60 m plots, 5 m buffers, three randomised complete blocks per site; applied October 2008, measured to August 2011.
- results: forage +78% (drier) and +42% (wetter); net ecosystem C storage +25–70% excluding compost C; NPP stimulation 2.1 ± 0.8 to 4.7 ± 0.7 Mg C/ha over three years; CH₄ and N₂O did **not** rise significantly (N₂O elevated ~4 days after wetting); control plots appeared to be losing C.
- limits: **I could not open the journal PDF.** eScholarship returned a 919-byte non-PDF; the DOI page was not opened. Everything above comes from the Marin Carbon Project's own four-page paper summary (authored by Robin Livingston, 2018), which is a secondary account written by the party with an interest. It is detailed and internally consistent, but **the primary paper has not been read.** Flagged in the source lists on both pages.

### 2.7 Gravuer, Gennet & Throop 2019
- status: **[PRIMARY, abstract and results section via PMC]**
- 92 studies, arid/semi-arid/Mediterranean rangelands. Response ratios: SOC 1.34×, ANPP 1.43×, WHC 1.11×, runoff quantity 0.18×, soil CO₂ 1.14×, soil lead 1.61×, plant diversity 0.98× (ns).
- authors' own caveats, quoted on the page: median duration 1–2 years; "at least some of the soil C increase is likely residual amendment material"; the increases "do not demonstrate mitigation by themselves"; data separating protected from unprotected pools are needed; low-N amendments may give "negligible soil C benefits on longer time scales"; N₂O and CH₄ not included.
- limits: PMC full text was truncated at 100k of 182k characters; the discussion was not read in full.

### 2.8 Cotton outcome figures, 2021–24
- status: **[PRIMARY]** for the figures as published; **[UNSUPPORTED]** for the SOC percentage as a physical quantity.
- published: 1.77 Mg/acre average CO₂e reduction and sequestration in 2024; 140% improvement in SOC by early adopters 2021–24; 37% average reduction in synthetic N from conventional baseline; 20% average year-on-year N reduction; 40% average pesticide reduction (by volume of active ingredient); full elimination of glyphosate and of WHO Class 1a chemicals; 739 acres of grower-managed wetland habitat (2024 deck).
- the 2024 deck's equivalent: 40% pesticide reduction, **72%** SOC improvement, 26% synthetic N reduction, 100% elimination of glyphosate and fungicides.
- why the SOC figure is called not credible: SOC stocks on irrigated annual cropland do not double in 3–4 years; the two reports give irreconcilable figures for overlapping periods; and the standard defines no method for the percentage. The 2025 report's footnote — "averaged across growers for years of Climate Beneficial in-field practice implementation" — is not a definition. **This is a judgement from general soil science, not from a source that examined these specific numbers.** Nobody has published a critique of them.

### 2.9 The external assurance
- status: **[PRIMARY, page summary]** — this one needs re-checking before it is leaned on further.
- evidence: climatebeneficial.com/standards lists "Full Impact Report — GHG assessment by Carbon Friendly, based on on-farm practices, inputs, and direct soil sampling. Results were verified by AusQual", filename `CF_GHG_Fibershed_Cotton_Report_ISO14064-V14-Final-Report-2.pdf`. The example Certificate of Verification reproduced in the 2025 report carries an attestation signed by Cary Crum, VP, Agri Technovation, Inc., that sampling followed "the Climate Beneficial Cotton Soil Sampling protocol 2.0".
- limits: **the Carbon Friendly / AusQual report itself was not opened**, nor was the LCA. AusQual's accreditation scope was not checked. The claim on the pages is that the GHG report carries external assurance, not that the mark does — keep that distinction.

### 2.10 "Peer-reviewed" versus "panel review"
- status: **[PRIMARY]** — a direct contradiction between two of the organisation's own pages.
- 2025 report: "A 2024 peer-reviewed study (ISO 14040/44:2006 and 14067:2018) found Climate Beneficial cotton achieves -1.56 kg CO₂ per kg of fiber, 143.8 percent less than conventional cotton from the same farm."
- climatebeneficial.com/standards (page summary): the LCA "follows ISO 14044 and ISO 14067 and has undergone panel review." Distributed as a Google Drive file.

### 2.11 Materials, supply and buyers
- status: **[PRIMARY]** from the February 2025 designer deck.
- cotton available supply: Acala Phytogen 764 — 124,952 lb / 254 bales (2023), 288,421 lb (2024). Pima Phytogen 1432 non-GMO — 40,151 lb / 90 bales (2023), 163,082 lb (2024). Upland Phytogen 136 also listed. Deltapine 2038 B3XF via Seed2Shirt, new 2024, limited volume. Merchant throughout: Louis Dreyfus Company.
- wool available supply: 23,000 lb (2023), 100,000+ lb (2024). California fine white 19.9–22.1 micron, 10+ growers, 50,000 acres, ~100,000 lb production. Northern Great Plains fine white 19.9–22.4 micron (the production/availability lines garbled in extraction — "1 million" and "250,000–500,000 lbs" appear; **do not quote the Great Plains volumes**). Coloured and coarse grades for upholstery, insulation, bedding, rugs.
- brands, from the deck's market graphic: The North Face (wool coat), Mara Hoffman, Coyuchi (sheet set, wool blankets), Reformation (shirts & dresses), Outerknown (California Terry), Mate the Label (reversible sweat set), Ecologyst (wool shirt). C4 membership from search results adds Carhartt, Trace, Imperial Yarn, Laguna Enviro Fabrics, Stone Land Company, Circular Systems, Natural Fiber Welding — **search-derived, lists vary by source and date, re-check before citing.**
- against context: California produces 250M+ lb cotton/yr on 200,000+ acres and nearly 3M lb wool/yr. 2024 CB cotton ≈ 451,500 lb ≈ 0.18%; wool ≈ 100,000 lb ≈ 3%.

### 2.12 Money
- status: **[PRIMARY]**
- $2,054,660 to growers 2020–2025, 212 projects, 14,348 acres; $3.1M planned 2026–28 for 384 projects on 2,146 acres; average $319.74 per Mg CO₂e against a $30–120 voluntary market "with often less than 50 percent of these sums going to the grower"; EPA social cost of carbon cited at $190/Mg. "The Climate Beneficial Program does not plan to develop carbon credits."
- HSP block grant: $5M over three years, $4M cost-share + $1M technical assistance; 53 producers enrolled (40% SDFR), 482 practices, 5,248 acres, 17 counties, >9,829 Mg CO₂ annually claimed; 2025 completed 33 producers paid, 101 practices, 3,103 acres, $916,681 paid, 32% to SDFR. Figures as of 2025-11-25.

### 2.13 Founding dates contradict
- status: **[PRIMARY]** — three dates in three of the organisation's documents.
- Standard 2.0: "Developed in 2015 in collaboration with The Carbon Cycle Institute." Impact reports: "since the program began in 2016." Designer deck: "Climate Beneficial was established in 2020 by Fibershed." Noted on the page without resolving it, because no source resolves it.

## 3. Against the existing wiki pages

| Page | What changed |
| --- | --- |
| `Climate Beneficial wool` | Modelled-vs-measured: **answered** (2.1). Funding: **answered** (Alliance, HSP grant). New: rangeland soil sampling not required (2.4). Buyers and volumes updated. Three sources added. |
| `Fibershed` | "Where the evidence thins" rewritten — the organisation publishes much more than the page found in September. Funding risk → resolved. Cotton promoted from a text entry to a linked page. `updated` bumped to 2026-11-18. |
| `README` | Both new pages added to the map. Verification table: `Climate Beneficial cotton` added to measured-and-modelled, with a new paragraph on one mark occupying two rows. |
| `Rangeland soil carbon` | **Not edited.** Nothing found contradicts it; the Gravuer meta-analysis is a compost-amendment result, not a grazing result, and belongs on the new page. If that page is ever revised, Gravuer is worth adding to its synthesis table. |
| `Soil carbon verification` | **Not edited**, but it is now the destination for two inbound arguments (depth reduction, rangeland sample size). Consider adding CBV as a worked example next time it is touched. |

## 4. Leads not chased

Ordered by how much a future session would get out of them.

1. **The cotton LCA and the Carbon Friendly / AusQual ISO 14064 report.** Both linked from climatebeneficial.com/standards; neither opened. These hold the actual method behind −1.56 kg CO₂/kg and, probably, the definition of the SOC percentage. Highest-value single lead in this list.
2. **The example Carbon Farm Plans** (cotton and wool), the example Certificate of Verification and the example Transaction Certificate — all public Drive links on the same page. A real plan would let the wiki describe what one actually commits a grower to, which no page here can currently do.
3. **The 2018, 2019–21, 2022, 2023 and 2024 Carbon Farm Reports** (all linked from fibershed.org/carbon-farm-report). A nine-year time series of the same self-published metrics would show whether the cumulative-total discrepancy (2.2) is a one-off restatement or a pattern. Cheap to do: five PDFs, `pdftotext`, diff the headline numbers.
4. **COMET-Planner / COMET-Farm methodology.** What coefficient does it give compost on Californian annual rangeland, over what horizon, and how was Ryals & Silver incorporated? Fibershed links a podcast with Keith Paustian, who led the tools' development. Would make `Carbon farming` writable.
5. **DeLonge, M., Ryals, R. & Silver, W.L.**, the life-cycle model extending Ryals & Silver to a longer horizon — PDFs at marincarbonproject.org and marinrcd.org. This is where the "compost moves carbon, it doesn't create it" objection is actually answered or not; the current page states the objection in its weaker form on the strength of a summary.
6. **Prescribed herbivory / fuel load reduction.** A whole unmined cluster: the California Board of Forestry Range Management Advisory Committee white paper (bof.fire.ca.gov/media/7208/white-paper.pdf), Kaos Sheep Outfit, Grazing School of the West, True Grass Farms, Kirabo Pastures, Tablas Creek, the Gaudin Lab sheep-in-vineyards survey (ISVS 2022), Brewer et al., Flint et al. in California's Fourth Climate Change Assessment. Candidate pages: `Prescribed herbivory` (Practice) and possibly `Silvopasture`, which is a long-standing wanted page. Note Fibershed cites Project Drawdown's 1.95 t C/acre/yr for silvopasture — that figure needs checking against the literature, not repeating.
7. **Carbon Cycle Institute** deserves an Organizations page. It writes the plans, co-created the mark, shares board leadership with Fibershed (already recorded on `Fibershed`), and is the technical authority behind several claims across this cluster.
8. **Seed2Shirt and the B.L.A.C.Kollective**, and **New York Textile Lab**. Both are regional implementers of the same standard with their own governance and their own fibre. The equity design — 40% of Alliance funding to small and underserved growers, 25–32% of HSP funds to SDFR producers — is the part of this programme this wiki has said least about and may be its most defensible claim.
9. **Chico Flax Project** — US flax/linen, Climate Beneficial Transitional. Currently a pilot and correctly excluded from the materials table; worth revisiting when volumes exist. Same for the hemp research with Southwest and Southeast partners.
10. **Colorganic® / Sally Fox** — naturally coloured organic cotton, which removes the dyehouse entirely. Fibershed has a 2019 feature on her. Potential Materials page; first question is what share, if any, carries CBV verification.
11. **California SB 707** (textile extended producer responsibility). Fibershed published "What We Told the New York Times About SB 707" on 2026-09-16. Relevant to `Regenerative end of life` and to the back-end cluster generally; nothing in this wiki covers textile EPR.
12. **The Fibershed affiliate network** — the international side, including Prakriti Fibershed and Tula (India), Acadian Brown Cotton (Louisiana), and whatever exists in Europe. `Fibershed` says "treat Fibershed as the model to copy rather than the supplier to call, and look for the affiliate fibershed nearest the site" but names no European affiliate. The affiliate directory would fix that and would make the page actionable for a Swedish project.
13. **Imperial Yarn** — the one supplier selling CBV wool yarn, fabric and finished goods since 2017. A short Organizations entry would give `Climate Beneficial wool` a route-to-buy that is a company rather than a directory.
14. **Weaving Voices / Soil to Soil podcast.** A corpus, and the same harvest-then-triage method in `RESEARCH-METHODOLOGY.md` would apply directly. Low priority — tertiary source, and this cluster is now well covered from primary documents.

## 5. Source list

Programme's own documents, all converted with `pdftotext -layout` and read in full:
- *Carbon Farming Impact Report 2025*, Fibershed, published 2026-01-23 — https://fibershed.org/wp-content/uploads/2026/01/2025_Carbon-Farm-Impact-Report_01.23.2026_pages.pdf
- *Climate Beneficial™ Verified Program Standard v2.0*, July 2025 — via https://climatebeneficial.com/standards
- *Climate Beneficial — farm forward sourcing with restorative impacts* (designer deck), 2025-02-19 — https://fibershed.org/wp-content/uploads/2025/05/Climate-Beneficial-Short-021925.pdf

Programme web pages, read as WebFetch page summaries:
- fibershed.org/programs/climate-beneficial-agriculture/ and its five sub-pages
- fibershed.org/carbon-farm-report/ · climatebeneficial.com/ · climatebeneficial.com/standards

Literature:
- Ryals & Silver, *Ecological Applications* 23(1): 46–59, 2013, doi 10.1890/12-0620.1 — **journal text not read**; read via the Marin Carbon Project paper summary, https://marincarbonproject.org/wp-content/uploads/2022/07/Paper-Summary-Effects-of-Organic-Matter-Amendments-on-Net-Primary-Productivity.pdf
- Gravuer, Gennet & Throop, *Global Change Biology* 25(3): 1152–1170, 2019, doi 10.1111/gcb.14535 — abstract and results via PMC6849820, full text truncated at 100k chars
- Tautges et al., *Global Change Biology* 25(11): 3753–3766, 2019, doi 10.1111/gcb.14762 — abstract only, carried over from the `soil-carbon-verification` dossier

Could not open: the *Ecological Applications* PDF via eScholarship (returned 919 bytes, not a PDF); conservationevidence.com study record 6022 (HTTP 403).
