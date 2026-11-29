# Dossier: habitat and mineral materials (GreenSand / Xiriton, BESE, EcoLocked / OurCarbon)
Compiled: 2026-11-29
Research question: which of these catalogue materials are on the market, what has been published about each with numbers, and do they belong in a wiki on regenerative materials?

Working files (local, not in the wiki): downloaded PDFs and page texts are in `<scratchpad>/md/dl/` (Deltares 2022 field-trial report, Deltares 2012 Rotterdam report, ONCRA RSC protocol, two NIBE EPD short reports, BESE factsheet, Nitsch 2021, Witte 2024). Copy what you need into `.claude/dossiers/` before the session ends. The html-to-text helper is `<scratchpad>/md/tools/h2t.js` (node, no dependencies).

## 0. Corrections to the brief

1. **The 853,000 t figure is not an error of arithmetic; it is a modelled 50-year potential that a 2020 EIT news item calls "captured".** It reconciles exactly to Figure 2 of a 2012 Deltares report (see §8): 6,565 car-equivalents/yr x 2.6 t x 50 yr = 853,450 t, for a hypothetical city-wide roll-out in Rotterdam. Nothing was "captured" on that scale.
2. **"Xiriton with olivine" is the wrong pairing.** Acroniq's own site says olivine's CO2 conversion is chemically plausible but problematic in practice on cost and heavy metals, and that in Xiriton it is only seen as a wear layer in Xiriton-asphalt (Dutch, paraphrased). The CO2 story in Xiriton is the miscanthus (~200 kg CO2 per m3, maker's own arithmetic). The MaterialDistrict entry (listed 2010) carries a claim the maker no longer makes. Treat Xiriton and GreenSand as unrelated.
3. **"1.25 kg per kg" is the stoichiometric ceiling for pure forsterite, not a measured product figure.** Real olivine rock is lower (0.76 to 1.07 t CO2/t for the two olivines in the Deltares trial; ONCRA caps at 0.8-1.0).
4. **"200-400 kg CO2/t (modelled)" is not a range I found in any primary document.** What I found: 94 kg/t (GreenSand's own cumulative map, modelled), 269 kg/t (EPD, whole life, 0-6 mm), 532 kg/t (EPD, 0-2 mm), 360-940 kg/t (Deltares 2012 model, halfverharding, 50 yr), about 940 kg/t (GreenSand "potential" on the Uithoornlijn). The spread is the finding.
5. **BESE "50+ projects a year":** the maker's own home page says 133 nature restoration projects "in the last two years" (live page, accessed 2026-11-29), i.e. about 66 a year, counted as projects, not sites, orders or area.
6. **BESE is not simply "potato starch".** BESE's own factsheet says type 1 is "a starch-derived PLA combined with more raw forms of potato starch" and type 2 (2018) a PBS-starch blend; a type 3 and a PHA-starch prototype exist. Starch fraction by mass is published nowhere I could find. "Carbon neutral" and "non-toxic" in the catalogue are first-party.
7. **The existing wiki page [[Biochar concrete]] says "no established commercial supplier identified" and "no product standard".** ecoLocked (Berlin) has sold eLM Zero commercially since at least 2024-25 (catalogue listing 28 Nov 2024; project summer 2025), CE-marked under EN 12878 AVCP 2+ according to the maker, with an EPD. But EN 12878 is the European standard for **pigments** for colouring cement and lime materials (search-result summaries of BSI/DIN listings; standard itself not opened). That is a correction to that page and an interesting regulatory route, not a reason for a new page. See §3.

## 1. Summary

- **GreenSand (Enkhuizen) is the best-documented item here and the one that most deserves a page**, because it is the wiki's missing [[Enhanced weathering]] case and a clean example of a certificate on a model. It is on sale (webshop, 2026), has a verified EPD (LBP Sight, valid to 28 Aug 2028), a field trial at Deltares (two years, Delft, GreenSand a named partner) and ONCRA certification of two projects (2025, per GreenSand and Climate Cleanup). None of that measures the CO2 removed: the field trial could not use alkalinity (too noisy) and inferred weathering from Mg and Si in pore water; ONCRA credits are issued on a model; no registry entry could be read.
- **The headline per-tonne number depends on time horizon and grain size, and GreenSand's own documents disagree by a factor of ten.** Spread to date: 91,930 t, modelled to have removed 8,659 t CO2 (94 kg/t). EPD whole-life credit: 269 kg/t (0-6 mm). Uithoornlijn "removal potential": 843 t for "more than 900 t", about 0.94 t/t, which equals full weathering. The 2022 field trial: 6.0-8.5% of a 0-3 mm dose dissolved in two years; half dissolved only after 42-50 years (model).
- **Xiriton: TABLE-ONLY.** Pilot-scale lime/pozzolana/miscanthus composite; 200 kg CO2/m3 is stored biogenic carbon; the catalogue's 230-360 t CO2 per km of cycle path cannot be reproduced from the maker's own figure without an unstated boundary.
- **BESE: PAGE.** On sale in 2026; 22+ papers on its list; one independent BACI field trial with before/after design (Florida, 1 year, one BESE reef per region); independent degradation measurement (half-life 4.4-6.7 years in a Florida lagoon, against the "months" implied by the catalogue); and a 2024 Wadden Sea experiment where BESE hosted fewer species than wood, granite or shell. Composition by mass unpublished; the certificate is OK compost INDUSTRIAL, which BESE itself says is not natural conditions.
- **eLM Zero: TABLE-ONLY plus a correction to [[Biochar concrete]].** **OurCarbon: NO** (biosolids biochar; the ">10 t CO2e prevented per tonne" is mostly an avoided-landfill-methane credit).
- Fetch budget: overran the "about 45" cap (see §12); most of the overrun is greensand.com's own pages and PDFs, which turned out to hold the primary documents.

## 2. Verdict table

| Material | Maker | Verdict | Market | Numbers | One-line reason |
| --- | --- | --- | --- | --- | --- |
| greenSand (olivine sand/stone) | GreenSand, Enkhuizen NL (founded 2009, Eddy Wijnker) | **PAGE** (as the [[Enhanced weathering]] page, GreenSand as the worked case) | SOLD (greensand.com shop and project pages, (c) 2026; EPD valid to 2028-08-28) | THIRD-PARTY on EPD and field trial; the CO2-removed figure itself MODELLED | Fills a Wanted page; certificate on a model; headline per-tonne claim varies tenfold across the maker's own documents |
| Xiriton / Xiriton with olivine | Acroniq, NL | **TABLE-ONLY** (corrective paragraph in the Enhanced weathering page, or one table row) | PILOT (maker site: prototypes 2007-2011, test pavement 2017, media to 2022; no price, no supplier, no order route) | PROSE-ONLY (one first-party arithmetic: 120 kg miscanthus/m3, ~200 kg CO2/m3) | Olivine claim is the catalogue's, not the maker's; nothing measured |
| BESE-elements (Solanyl) | BESE B.V. (Bese Products), Culemborg NL | **PAGE** (Materials or Projects; see §3) | SOLD (quote only; 133 projects in two years per maker; site news to 2026-09-16) | THIRD-PARTY for degradation and ecology (UCF; NIOZ/RUG authors); composition PROSE-ONLY | Adds to the reef cluster; honest finding that biodegradable is slow in the sea and ecological gain over rock is not shown |
| eLM Zero | ecoLocked GmbH, Berlin | **TABLE-ONLY** + correction to [[Biochar concrete]] | SOLD (self-described; Max Bogl slab Aug 2025; paving stones at multiple customer plants) | FIRST-PARTY (EPD exists, not opened; GWP A1-A3 -2.96 kg CO2e/kg stated on site) | Same biochar-in-concrete idea; new is a commercial supplier and an EN 12878 pigment-standard CE route |
| OurCarbon / OurCarbon Black | Bioforcetech Corp. (South San Francisco; Italian operations) | **NO** | UNKNOWN (offtake "guaranteed" per maker; no price, no buyer named in what I read) | PROSE-ONLY (">10 t CO2e per t", counterfactual landfill methane) | Biosolids biochar sold as pigment/filler; no document behind its numbers |

## 3. Proposed pages

**Enhanced weathering** (`Concepts/`, fills the Wanted link; GreenSand as the case). Three things this evidence can say: (1) the chemistry is simple and the field is hard: in the one field trial GreenSand co-funded, alkalinity was not usable and weathering was inferred from Mg and Si; (2) every per-tonne figure is a model with a horizon, and the maker's own figures range from 94 to about 940 kg CO2/t; (3) the "853,000 tonnes captured" figure on a European innovation-body page is a modelled 50-year city-wide potential. Honest limit: I could not read the ONCRA registry entries, the full EPD, or the number of credits issued or sold. Link [[Durable carbon removal]] and [[Soil carbon verification]] (same "model not measurement" structure). Include the Xiriton correction as a short paragraph or table row; do not write a Xiriton page.

**BESE-elements** (`Materials/`, or `Projects/` if the writer prefers to centre the Florida trial). Frame: a temporary scaffold that is substrate now and gone later, which sits between modes 1 and 2 in the README end-of-life table (the README says no material does both well). Key facts: independent degradation 7-12% mass loss in year 1, half-life 4.4-6.7 yr (Florida lagoon, litter bags); BACI with one BESE reef and one plastic reef per region, one year, oyster density matched plastic; cost USD 9.18 vs 2.43 per 0.25 m2 mat; Wadden Sea 2024: BESE lower species richness than wood, granite or shell. The Osborne Reef test applies: the Florida mats were fastened with stainless wire, so a permanent component sits inside the "temporary" structure (nobody tracked its fate). Honest limit: composition by mass unpublished; no monitoring of what is left after the material is gone; Hanke et al. 2026 and Temmink et al. 2020/2021 not read.

**Do NOT write**: a page for OurCarbon or OurCarbon Black; a standalone Xiriton page; a standalone eLM Zero page. Instead add a short dated correction to [[Biochar concrete]] ("2026-11-29: a commercial supplier now exists...", per README "record corrections") and optionally a mention in [[Durable carbon removal]] of the Carbonfuture / CSI C-Sink / Cula MRV route.

## 4. Composition by mass, three sources

| Material | (a) Catalogue | (b) Maker | (c) Independent | Disagreement |
| --- | --- | --- | --- | --- |
| greenSand 0-6 mm / 0-2 mm | "mineral olivine in the form of sand"; "Renewable: No" | "olivijnrijk gesteente" from serpentinite and/or dunite; mines in Spain, Norway, Italy, Turkey, most volume from Spain (greensand.com herkomst page) | Deltares 2022: Norwegian olivine 49% MgO, 2,110 mg Ni/kg; Spanish 35% MgO, 1,301 mg Ni/kg. Deltares 2012 model assumed 93% Mg2SiO4 | Catalogue says pure olivine; maker says olivine-rich rock; MgO differs by 40% between sources and sets the CO2 ceiling (0.76 vs 1.07 t/t, §8) |
| Xiriton XM (miscanthus) | "very light concrete"; Weight: Heavy; olivine present | Lime + natural pozzolana binder, grass fibre (800 L = 120 kg dry miscanthus per m3), sand/shell additives; density 0.8-1.6; olivine only a possible additive (acroniq.nl) | None found | Catalogue "Heavy" vs maker 0.8-1.6 (lighter than sand); olivine claim contradicted by maker |
| BESE-elements | Solanyl, "mixture of biopolymers", "important component" potato residue; element ~0.455 x 0.922 m | Type 1: "starch-derived PLA" + raw potato starch; type 2: PBS-starch blend (2018); fractions by mass not published | Rodenburg's Solanyl description (via MaterialDistrict): "mainly based on reclaimed side stream starch", grades vary; no percentages anywhere | Catalogue "potato waste" vs BESE's own PLA / PBS blends: polymer fraction unstated. A by-mass table cannot be made |
| eLM Zero | "biochar-based admix", partly replaces cement and aggregate | EBC-certified biochar from biomass residues (agricultural, food-processing, forestry, sewage sludge listed on technology page); 1-5% of concrete mass, up to 8% of cement mass in EN 12878 applications | None (EPD not opened) | Technology page lists sewage sludge among feedstocks; FAQ says EBC-certified raw materials. Whether sludge char is EBC-eligible I did not verify |
| OurCarbon | "carbon based material from organic waste diverted from landfill" | biosolids (sewage sludge) pyrolysed at over 500 C; "1/10 the mass of the original wet feedstock" | None | Catalogue omits that the feedstock is sewage sludge |

## 5. Numbers inventory

### GreenSand
| Claim | Value | Who measured | Standard / ID | Year | Scope | Where |
| --- | --- | --- | --- | --- | --- | --- |
| Olivine spread | 91,930 t "in the last 18 years" | GreenSand (first-party) | none | 2026 page | all customers since 2008 | greensand.com/pages/onze-oplossing-co2-kaart |
| CO2 "cleaned up" by that olivine | 8,659 t "average", from weathering models with grain size and quantity | GreenSand model | none | 2026 | same | same (footnote) |
| 1 kg greenSand removes on average 1 kg CO2 | 1 t/t | GreenSand | none | 2026 | generic | greensand.com/pages/over-olivijn-werking-olivijn-steen |
| Dissolved in 2 yr | 6.0-8.5% of dose; <2 um fraction 100%, <8 um 42.9% | Deltares (Vink, Giesen, Ahlrichs) | report 11204378-000-BGS-0002, 24 Nov 2022, final | 2022 | field plots, Delft; 4.04 kg/m2; 0-3 mm Norwegian and Spanish olivine; 2 years | PDF hosted on greensand.com |
| Half dissolved | 42 yr (Norwegian), 50 yr (Spanish), model | Deltares model OWCS, calibrated on the trial | same | 2022 | extrapolation to 100 yr | same, conclusion 13 |
| Dissolution rate constant | 7.43E-11 mol m-2 s-1 | Deltares | same | 2022 | both olivines | same, conclusion 11 |
| Nickel | 96% of pore-water readings below reporting limit; two above surface-water standard, within 60 days | Deltares | same | 2022 | same | same, conclusions 20-25 |
| Whole-life GWP, 0-6 mm halfverharding | -205 kg CO2e/t (A1-A3 52.2; A4 11.9; A5 4.0; B1 use -269; D -4.4) | NIBE LCA, verified by LBP Sight | ReTHiNK-39658; EN 15804+A2; ISO 14025; NMD method v1.1 | issued 2023-08-28, valid to 2028-08-28 | cradle to gate with options, C and D; 1 t | EPD short report on greensand.com |
| Whole-life GWP, 0-2 mm brekerzand | -445 kg CO2e/t (B1 use -532) | same | ReTHiNK-39770 | same | same | same |
| MKI | EUR -4.07/t (halfverharding bulk), EUR -15.23/t (brekerzand big bag), 100-yr life | NIBE/NMD | National Environmental Database | 2023 | | greensand.com/pages/onze-oplossing-mki |
| Uithoornlijn | "ruim 900 t" olivine; "removal potential 843 t CO2" | GreenSand; ONCRA certified (2025, per GreenSand/Climate Cleanup) | ONCRA RSC protocol | 2023-25 | tram line 25 inspection paths | greensand.com project page |
| NS Arnhem | "more than 3,400 t CO2" potential; olivine tonnage not stated | GreenSand; ONCRA | | 2021 start | | greensand.com project page |
| Powder weathering | ~95% within 30 yr for ~30 um powder; <1 mm "up to 70% in the first hundred years" | GreenSand, "based on lab tests" | none cited | 2026 | | werking page |
| ONCRA registry | 176 projects; 517,674 t "potential CO2 removal", including holding pools | ONCRA | | 2026-11-29 | all methods | oncra.org, registry.oncra.org |

Grade: **Numbers: THIRD-PARTY** for the EPD and the field trial; the CO2-removed figure is **MODELLED** (first-party model, third-party-calibrated).

### Xiriton
| Claim | Value | Who | Standard | Year | Scope | Where |
| --- | --- | --- | --- | --- | --- | --- |
| Bike path saving | 230-360 t CO2 per km "instead of concrete" | catalogue (maker copy) | none, no boundary | 2010 listing | | materialdistrict.com |
| Miscanthus content | 800 L = 120 kg dry per m3; ~48% C; "about 200 kg CO2-reduction per m3" | Acroniq | none | undated | XM type | acroniq.nl/uitleg |
| Density | 0.8-1.6 | Acroniq | none | | | acroniq.nl/toepassingen |

Grade: **PROSE-ONLY**.

### BESE
| Claim | Value | Who | Standard | Year | Scope | Where |
| --- | --- | --- | --- | --- | --- | --- |
| Projects | 133 in last two years; 11 ecosystems; 20+ countries; "over 22 scientific publications" (the counter on the same page shows "30") | BESE | none | 2026 | | bese-products.com home |
| Mass loss | 7-12% in year 1 (text: 8.0-12.0%); half-life 4.4-6.7 yr | UCF Aquatic Biogeochemistry Lab (Nitsch, Walters, Chambers) | litter-bag method, exponential decay | 2021 (deployed June 2019) | 2 regions, Mosquito Lagoon FL; coarsely fragmented material, n=5 per cell | Sustainability 13:7415 |
| Oyster density | BESE reef matched live reference reef within 1 month, as did plastic | UCF | BACI | 2021 | 4 restored reefs of 14-25 m2 (2 BESE, 2 plastic), 4 controls, 1 yr | same |
| Lab nutrient release | sediment respiration 14-fold in 10 days; DOC +71,156%, SRP +1,980%, nitrate +87% (as printed) | UCF | | 2021 | fragmented 5 g BESE in bottles | same |
| Cost | USD 9.18 vs 2.43 per 0.25 m2 mat (BESE with stainless wire vs plastic with cable ties) | UCF | | 2021 | shells excluded | same |
| Biodiversity vs other substrates | richness significantly higher on granite, shell, wood than on BESE; surface sedimentation 38% lower on BESE; 20 of 60 cages lost | Witte et al. (NIOZ/Groningen authors) | | 2024 | subtidal Dutch Wadden Sea, 1.5 yr, 10 blocks | Restoration Ecology 32(4):e14126 |
| Degradation estimates | type 2: 2-4 yr temperate; "strong degradation within 2-4 years" in some tropical sites (Florida, Bonaire) | BESE factsheet | OK compost (industrial) | 2024-07-08 | | bese-products.com PDF |

Grade: **Numbers: THIRD-PARTY** (degradation, ecology); composition **PROSE-ONLY**.

### eLM Zero / OurCarbon
| Claim | Value | Who | Standard | Year | Scope | Where |
| --- | --- | --- | --- | --- | --- | --- |
| EPD | GWP A1-A3 = -2.96 kg CO2e per kg eLM Zero | ecoLocked (EPD not opened; registrar not stated) | EN 15804 | n.d. | 1 kg | ecolocked.com/faq |
| CE | EN 12878, AVCP System 2+, "factory-controlled" | ecoLocked | EN 12878 | n.d. | | faq |
| Dosage | 1-5% of concrete mass (non-structural); up to 8% of cement mass (CE structural) | ecoLocked | | | | faq |
| Max Bogl slab | 7.15 t eLM Zero in 135 m3; "15 t CO2 durably stored"; "footprint reduced by 100%" | ecoLocked | Carbonfuture CSI methodology | Aug 2025 | one foundation slab | /projects/max-bogl-project |
| Cumulative | "130 t CO2 stored in concrete" proven; 250,000 t by 2030 target | ecoLocked | | 2026 | | /carbon-credit |
| Platform | 100+ biochars, 800+ mixes tested | ecoLocked | | | | /our-technology |
| OurCarbon | ">10 t CO2e prevented per t"; "1/10 the mass of wet feedstock"; June 2022 Oregon structural concrete | Bioforcetech / catalogue | none | 2022 | | catalogue; bioforcetech.com |

Grade: eLM Zero **FIRST-PARTY**; OurCarbon **PROSE-ONLY**.

## 6. Market card

**GreenSand.** Market: SOLD (dated source: greensand.com shop and project pages, copyright 2026, fetched 2026-11-29; EPD valid to 2028-08-28). Form: halfverharding (0-6 mm), siersplit, infill sand, brekerzand (0-2 mm), "Voeding & Aarde" (powder for soil); bulk, big bags, webshop. Countries: Netherlands mainly; site in Dutch, English, German; a "greenSand Japan" entry appears in the ONCRA registry source (not followed). Price and MOQ: not read (cart pages; the certificate product page returned an empty body). Certificates: small symbolic "CO2-opruimcertificaten" and "CDR credits" from two large projects via ONCRA. Contact: info@greensand.nl, +31 850 231 323, De Drie Kronen 58, Enkhuizen. Also sells shares (from EUR 15).
**Xiriton.** Market: PILOT. Maker site lists prototypes (2007, 2011), a test-track pavement (Leeuwarden 2017), press 2009-2022. No price, distributor, EPD or order route. Catalogue listings date from 2007 and 2010.
**BESE.** Market: SOLD, quote only (dated source: bese-products.com WordPress API shows posts to 2026-09-16; home page modified 2026-01-05). Products: BESE-elements (types 1-3), zip ties, mesh (biopolymer, cellulose), reef paste, tiny reef. Element ~0.455 x 0.922 m. Price not published; the only price in the literature is USD 9.18 per 0.25 m2 mat (Nitsch, 2019-21 deployment). Reach: "20+ countries on five continents" (first-party).
**eLM Zero.** Market: SOLD (self-described, 2025-26): "multiple customer plants" for paving stones; targets Germany, Austria, Switzerland, Netherlands, Nordics. A first test needs ~15 kg. No price.
**OurCarbon.** Market: UNKNOWN. Bioforcetech says offtake is "guaranteed"; catalogue lists masterbatch pigment, screen-print ink, 3D filament, wood stain, concrete sand replacement. Nothing dated, no price.

## 7. Claims and evidence

### "GreenSand olivine removes about 1 kg CO2 per kg"
- status: [FIRST-PARTY], with a [PRIMARY] ceiling
- what the evidence says: stoichiometry Mg2SiO4 + 4CO2 + 4H2O -> 2Mg2+ + 4HCO3- + H4SiO4; 4 x 44.01 / 140.69 = 1.25 t/t for pure forsterite. For the two olivines in the Deltares trial (49% and 35% MgO) the ceiling is 1.07 and 0.76 t/t (§8). The ONCRA protocol applies "0.8-1 kg per kg depending on MgO".
- limits: a ceiling is not a rate. Only the dissolved fraction counts, and that depends on grain size, time, pH and temperature.
- source: Vink, Giesen, Ahlrichs 2022 (Deltares); ONCRA RSC protocol v1.3 section 3.1.1 and Appendix 2.

### "Field trials show olivine keeps its promise" (greensand.com, "Praktijk bewijs")
- status: [PRIMARY] for what the trial found, [FIRST-PARTY] for GreenSand's reading
- what the evidence says: Deltares, Delft campus, two years. 4.04 kg olivine per m2 (about 40 t/ha), 0-3 mm, Norwegian and Spanish olivine plus Canadian wollastonite, rain-fed or wet, planted (rye/barley) or not, mixed-in or on top. 6.0-8.5% of the dose dissolved. Mg:Si in pore water matches the mineral's molar ratio (taken as evidence of weathering). pH +0.2 to +0.5. Average mass loss ~14% attributed to leaching. Grain size dominates; moisture, planting and placement hardly matter. Nickel in pore water elevated for 3-4 months, then not different from reference; plant Ni within food standards by a factor of at least 4.
- limits: **alkalinity and dissolved inorganic carbon were measured but "not used for the interpretation of weathering rates"; weathering is a Mg/Si proxy plus mass balance, not a measurement of CO2 uptake.** One site, two years, one dose roughly 40 times lower per m2 than a 10 cm path layer (§8), and the report cites lower weathering rates at higher doses (ten Berge et al. 2012) and warns that a "weathering shield" of precipitates may make the derived rate too high (recommendation 5). Client TKI Nieuw Gas; GreenSand, Rijkswaterstaat, Wageningen UR and Van Dijk Maasland are partners who "contributed financially and/or in-kind". Deltares is a research foundation, so the data are independent of the seller; the funding is not.
- source: Vink, J.P.M., Giesen, D., Ahlrichs, E. (2022). Olivine weathering in field trials. Deltares 11204378-000-BGS-0002, 24 Nov 2022, 62 pp. Downloaded from greensand.com CDN, accessed 2026-11-29 (pdftotext both modes, ~22.6k words; read summary, 2.2.3, 3.4, conclusions, recommendations).

### "Over 853,000 tonnes of CO2 was captured in small-scale applications in Rotterdam civil construction projects"
- status: [UNSUPPORTED] as written; the number is a [PRIMARY] modelled potential
- what the evidence says: EIT Climate-KIC news item of 17 May 2020 says this. The 2012 Deltares report "Olivijn legt CO2 vast in de gemeente Rotterdam" (1206650-000-BGS-0007, 13 Nov 2012; client Greensand Civiel BV and Van Dijk Maasland BV) gives, in Figure 2, car-equivalents compensated per application per year of 2,132, 1,446, 1,237, 968, 732 and 50 (sum 6,565) at 2.6 t CO2 per car-year; times the 50-year weathering period = 853,450 t. That is modelled uptake if all six applications were adopted across the municipality ("netto", model Plan B CO2 B.V., 93% Mg2SiO4 assumed).
- limits: I did not find the literal "853,000" in the report text, so this is a numerical reconciliation, not a quotation. The EIT item may have drawn it from another Deltares summary. Either way it is potential, not capture.
- source: EIT, "Co-Action carbon capture project opens new field plots", 17/05/2020, https://eit.europa.eu/news-events/news/co-action-carbon-capture-project-opens-new-field-plots ; Den Hamer & Vink, Deltares 2012 (PDF from greensand.com CDN), accessed 2026-11-29.

### "Uithoornlijn removal potential 843 t CO2; certified by ONCRA"
- status: [FIRST-PARTY]; ONCRA certification asserted by GreenSand and Climate Cleanup, registry entry not read
- what the evidence says: more than 900 t halfverharding on tram line 25 (customer Vossloh ETS; project start 2023, in use 2024). 843/900 = 0.937 t/t, at the top of the ONCRA 0.8-1.0 range and at the top of the 2012 Deltares range for halfverharding over 50 years (0.36-0.94, "weathering 85% to 32%"). GreenSand says the olivine was sold at "a high discount in exchange for the CO2 rights", resold as credits on the voluntary market; the customer says the discount decided the order (Joris Jan Gerritse, Vossloh ETS, quoted on greensand.com).
- limits: "potential" is the maker's word. The EPD for the same product class credits 0.269 t/t over its life; the protocol's own timeframe is 30 years and its example table dissolves roughly a quarter of the mass in 30 years (§8). What ONCRA issued, with which holding pool and horizon, I could not see; I could not tell whether 843 t is credits sold, issued, or only potential.
- source: greensand.com/pages/compenseren-co-permanent-uit-de-lucht-langs-de-uithoornlijn; Climate Cleanup, "Climate action that rocks", https://v5.climatecleanup.org/en/news/climate-action-that-rocks; accessed 2026-11-29.

### "ONCRA certifies the credits" (what the certificate certifies)
- status: [PRIMARY] for the protocol text; the scope assessment is mine
- what the evidence says: ONCRA is run by Climate Cleanup Foundation (Amsterdam, a PBO/ANBI). Its Rock-Stored Carbon protocol is "version 1.3 (third internal draft)", January 2025; modelled (Vink and Knops 2023 model, which "cannot be published in full, as it was developed externally"); project timeframe 30 years; "potential credits" issuable once purchase and application of olivine are verified (receipts and photographs suffice for Dutch civil works); 20% holding pool (15% released at verification); monitoring "at least once every ten years" for large projects; an independent certification body verifies the calculations. The home page says ONCRA "is on track for ICVCM and CRCF approval", so not yet approved. Protocol lead author Lieke van Zon; Jos Vink (Deltares: model author and trial lead) listed among contributors; GreenSand and Green Minerals co-author a 2025 Goldschmidt abstract on the protocol (via search result; abstract not opened).
- limits: the model author, the field-trial author and a protocol contributor are the same person; the protocol is a draft; the only implementation named is GreenSand's. The method is modelling by design: the document says direct measurement "often fails to show a sufficiently reliable signal".
- source: Climate Cleanup, Certification Protocol for Terrestrial ERW, v1.3 (Google Docs export, accessed 2026-11-29); https://oncra.org/ (accessed 2026-11-29).

### "Xiriton with olivine: 230-360 t CO2 saved per km of cycle path"
- status: [UNSUPPORTED]
- what the evidence says: the maker's page states ~200 kg CO2 per m3 (miscanthus carbon) and that olivine is only a wear layer in Xiriton asphalt. 230-360 t/km at 0.2 t/m3 needs 1,150-1,800 m3 of Xiriton per km, a 3 m wide path 0.38-0.60 m thick; the maker's own test pavement is 8 cm. At 8 cm and 3 m, one km is 240 m3, i.e. 48 t CO2 stored. The catalogue figure is 5 to 7.5 times that unless it also counts avoided concrete, which it does not say.
- limits: boundary, thickness and width unstated; no EPD. Stored biogenic carbon is released again at end of life under EN 15804 (cf. the wiki's [[Hempcrete]] and [[Bamboo]] pages).
- source: materialdistrict.com catalogue entry; acroniq.nl/uitleg, /index, /toepassingen, accessed 2026-11-29.

### "BESE-elements are biodegradable, carbon neutral, non-toxic, made of potato waste"
- status: [FIRST-PARTY] for composition and "carbon neutral"; [PRIMARY] for degradation rate
- what the evidence says: certificate is OK compost INDUSTRIAL (six months at composting-plant temperatures; BESE says real-world degradation "will typically be slower"). Field mass loss in a Florida lagoon is 7-12% in a year, half-life 4.4-6.7 years (litter bags of fragmented material, which the authors say may overstate speed). BESE's own factsheet: "full degradation may take one to several decades" for some products; type 2 estimated at 2-4 years in temperate climates, "in saltwater ... substantially slower than freshwater".
- limits: no marine-conditions biodegradation standard is cited by BESE. Toxicity rests on the certificate and a Master's thesis on Daphnia and PLA microplastics (Vasilakis 2017, cited by BESE), not on reef-scale monitoring.
- source: BESE biodegradability factsheet 08-07-24, https://www.bese-products.com/wp-content/uploads/2024/07/factsheet_biodegration_08-07-24.pdf; Nitsch et al. 2021 (UCF-hosted PDF), accessed 2026-11-29.

### "BESE-elements restore ecosystems" (independent field evidence)
- status: [PRIMARY]
- what the evidence says: (1) Nitsch 2021, Mosquito Lagoon: BACI, one year; BESE reefs matched plastic reefs and live reference reefs for oyster density by one month; no change in sediment biogeochemistry detected; authors declare no conflict of interest; funding NSF award 1617374 and the Indian River Lagoon National Estuary Program. (2) Witte et al. 2024, subtidal Wadden Sea: six substrates including BESE mats woven with coconut rope; richness higher on wood, granite and shell than on BESE; "hard substrate availability, rather than substrate type" mattered; 20 of 60 cages lost to burial or flushing; BESE's internal structure filled with sediment.
- limits: Nitsch compared BESE with plastic mesh, not with an untreated reef; the restored comparison is two reefs per treatment. Witte concerns a subtidal site where BESE was one of six substrates. The Temmink/Nauta/Fivash intertidal marsh and mussel papers on BESE's list (Nature Communications 2020; J Appl Ecol 2021-2023) were not read; they look like the strongest evidence and should be read before the page is written.
- source: Nitsch, C.K., Walters, L.J., Sacks, J.S., Sacks, P.E., Chambers, L.G. (2021), Sustainability 13(13):7415, doi 10.3390/su13137415; Witte, S., Dickson, J., Franken, O., Holthuijsen, S., Govers, L.L., Olff, H., van der Heide, T. (2024), Restoration Ecology 32(4):e14126; accessed 2026-11-29 (the VLIZ-hosted PDF I opened when searching for Nauta 2023 turned out to be Witte 2024).

### "eLM Zero: net zero CO2, CE-certified, EN 12878"
- status: [FIRST-PARTY]; the standard's scope is from search summaries only
- what the evidence says: EN 12878 (2014 edition, shown as "under review" at BSI per the summary) is titled "Pigments for the colouring of building materials based on cement and/or lime - specifications and methods of test" and covers, among others, elemental carbon. ecoLocked states it is CE-certified under AVCP System 2+ against it, with "up to 8 percent of the cement mass" in structural concrete. Max Bogl slab: 7.15 t in 135 m3 = 53 kg/m3.
- limits: I did not open the standard, the CE certificate or the EPD, and did not confirm how a pigment standard supports structural use. The Max Bogl figure (15 t CO2 from 7.15 t, 2.10 t CO2/t) is 71% of the EPD's 2.96 t/t; the page does not explain the difference.
- source: ecolocked.com/faq, /projects/max-bogl-project, /concrete-manufacturer, /our-technology, accessed 2026-11-29; BSI Knowledge and dinmedia.de listings for EN 12878 via a search summary (not opened).

### "OurCarbon: over 10 t CO2e prevented per t"
- status: [UNSUPPORTED]
- what the evidence says: biochar carbon alone cannot exceed about 3 t CO2 per t (a char at 80% C holds 0.8 x 44.01/12.011 = 2.93 t CO2/t), so more than 7 t of the "10" must be the avoided-landfill-methane counterfactual. Bioforcetech's own page says OurCarbon is biosolids biochar.
- limits: no document found. The wiki already makes the same point about [[Compost on rangeland]] (1.3% of the benefit in the soil, the rest avoided landfill methane).
- source: materialdistrict.com/material/ourcarbon (2022 listing); bioforcetech.com/benefits/ourcarbon, accessed 2026-11-29.

## 8. Arithmetic (mine)

1. **Stoichiometric ceiling.** Mg2SiO4 = 2x24.305 + 28.086 + 4x15.999 = 140.69 g/mol. 4 CO2 = 176.04. 176.04/140.69 = 1.251 t CO2/t. By MgO: 2 CO2 (88.02) per MgO (40.30) = 2.184 t CO2 per t MgO. 49% MgO (Norwegian) -> 1.070; 35% (Spanish) -> 0.764; 37% -> 0.808, which matches the protocol's worked example "approx. 0.81", so the protocol's Appendix 2 arithmetic survives.
2. **GreenSand cumulative.** 8,659 / 91,930 = 0.0942 t/t = 94 kg CO2/t (9.4% of a 1 t/t claim). Basis: models with grain size and quantity; mixes gardens and infrastructure; ages differ.
3. **Uithoornlijn.** 843 / 900 = 0.937 t/t (a maximum, since "ruim 900"). Equal to the top of the ONCRA range and of the 2012 Deltares halfverharding range (0.94). The lower bound of that range is 0.36.
4. **EPD sum checks.** 0-6 mm: A1 6.22 + A2 45.7 + A3 0.256 = 52.2; + A4 11.9 + A5 4.03 + B1 (-269) + C ~0.0004 + D (-4.39) = -205.3 vs stated -205. OK. 0-2 mm: A1-A3 = 68.9, A4 12.5, A5 18.5, B1 -532, D -13.7 -> -445.8 vs stated -445. OK within 1 kg (the A3/A4/A5 column assignment is reconstructed from a garbled PDF layout; B1, D and totals are unambiguous). So the credited uptake is 0.269 t/t (0-6 mm) and 0.532 t/t (0-2 mm); production and transport (mostly A2 at 45.7 kg/t) are a fifth to a quarter of the uptake before end of life. Boundary: cradle to gate with options, C and D; 100-year life (from the MKI page); B1 holds the uptake.
5. **Deltares trial to CO2.** 6.0-8.5% x 1.070 = 64-91 kg CO2/t (Norwegian); x 0.764 = 46-65 kg/t (Spanish); an upper bound (all dissolved Mg leaving as bicarbonate) for a 0-3 mm grade at 40 t/ha after two years. The map's 94 kg/t sits in the same order of magnitude, though for different grades, doses and ages. Half dissolved at 42 yr: 0.5 x 1.07 = 0.53 t/t.
6. **Dose extrapolation.** Trial dose 4.04 kg/m2. A 10 cm halfverharding layer at ~1.5-1.6 t/m3 is 150-160 kg/m2, 37-40 times higher (bulk density not stated by the maker; my assumption, for scale only). The report cites lower weathering rates at higher doses.
7. **853,000.** 2,132 + 1,446 + 1,237 + 968 + 732 + 50 = 6,565 car-equivalents/yr. 130 g/km x 20,000 km = 2.6 t/yr (stated under the figure). 6,565 x 2.6 = 17,069 t/yr; x 50 yr = 853,450 t. Matches 853,000.
8. **Protocol example table.** 100,000 kg olivine; year 1 dissolves 1,519 kg, falling to ~890 kg/yr by year 14 (sum of the first 14 yearly values 14,177 kg); with ~800-870 kg/yr over years 15-30 the 30-year total is roughly 27-28 t, about 27% of the batch. At 0.81 kg/kg that is about 0.22 t CO2/t. The batch's grain size and MgO are not stated and not tied to a GreenSand product; indicative only. It sits close to the EPD's 0.269.
9. **Xiriton.** 120 kg x 0.48 = 57.6 kg C; x 44.01/12.011 = 211 kg CO2/m3 (maker says ~200: survives). Cycle path: 360,000 kg / 200 = 1,800 m3/km; 230,000 / 200 = 1,150 m3/km. At 3 m wide that is 0.38-0.60 m deep; at the 8 cm test pavement, 240 m3/km x 0.2 t/m3 = 48 t/km. (3 m width is my assumption; Dutch cycle paths run roughly 2.5-4 m.)
10. **eLM Zero.** 7.15 t x 2.96 = 21.2 t CO2 expected from the EPD vs 15 t stated (71%). 7,150 kg / 135 m3 = 53 kg/m3 (inside the brief's 30-90). At ~2,400 kg/m3 concrete, 135 m3 = 324 t, so 2.2% of mass (inside the stated 1-5%).
11. **BESE cost and decay.** 9.18/2.43 = 3.78x, a 278% increase; the paper prints "377.8% increase", which is the ratio expressed as a percentage, not the increase. Half-life check from the 12-month figures alone: ln2 / -ln(1-0.12) = 5.4 yr; ln2 / -ln(1-0.08) = 8.3 yr, against the stated 4.4-6.7 yr (which also uses the 6-month data; I did not reproduce their constants). I could not reconcile the stated rate "3.08 mg per day" with a ~5 g sample and 8-12% annual loss (1.1 g/yr would be ~22%); probably a sample-mass or unit detail in the paper's tables.
12. **OurCarbon.** 0.8 x 44.01 / 12.011 = 2.93 t CO2 per t at 80% C; 10 - 2.93 = 7+ t from the counterfactual.
13. **BESE projects.** 133 / 2 yr = 66 per year; "50+" is consistent as a floor.

## 9. Verification analysis (README taxonomy)

- **EPD (LBP Sight, EN ISO 14025 external verification, NMD method).** Threshold/declaration verification of a modelled LCA: confirms the calculation followed the rules, not that the credited uptake occurs. Independent verifier, paid by the seller. The uptake in module B1 is itself a model. Same lesson as the Cork EPD in the README: verification confirms a declaration followed the standard.
- **ONCRA certificate.** Measured-and-modelled in name, **modelled in practice**: the protocol says measurement is not feasible and relies on a model whose author also ran the field trial; the certifier is a non-profit that advises removers and certifies them ("trust ... so projects can secure funding faster"). An independent certification body checks the calculation. Status: protocol is a third internal draft; ONCRA is "on track" for ICVCM and CRCF approval, i.e. not approved as of 2026-11-29. No weathering monitoring is required for small projects and only every ten years for large ones. A new case for the README: **a certificate on a model whose evidence base is a single two-year trial partly funded by the first seller**. Compare [[Soil carbon verification]] and [[Durable carbon removal]].
- **SGS/Eurofins asbestos checks, ISO 9001/14001/EMAS on mines.** Chemistry and management-system certificates; threshold-based. They say nothing about the weathering claim or the land at the quarry.
- **Deltares field trial.** Independent measuring institution, partner-funded; the closest thing to outcome measurement here, but of a pilot plot and a proxy.
- **BESE: OK compost industrial.** Threshold-based in a different environment (compost plant) from the claim (sea). Independent academic monitoring exists (UCF; NIOZ/Groningen authors), outcome-style but short and small.
- **eLM Zero: CE (AVCP 2+), EN 12878, EBC for the processing hub, Carbonfuture/CSI C-Sink, CERES.CERT audits, Cula MRV.** Threshold-based at kiln and factory (same structure as [[European Biochar Certificate]] and [[Durable carbon removal]]): permanence assumed, not measured. The CE route is a pigment standard, so its scope may not match use as an admix replacing cement or aggregate (to be confirmed).
- **The land the inputs come from.** For the quarries (Spain, Norway, Italy, Turkey) there is only ISO 14001/EMAS management-system language: no site, land-take or after-use data. "A certificate on the material is not a certificate on the land" (README) applies.

## 10. People, organizations, projects (still operating, 2026-11-29)

- **GreenSand** (Enkhuizen; founded 2009 by Eddy Wijnker on the idea of Prof. Olaf Schuiling, now deceased per the site's memorial). Operating: yes (2026 site, shop; sells shares from EUR 15 online). The crowd-investment programme means the commercial interest in the narrative is explicit.
- **Deltares**, Jos Vink (model author and trial lead, also named among ONCRA protocol contributors). **Climate Cleanup Foundation / Oncra** (Amsterdam, PBO). **Vossloh ETS** (customer, Uithoornlijn and NS Arnhem). **Van Dijk Maasland**, **Rijkswaterstaat**, **Wageningen UR** (trial partners). **Green Minerals** (contributor).
- **Acroniq / Xiriton** (pioneer Casper de la Rie named on the site). Operating: website live; last media item 2022; no product activity dated after that in what I read.
- **BESE B.V.** (Culemborg; Malenthe Teunis, Karin Didderen (R&D), Brenda van Doorn-Deden). Operating: yes (news to 2026-09-16). Partners: NIOZ, Utrecht University, **Rodenburg Biopolymers** (Solanyl compounder), ENEXIO, TU Delft. Awards (catalogue, first-party): Circular Innovation Challenge 2018, Jan Terlouw Innovation Prize 2020.
- **ecoLocked GmbH** (Berlin). Operating: yes (2025 projects). Customers: Max Bogl (Tauernfeld slab), Markgraf (Kemnath training centre, "cutting concrete CO2 by more than 60%", first-party). MRV: Carbonfuture, Cula Technologies. Standard: CSI Global C-Sink (audited by CERES.CERT).
- **Bioforcetech Corporation** (South San Francisco; Italian operations in Mezzago). Operating: yes ((c) 2025 site).

## 11. Leads not chased, and single-email questions

- ONCRA registry entries for Uithoornlijn and NS Arnhem (registry.oncra.org is client-rendered; project IDs unknown). **Email to info@greensand.nl or act@climatecleanup.org: "For the Uithoornlijn project, how many credits were issued, how many sold, at what price, and what weathering fraction and horizon sit behind the 843 t figure?"**
- Full EPD ReTHiNK-39658 (NIBE/LBP Sight) for the B1 scenario text (which horizon, which grain-size model); only the "short" report was read.
- Vink and Knops 2023, Minerals 13(2):235, the model paper (named in the protocol; not opened); the protocol says the full model is unpublished.
- Deltares 2012: confirm whether "853,000" appears in a summary or appendix (only a figure reconciliation was done).
- BESE: Temmink et al. 2020 Nature Communications; Temmink 2021 J Appl Ecol (life-cycle-informed restoration); Nauta et al. 2023 J Appl Ecol; Hanke et al. 2026 (Environments, plastic vs biodegradable in oyster breakwaters); Womacks 2026. **Email to info@bese-products.com: "What is the composition by mass of BESE-elements type 1, 2 and 3 (starch, PLA, PBS, PHA, additives) and which marine biodegradation test, if any, has each passed?"**
- Whether biodegradable reefs fall under the OSPAR inert-material guidance the wiki's [[Osborne Reef]] page mentions.
- eLM Zero EPD, CE certificate, a reading of EN 12878 for the "up to 8% of cement mass" basis; the Carbonfuture registry for ecoLocked credits; whether sewage-sludge char is EBC-eligible.
- Xiriton: the 2009 "Groen beton" competition article (Cement magazine) as the possible origin of the 230-360 t figure.

## 12. Could not reach

- **mdpi.com** (Nitsch 2021): 403 on the first request via WebFetch, not retried; read the UCF-hosted copy instead.
- **milieudatabase.nl** (the "negatieve milieukosten" product card): 404 twice (WebFetch and curl); not retried. EPD read from GreenSand's own CDN instead.
- **store.patch.io** greenSand listing: 404 once (WebFetch); not retried. Whether GreenSand lists on Patch is unconfirmed (only a search-result title).
- **bese.nl**: no connection on both hosts; the working domain is bese-products.com.
- **registry.oncra.org project pages; greensand.com certificate product page**: page shells fetched but data are JavaScript-rendered or the body empty (18 bytes); nothing read.
- **nature.com/articles/s41467-020-17438-1** (Temmink 2020): 404 on the one try with a guessed URL.
- No paywalled source was worked round; no user-agent spoofing.
- **Budget overrun.** The brief set about 45 fetches/searches. I made 8 searches, 3 WebFetch calls and roughly 70 plain HTTP requests (most from greensand.com: about 14 pages and 6 PDFs, which hold the primary documents). Material 3 got about 12 requests against a cap of 6. Token cost per phase is not measurable from inside the run; the call counts are the measured quantity.

## 13. Source list (opened 2026-11-29)

1. Vink, J.P.M., Giesen, D., Ahlrichs, E. (2022). *Olivine weathering in field trials: Effect of natural environmental conditions on mineral dissolution and the potential toxicity of nickel.* Deltares report 11204378-000-BGS-0002, 24 Nov 2022. https://cdn.shopify.com/s/files/1/0549/3696/1137/files/Praktijk-onderzoek-olivijn-deltares-11204378-000-BGS-0002-Olivine-weathering-in-field-trials-DEF-min.pdf?v=1672217314
2. Den Hamer, D., Vink, J. (2012). *Olivijn legt CO2 vast in de gemeente Rotterdam.* Deltares 1206650-000-BGS-0007, 13 Nov 2012 (client: Greensand Civiel BV, Van Dijk Maasland BV). https://cdn.shopify.com/s/files/1/0549/3696/1137/files/onderzoek_deltares_olivijn_legt_co2_vast_in_de_gemeente_rotterdam.pdf?v=1659361773
3. Climate Cleanup Foundation (2025). *Certification Protocol for Terrestrial Enhanced Rock Weathering Based on the Rock Stored Carbon metric*, v1.3 (third internal draft). https://docs.google.com/document/d/104HLloWqRsUt3efH4wRCEEdc0ShmbzFP/export?format=pdf
4. NIBE / LBP Sight. *Halfverharder greenSand, fractie 0-6 mm, Olivijn*, ReTHiNK-39658, issued 2023-08-28 (short report). https://cdn.shopify.com/s/files/1/0549/3696/1137/files/39658-halfverharder-greensand--fractie-0-6-mm--olivijn-202308281018-short_1.pdf
5. NIBE / LBP Sight. *Brekerzand greenSand, fractie 0-2 mm, Olivijn*, ReTHiNK-39770 (short report). https://cdn.shopify.com/s/files/1/0549/3696/1137/files/39770-brekerzand-greensand--fractie-0-2-mm--olivijn-202308281019-short_1.pdf
6. greenSand pages (all https://greensand.com/pages/...): onze-oplossing-co2-kaart; onze-oplossing-mki; onze-oplossing-impact-van-greensand; over-olivijn-werking-olivijn-steen; over-olivijn-onderzoek-bewijs; over-olivijn-herkomst-olivijn; over-olivijn-kwaliteitsgarantie; compenseren-co-permanent-uit-de-lucht-langs-de-uithoornlijn; compenseren-ns-arnhem-spoor-naar-co2-vrije-toekomst; compenseren-co2-compensatie.
7. Climate Cleanup, "Climate action that rocks", https://v5.climatecleanup.org/en/news/climate-action-that-rocks ; "Rock Stored Carbon Protocol in practice", https://v5.climatecleanup.org/en/news/rock-stored-carbon-protocol-in-practice ; Oncra home https://oncra.org/ ; registry shell https://registry.oncra.org/
8. EIT Climate-KIC (2020-05-17). *Co-Action carbon capture project opens new field plots.* https://eit.europa.eu/news-events/news/co-action-carbon-capture-project-opens-new-field-plots
9. Acroniq: https://acroniq.nl/ ; /uitleg/ ; /toepassingen/ ; /index/ ; /persberichten/ ; /knowhow/
10. BESE: https://www.bese-products.com/ ; /biodegradable-products/ ; /biodegradable-ecosystem-engineering-products-bese/ ; /scientific-publication-ecosystem-restoration/ ; /about-bese/ ; /ecosystem-restoration-projects/ ; factsheet https://www.bese-products.com/wp-content/uploads/2024/07/factsheet_biodegration_08-07-24.pdf ; WordPress posts API (dates only).
11. Nitsch, C.K., Walters, L.J., Sacks, J.S., Sacks, P.E., Chambers, L.G. (2021). Biodegradable Material for Oyster Reef Restoration: First-Year Performance and Biogeochemical Considerations in a Coastal Lagoon. Sustainability 13(13):7415. https://sciences.ucf.edu/biology/abl/wp-content/uploads/sites/16/2021/07/Nitsch-et-al.-2021.pdf
12. Witte, S., Dickson, J., Franken, O., Holthuijsen, S., Govers, L.L., Olff, H., van der Heide, T. (2024). Enhancing ecological complexity in soft-bottom coastal ecosystems: the impact of introducing hard substrates. Restoration Ecology 32(4):e14126. https://www.vliz.be/imisdocs/publications/70/406870.pdf
13. MaterialDistrict catalogue entries (local copies): greensand, xiriton, xiriton-with-olivine, bese-elements, elm-zero, ourcarbon, ourcarbon-black, solanyl-2.
14. ecoLocked: https://www.ecolocked.com/ ; /faq ; /our-technology ; /concrete-manufacturer ; /carbon-credit ; /projects/max-bogl-project
15. Bioforcetech: https://bioforcetech.com/ ; https://bioforcetech.com/benefits/ourcarbon
16. EN 12878 scope: web-search summary of BSI/DIN/AFNOR listings (BSI Knowledge, dinmedia.de); the standard was NOT opened.
