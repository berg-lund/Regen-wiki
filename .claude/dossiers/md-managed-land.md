# Dossier: managed-land boards and panels ("harvest as management" cluster)
Compiled: 2026-11-29
Research question: which of these catalogue materials are on the market, what has been published about
each with numbers, and do they belong in a wiki on regenerative materials?

Contract: `.claude/prompts/CATALOGUE-MATERIALS.md`. Corpus: seven harvested MaterialDistrict pages in
`md/pages/` (not re-fetched) plus maker, certifier and primary documents found by search.
Effort: 18 web searches, 16 WebFetch calls, about 40 direct downloads (PDF/HTML pulled by curl, mostly
bundled follow-ups to a lead). That is above the "about 50" cap if curl pulls are counted; most of the
overshoot is Nabasco (EPDs, fire report, datasheet, brochure, reference list, WUR catalogue, SBIR sheet,
NI report) because that is where the primary documents actually were.

## 0. Corrections to the brief

1. **Nabasco 8040 is not the product with the numbers.** Every primary document (EPD, fire classification,
   datasheet, brochure) is for **Nabasco 8012 Reed** and **8012 Fire**. 8040 appears in only two places I
   could open: NPSP's own Dec 2024 slide deck (as a *future* certification target: "Certifying Nabasco 8040
   for different uses", listed under "> 2026 / 100% Bio-Based") and in the *title* of the LCA background
   report behind the EPDs (8012 Reed, 8012 Fire, 8040). No 8040 composition, EPD, datasheet or fire report
   was found. The MaterialDistrict 8040 card even says so by implication: its only fire figure (B-s1,d0) is
   headed "Nabasco 8012". The brief said the cards state the fire class belongs to 8012; confirmed.
2. **The "reed harvesting waste" is not a paludiculture or nutrient-removal supply.** The maker names the
   sources: reed and grass cuttings from a water board (Waternet, Amsterdam), "reed from a local reed cutter",
   cellulose from sewage-works screenings (toilet paper), calcite from drinking-water softening. Nothing
   claims the cut does anything for the reedbed. The regenerative frame is the wiki's, not Nabasco's.
3. **Reed is a minor ingredient.** EPD composition by mass: bio fibres 11.5% (8012 Reed), 8.0% (8012 Fire);
   resin 31.4% / 30.3%; filler 48.1% / 54.5%. Biobased content 24.3% / 20.4%. "Up to a 100% biobased"
   (card for 8040) is a target, not a published property of any listed grade.
4. **Reduco is not (only) willow.** Its founder says the first panels were willow residues; the company's
   later and current story (Dec 2025 trade interview) is aubergine/eggplant stalks from a Zevenbergen
   nursery, with **production on hold** until the market and funding appear. Rabobank (June 2026) is said
   in a search summary to describe "pressed residual wood" treated with natural minerals; I could not open
   it (403). The catalogue's "pruned Nordic willow" is a different, older feedstock claim.
5. **The Matís/Zenodo lupine paper is about food packaging, not fibreboard**, and its full text is
   `access_right: restricted`. The 30,000 t figure is its abstract's own assertion, with no source or
   method in the abstract. A separate primary document gives the area (see §8).
6. **The "EUR 37.50–62.50 per panel quoted by the Nieuwe Instituut" for SeaWood could not be found or
   verified.** The maker's own shop prices only sample boxes. Treat as UNSUPPORTED.
7. **PHEE is not just a 2018 student start-up.** phee.gr is live (accessed 2026-11-29), sells to architects,
   lists an Adidas store in Athens and Deloitte Patras offices, and publishes a composition and a
   bio-based-content certification (ASTM D6866). The catalogue page (2018) understates it. The maker's own
   composition contradicts the catalogue's "biological resins" (resin is 62% by mass, only ~27% biobased).
8. **Van Vliet Kastanjehout: could not confirm it exists today.** Its domain serves a TLS certificate for a
   different hostname (see §12). Product facts below are generic chestnut, not Van Vliet.

## 1. Summary

Across the cluster the harvest is a **by-product or a waste stream in every case, and no maker publishes
any measurement of the land it comes from**. The wiki's standing test is not met by any of them; the
honest finding for Nabasco is that the reed is 11.5% of a polyester-resin panel and that the one thing
the wiki can add is a verified, boundary-stated EPD for the *other* 88.5%.

- **Nabasco** has the strongest paper trail of the seven: an SGS-reviewed EPD (EN 15804+A2, NMD method,
  cradle to grave A–D, dated 28 Nov 2024), an Efectis fire classification (B-s1,d0, April 2025, 8 mm tile,
  specific substructure) and a maker datasheet. All for 8012, none for 8040. 18 listed projects totalling
  3,914 m² by my sum; at 6 mm that is roughly 4–5 t of reed in twelve years, about one hectare of winter reed.
- **Lupine** is the most interesting ecology: a legume deliberately seeded on Icelandic sands from 1945,
  now **299 km² (2017, Náttúrufræðistofnun)** and growing about 10% between maps. The "30,000 t/yr accessible"
  figure is **about 1 t per hectare** when set against that area, and the board exists only as research
  samples with no published values.
- **SeaWood, Reduco, voorBIJ, PHEE, chestnut**: TABLE-ONLY or NO. Missing species, missing numbers or
  missing evidence of trading.

## 2. Verdict table

| Material | Maker | Verdict | Market (dated) | Numbers | One-line reason |
| --- | --- | --- | --- | --- | --- |
| Nabasco 8040 / 8012 biocomposite facade | NPSP B.V. / Nabasco Products B.V., Delft NL | **PAGE** (short; under 8012, 8040 flagged) | SOLD B2B, project-based (maker reference list Sep 2026; shop sells samples only, 2026-11-29). 8040 specifically: PILOT/UNKNOWN | THIRD-PARTY for 8012 (EPD reviewed by SGS; Efectis fire report). NONE for 8040 | Reed is 11.5% of mass; EPD for a different grade; nothing measured on any land |
| Lupine fibreboard | Efnasmiðjan ehf with Matís, Iceland | **PAGE** (stub, plant-first) or TABLE-ONLY if no appetite | PILOT (research samples; project listed as ongoing, 2020 start) | PROSE-ONLY for the board; THIRD-PARTY (state mapping) for the plant area | Interesting invasive-legume case; board has no published values; harvest-as-control has no measured outcome |
| SeaWood Materials | BlueBlocks BV / SeaWood Materials, Utrecht NL | **TABLE-ONLY** | SOLD as samples only (shop, 2026-11-29); panels made-to-order UNCONFIRMED | PROSE-ONLY (one cone-calorimeter "Class D indication") | No species, no source, no composition, no price |
| Reduco willow composite | Reduco / Beyond Wood coop, Zevenbergen NL | **TABLE-ONLY** (or NO) | PILOT; production on hold per Dec 2025 interview | NONE | Catalogue feedstock does not match maker's current story |
| voorBIJ roadside grass paper | Waardewenders bv, NL | **TABLE-ONLY** | UNKNOWN (not checked at maker; small product) | PROSE-ONLY (35 kg grass per 100 kg paper, basis unstated) | Verge-cutting-and-removal is a real biodiversity practice, but no data tie it to this product |
| PHEE seagrass board | PHEE, Patras GR | **TABLE-ONLY** | SOLD (maker site live and showing projects, 2026-11-29; no price/MOQ) | FIRST-PARTY (composition 38/62; ASTM D6866 55% biobased; no test values) | Beach-wrack removal is contested; no numbers on the beaches |
| Chestnut | Van Vliet Kastanjehout, NL | **TABLE-ONLY** (cleft chestnut stays on the wanted list) | UNKNOWN (maker site unreachable) | NONE for this maker | Only generic chestnut facts found |

## 3. Proposed pages

**Nabasco biocomposite facade panels** (Materials). What it says: the first reed-containing board in this
wiki that is made with reed as a filler, not as a roof or insulation, and it carries a verified EPD:
10.7 kg/m² at 6 mm, 11.5% reed, 31.4% polyester resin, 24.3% biobased, A1–A3 +10.5 kg CO2e/m², whole life
+15.9 with credits, because biogenic carbon is released again in the end-of-life scenario (the same
production-negative / lifecycle-positive pattern as Hempcrete and Bamboo, here without even the production
negative being large). Honest limits: no land measurement, EPD is 8012 not 8040, "100% biobased" is a
target, fire class applies to a single 8 mm variant. Link to Reed - Phragmites (the cut-season question
remains unanswered: the fibre is chopped for a moulded compound, so a summer cut may not be disqualifying,
but nobody states the season).

**Lupine (Alaska lupine, Iceland)** (Materials, stub). What it says: a nitrogen-fixing legume imported
1945 to hold sand, now 299 km² and counted as invasive; the case for a fibre product rests on a 30,000 t/yr
"accessible biomass" claim that is about 1 t/ha. Limit: no board property values and no vegetation outcome.
It would pair naturally with Typha and Woody plant encroachment. Alternative: TABLE-ONLY.

**Do not write** pages for SeaWood, Reduco, voorBIJ, PHEE or chestnut on this evidence. If a page on
Posidonia banquettes is ever wanted, it should start from the POSBEMED guidelines (§11), not from PHEE.

## 4. Composition by mass, three sources (table)

| Material | (a) Catalogue | (b) Maker | (c) Independent | Disagreement |
| --- | --- | --- | --- | --- |
| Nabasco 8012 Reed | (8040 card) "regional residual biomass such as reed harvesting waste, combined with recycled mineral components"; "up to 100% biobased" | EPD (maker-commissioned, in-house data): bio fibres 11.5%, fillers 48.1%, resins 31.4%, others 8.9% (sum 99.9%); biobased 24.3%; density 1789 kg/m3. Datasheet: "partly biobased unsaturated polyester resin, filler reinforcements and natural fibres" | SGS Search Consultancy reviewed the LCA background report (29 Oct 2024); the composition is the maker's data, reviewed, not independently analysed | Card says 100% biobased; EPD says 24.3% |
| Nabasco 8012 Fire | (card: fire class B-s1,d0 attributed to "8012 panels") | EPD: bio fibres 8.0%, fillers 54.5% (fire-retardant filler per datasheet), resins 30.3%, others 7.2% (sum 100.0%); biobased 20.4% | Efectis classification (April 2025): "natural fibres, resin (partly bio-based), fillers from residual flow sources", approx. 1700 kg/m3 at 8 mm; composition "according to the sponsor" | Density 1789.8 (EPD) vs ~1700 (Efectis); thickness 6 mm (EPD) vs 8 mm (fire class applies) |
| Nabasco 8040 | up to 100% biobased | not published; deck lists 100% bio-based certification as a post-2026 target | none | UNKNOWN |
| Lupine fibreboard | Alaska lupine aerial growth; "100% biodegradable"; binder not stated | Matís project page: "no external binders or additives" (page states this, no data) | none (full Zenodo text restricted) | binder: none claimed, not checked |
| SeaWood | "seaweed and waste cellulose"; "no additional binding agent" | Site: "seaweed and plant-based residual streams"; "no binders added"; one project mentions tomato-plant residue and flax in a stool seat | none found | species, ratio, fibre all unstated everywhere |
| Reduco | "fast-growing European willow and plant-based binders", "mineral enhancement", "100% biobased" | reduco.eu: Dutch willow residual streams; "free of plastic and glue" (page text) | trade press: willow first, aubergine stalks later; Rabobank snippet: treated with natural minerals and plant nutrients | feedstock differs by source; binder never named |
| PHEE | "leaves of Posidonia oceanica and biological resins" | phee.gr: 38% upcycled biomass, 62% bio-based thermoset resin, 55% total bio-based content (ASTM D6866) | none | catalogue "biological resins" vs resin 62% of mass, ~27% of which is biobased (my arithmetic, §8) |
| voorBIJ | "recycled paper with fibres from roadside clippings"; 35 kg fresh grass per 100 kg paper | not read (maker site not opened) | WUR GO-Grass material describes grass paper in general, no voorBIJ figures | basis of the 35 kg (fresh vs dry) unstated |
| Chestnut | "grown in special forests in England and France" | not reached | generic suppliers cite FSC hardwood forests in France and England | cannot tell |

## 5. Numbers inventory

### Nabasco (8012 Reed, 8012 Fire; 8040 has none)

| Claim | Value | Who measured | Standard / ID | Year | Scope | Document |
| --- | --- | --- | --- | --- | --- | --- |
| Reaction to fire | B-s1,d0 (FIGRA0.2MJ 24 W/s, THR600s 3.4 MJ, TSP600s 40 m2 as extracted; class B limits 120 W/s and 7.5 MJ) | Efectis Nederland BV (accredited lab per its letterhead; I did not verify accreditation scope), sponsor NPSP | EN 13501-1:2018; tests EN 13823 and EN ISO 11925-2; 2025-Efectis-R000249, tests R000248 and R000250 | Apr 2025 | 8012 Fire, **8 mm** flat tile, 1700 kg/m3, on pine frame, 120 mm air gap, rubber seal. "Not type approval or certification" | Efectis PDF via nabasco.nl downloads |
| Cradle-to-grave EPD, GWP | 8012 Reed: A1-A3 +10.5; A4 0.233; A5 0.776; C2 0.212; C3 4.88; C4 0.806; D -1.51 kg CO2e/m2 (A-C 17.4; A-D 15.9). 8012 Fire: A1-A3 +12.6; A-C 18.2; A-D 17.0 | Agrodome B.V. (LCA author, with LCAnext), data from NPSP; external review SGS Search Consultancy (Martijn van Hövell, 29 Oct 2024) | EN 15804+A2; NMD Bepalingsmethode v1.1 (Mar 2022); SimaPro 9.5; NMD 3.8 / ecoinvent 3.6; programme Stichting Nationale Milieudatabase | Release 28 Nov 2024; valid 5 yrs | 1 m2, 6 mm, 10.7 kg, uncoloured; excludes support frame, screws, B6/B7 | nabasco.nl EPD page, two PDFs |
| EPD boundary note | biogenic CO2: -4.60 at A1-A3, +0.751 A5 (packaging), +3.08 C3, +0.77 C4 = 0.00 net; fossil A1-A3 14.1; luluc 1.02 | as above | as above | 2024 | EoL scenario: panels 80% incineration, 20% landfill; no maintenance in use | same |
| Biogenic carbon stored | 1.05 kg C = 3.85 kg CO2 per m2 (Reed); 0.85 kg C = 3.11 (Fire) | as above | as above | 2024 | in product, excl. packaging 0.20 kg C | same |
| Flexural strength / modulus | 32 MPa / 7.48 GPa; flexural strain 0.67% | maker (datasheet says indicative, pressed plates, room temperature) | ISO 14125A | Feb 2025 (v9) | 8012 Fire | datasheet PDF |
| Density; impact; water absorption; expansion | 1.78 g/cc; 3.8 kJ/m2 (Charpy); 0.6% (48 h, 23 C); 40 x10-6/K | maker | ISO 1183, 179, 62, 11359-2 | 2025 | 8012 Fire | same |
| Service life | EPD RSL >50 yrs; Water Europe factsheet >50 yrs; datasheet and brochure "more than 30 years" technical; SBIR sheet: 25 years "not yet demonstrated" | maker (all) | none | 2024-2026 | 8012 | EPD, WE 88/90, datasheet, brochure, SBIR sheet |
| Warranty | 10 years against manufacturing defects | maker | n/a | 2026 | cladding | brochure |
| Biobased content | 24.3% (Reed), 20.4% (Fire) | maker data in EPD | none cited; **ASTM D6866 or similar not mentioned** | 2024 | mass basis stated as "Biobased content" without method | EPD |
| ">80% waste based, 100% recyclable, low CO2" | prose | maker (Water Europe marketplace listing) | none | 2024 | 8012/8020 | WE product 88 |
| Leaching and health risk | "all leaching values remained below the applicable risk limits"; eco-efficiency per kg lower than hardwood, per m2 of bank protection higher | TU Delft (research partner) | PEC/PNEC; QCRA/QMRA | ~2022-24 | bank protection and facade prototypes | WE case study 37 (summary only, TU Delft report not found open) |
| LCA vs hardwood | footprint "at least equal and in some cases lower" | maker/consultant | none stated | Dec 2024 | bank protection (timber/composite piling) | SBIR public summary |
| Installed area | 18 projects, 3,914 m2 by my sum (2014-2026) | maker | n/a | Sep 2026 | maker's own list | references PDF |

Grade: **Numbers: THIRD-PARTY for the EPD (reviewed) and the fire class (accredited lab, sponsor-paid); FIRST-PARTY datasheet for mechanical values; NONE for 8040.**

### Lupine fibreboard

| Claim | Value | Who | Standard | Year | Scope | Document |
| --- | --- | --- | --- | --- | --- | --- |
| "At least 30,000 t accessible biomass per year, south Iceland" | 30,000 t/yr, fresh or dry unstated | Matís (S. Jensen, R. Jónsdóttir), abstract only | none | 2022 | south Iceland | Zenodo 6798025 abstract |
| Board performs like LDF/MDF | "similar" | catalogue; no values | "standard test results" unspecified | 2025 | samples | catalogue |
| Area of lupine in Iceland | 299 km2 (2017 map; 314 km2 on the earlier map; +10% on like-for-like) | Náttúrufræðistofnun Íslands (state institute), Guðjohnsen and Magnússon | air photo mapping 2007-2017 | 2019 | national | NÍ-19001 |
| Projected spread | 2%/yr to under 1,000 km2, 5%/yr to about 4,000 km2 in 50 years | same | "modest assumption" per the report | 2019 | national | NÍ-19001 |

Grade: **PROSE-ONLY (board); THIRD-PARTY (plant area).**

### SeaWood

| Claim | Value | Who | Standard | Scope | Document |
| --- | --- | --- | --- | --- | --- |
| Fire | "Class D", from a cone calorimeter "indication" | maker | not stated; no report | wall tile | seawoodmaterials.com/wall-tiles |
| Tile size, thickness | 300x600 and 600x600 mm; 3.5 +/-0.2 and 5.0 +/-0.2 mm (page also says "four panel sizes") | maker | none | wall tile | same |
| Seat panel thickness | 16 mm | maker | none | stool | /innovation |
| Sample prices | 5-piece box EUR 27.95 ex VAT (33.82 incl.); duo box 14.00 (16.94); shipping 5.99 | maker | n/a | samples | homepage |
| "EUR 37.50-62.50 per panel" | UNSUPPORTED | Nieuwe Instituut, per the brief | n/a | n/a | not found |

Grade: **PROSE-ONLY.**

### PHEE, voorBIJ, Reduco, chestnut

| Material | Claim | Value | Who | Document | Status |
| --- | --- | --- | --- | --- | --- |
| PHEE | composition | 38% biomass, 62% bio-based thermoset resin; 55% total bio-based | maker | phee.gr | FIRST-PARTY |
| PHEE | biobased content | ASTM D6866 (radiocarbon method; lab not named) | maker | phee.gr | FIRST-PARTY, certificate not seen |
| PHEE | beach-wrack problem | 300 t per municipality; EUR 30,000 per municipality | maker pitch deck | career.unipi.gr phee_pitchdeck.pdf (2017) | FIRST-PARTY |
| PHEE | scale | "100 tonnes of seagrass recycled", 3 yrs R&D, 8 awards, "$40k turnover from B2B sales so far" (my reading of a garbled layout) | maker pitch deck 2017 | same | FIRST-PARTY, 2017 |
| voorBIJ | grass share | 35 kg fresh grass per 100 kg paper | maker via catalogue | MaterialDistrict | FIRST-PARTY, basis unstated |
| Reduco | all claims | no numbers | maker | reduco.eu | NONE |
| Chestnut | durability class | sources conflict: class 2 (retailer page), I-II (one stake), III (one fence) | retailers | search summaries, not opened | UNSUPPORTED for this maker; EN 350 itself not opened |

## 6. Market card

All dated 2026-11-29 unless stated.

- **Nabasco.** Market: **SOLD (B2B, to specification); 8040 PILOT/UNKNOWN.** Who: Nabasco Products B.V. and NPSP B.V., Schieweg 15A-10, Delft; sales@nabasco.nl; the shop at nabasco.nl sells a sample set (4 coasters) at EUR 35.95 incl. VAT and nothing else. Form: 600x600 mm panels (standard), 3D tiles up to 0.40 m2 and 1 m, 4-25 mm (Fire: min. 8 mm), RAL colours through the mass above 100 m2 (brochure) or 1,000 kg (Water Europe listing); custom aluminium moulds quoted per project; no panel price published. Countries: NL, one Danish project, TU Eindhoven in Dubai (2018). 10-year warranty. Maker's pilot factory Delft; dough made in-house, pressing partly with a partner in an EU neighbour country. Dated source: references list "September 2026", brochure 15 Jun 2026.
- **Lupine.** Market: **PILOT.** Efnasmiðjan ehf is a partner in Matís's "Lupine in a new light" (Tækniþróunarsjóður Sproti grant, start 2020, listed as ongoing, project manager Sophie Jensen). No product, price or seller found. Catalogue entry dated 21 Feb 2025.
- **SeaWood.** Market: **SOLD as samples; panels UNCONFIRMED.** seawoodmaterials.com (BlueBlocks moved there). Veneer and wall tiles, sample boxes EUR 27.95 ex VAT. Material Source (UK) page says production 2025 for custom, made-to-order projects (dated, not re-confirmed). Projects: Provinciehuis Zuid-Holland walls, Studio Duurzaam Wonen kitchen, a meeting table, a hotel room.
- **Reduco.** Market: **PILOT.** Hazeldonkse Zandweg 97a, Zevenbergen. Hortidaily/Greenport West-Holland, 23 Dec 2025: the first aubergine-stalk panels are finished, "only a few", processing on hold. The predecessor Nova Lignum went bankrupt (per a search summary, not opened).
- **voorBIJ.** Market: **UNKNOWN.** Catalogue (21 Aug 2023) only. A trade article (Stad en Groen) ties it to Het Bijenlandschap; Waardewenders founded 2021 per a search summary.
- **PHEE.** Market: **SOLD** (inferred: projects and sample kits shown; no price, MOQ or lead time). phee.gr, hi@phee.gr; also CoPHEE (coffee), Cocoa, Tee and Thistle boards; EU R&D projects listed.
- **Chestnut.** Market: **UNKNOWN** (maker domain unreachable, §12).

## 7. Claims and evidence

### Nabasco's reed comes from a supply that gives something back to the land
- status: **[UNSUPPORTED]** (not even claimed by the maker)
- what the evidence says: the maker states the sources (water-board reed and grass, a local reed cutter, "Dutch reed") and a business model in which the water utility hands residues over free. No cut season, site, hectare or tonnage appears in any document.
- limits: the reed content is 11.5% (Reed grade) or 8% (Fire grade) by mass.
- source: Water Europe Marketplace case study 37 and products 88/90; Nabasco brochure; EPD (see §13).

### Nabasco 8012 Fire is Euroclass B-s1,d0
- status: **[PRIMARY]**
- what it says: Efectis classification 2025-Efectis-R000249 (April 2025). FIGRA0.2MJ 24 W/s and THR600s 3.4 MJ against limits of 120 W/s and 7.5 MJ for B; SMOGRA/TSP within s1; no flaming droplets (d0).
- limits: a single 8 mm flat tile, about 13.6 kg/m2, with a stated frame, air gap and rubber seal; it "does not represent type approval or certification". It is **8012 Fire**, a variant with a fire-retardant filler, not 8040 and not 8012 Reed.
- source: Efectis Nederland BV, 2025-Efectis-R000249, via nabasco.nl downloads, read 2026-11-29.

### "Fully biobased" and "up to 100% biobased"
- status: **[FIRST-PARTY], contradicted by the maker's own EPD**
- what it says: 24.3% (Reed) and 20.4% (Fire) biobased content in the EPD; deck lists 100% bio-based certification of 8040 as a post-2026 aim; full bio-resin "possible" for 80-series; Nabasco 10010 (100% biobased resin) is "soon fully developed for commercial use" per the maker's Dutch overview.
- limits: no method is given for the 24.3%.

### Lifespan
- status: **[FIRST-PARTY], inconsistent**
- what it says: >50 years (EPD, marketplace), >30 years (datasheet, brochure), 25 years "not yet demonstrated" (SBIR project summary for the piling variant).

### Nabasco "lowers embodied carbon" versus conventional alternatives
- status: **[FIRST-PARTY]** for the headline; **[PRIMARY]** for the EPD numbers themselves
- what it says: 8012 Reed A1-A3 +10.5 kg CO2e/m2 at 6 mm. Per kg: 0.98 (A1-A3) and 1.63 (A-C), my division. Fossil-only A1-A3 is 14.1, i.e. 1.3 kg per kg; the resin and fillers, not the reed, set the footprint. The case study notes negative figures apply to the *fully biobased* variants, not 8012.
- limits: no comparison EPD of aluminium or HPL panels was opened by me; the claim of a lower footprint than "conventional mineral or petrochemical alternatives" is not tested here.

### Alaska lupine covers 299 km2 and is growing
- status: **[PRIMARY]**
- what it says: Mapped from air photographs 2007-2017: 299 km2 total (158 km2 in south and south-east Iceland, 63 in the north-east, 38 in the south-west). 314 km2 on the earlier map, the difference due to a 68 km2 area at Hólasandur drawn as a continuous patch (about 26 km2 on re-mapping). Like-for-like growth about 10%. The report says the figure is "some underestimate" because not all photos were recent.
- limits: area of stands, not biomass; the report's growth scenarios (2% and 5% a year) are assumptions.
- source: Guðjohnsen, S.K. and Magnússon, B., NÍ-19001, Náttúrufræðistofnun Íslands, 2019.

### "At least 30,000 t of accessible lupine biomass per year"
- status: **[PRIMARY] for the sentence in the abstract; [UNSUPPORTED] as a measurement**
- what it says: the Zenodo abstract asserts it; the abstract gives no yield per hectare, no dry-matter basis, no definition of "accessible".
- limits: full text is restricted; I did not read it. The 2007 Björnsson paper on lupine yield (ias.is) could not be reached (§12).

### Harvesting lupine controls it
- status: **[UNSUPPORTED]** for the fibre-board harvest; control by cutting is advised by the Environment Agency
- what it says: the Environment Agency of Iceland's volunteer guidance lists brush-cutting and mowing for large patches "to avoid seeds spreading" and says total root removal is the most effective method and eradication is no longer possible. A Frontiers 2018 study (Vetter et al.) reports species richness falling as lupine cover rises in heathland, and loss of several small native heath species even at low cover, but reports no cutting results.
- limits: nothing found measures vegetation recovery after harvesting for material. The Matís project says harvest times were varied; timing matters (a 1995 RALA report, seen only as a search snippet, says regrowth is weakest from mid-June to late July: **[UNOPENED lead]**).
- source: ust.is guidance PDF; Vetter et al., Front. Plant Sci. 9:715 (2018), PMC5996276 (fetched, summarised by tool).

### SeaWood "farmed and harvested sustainably", "restores water quality"
- status: **[FIRST-PARTY]**
- what it says: catalogue text. No species, farm or country is named anywhere on the maker's site; no water-quality measurement.

### PHEE removes a beach nuisance
- status: **[FIRST-PARTY]**
- what it says: pitch deck 2017 puts 300 t and EUR 30,000 per municipality. The independent literature (POSBEMED guidelines, Rotini et al., via search summary) says removal can cause shore erosion (one Sardinian estimate 1,000 m3 of sediment, EUR 20,000 to 100,000 damage) and that in-situ preservation is generally preferred; Posidonia beds are a priority habitat (1120) under the Habitats Directive, but removal of loose banquettes is governed by national and local rules.
- limits: I did not open the guidelines. **The "removed from beaches and often ends up in landfill" premise may be the wrong frame: the same removal is the harm the guidelines warn against.**

### voorBIJ verge mowing "improves soil and flora"
- status: **[FIRST-PARTY]** (catalogue); the underlying practice (remove clippings, impoverish soil, more species) is established in Dutch verge management but I did not open a source in this run
- limits: no figure for hectares, tonnes or species outcome; no study of voorBIJ.

## 8. Arithmetic (mine; working shown)

1. **Nabasco composition sums.** Reed: 11.5 + 48.1 + 31.4 + 8.9 = 99.9. Fire: 8.0 + 54.5 + 30.3 + 7.2 = 100.0. Both survive.
2. **Mass per m2.** 1789.11 kg/m3 x 0.006 m = 10.73 kg/m2 (EPD: 10.7). Panel 0.595 x 0.595 = 0.354 m2 x 10.73 = 3.80 kg (EPD: 3.8). Survives. Efectis: 0.008 m x 1700 = 13.6 kg/m2 (Efectis: 13.6). Survives.
3. **Reed per m2.** 0.115 x 10.7 = 1.23 kg/m2 (Reed); 0.08 x 10.7 = 0.86 kg/m2 (Fire at the 6 mm EPD thickness) or 0.08 x 1789.8 x 0.008 = 1.15 kg/m2 at the 8 mm that actually earns B-s1,d0.
4. **EPD thickness mismatch.** The Fire EPD declares 6 mm (10.7 kg/m2) while the brochure says the minimum thickness of 8012 Fire is 8 mm and the fire class is for 8 mm. At 8 mm and 1789.8 kg/m3, the panel is 14.3 kg/m2, 1.33x heavier, so its per-m2 impacts would scale up by about that factor if linear (my extrapolation; the EPD does not say it).
5. **Biobased arithmetic.** Reed: 24.3 - 11.5 = 12.8 percentage points beyond the fibres. If all from the resin: 12.8 / 31.4 = 41% of the resin is biobased. Fire: (20.4 - 8.0) / 30.3 = 41%. Consistent between the two EPDs. The panel is therefore about 76% fossil or mineral by mass on its own accounting.
6. **Biogenic carbon.** 1.05 kg C x 44.01/12.01 = 3.85 kg CO2 (EPD: 3.85). Survives. 1.05 / 10.7 = 9.8% carbon by mass of panel; biobased mass 0.243 x 10.7 = 2.60 kg, which would be 40% carbon, plausible for fibre plus bio-resin.
7. **GWP balance.** A1-A3: fossil 14.1 + biogenic -4.60 + luluc 1.02 = 10.52 (EPD: 10.5). Survives. Biogenic over the life: -4.60 + 0.751 + 3.08 + 0.77 = 0.00 (4.60 stored, 4.60 released: 3.85 in product plus about 0.73 in packaging, 0.20 kg C x 3.667 = 0.73). Survives. So **the negative biogenic figure is a production-stage entry that cancels at end of life**, as in the Hempcrete and Bamboo pages.
   A-C total (Reed): 10.5 + 0.233 + 0.776 + 0.212 + 4.88 + 0.806 = 17.41; with D (-1.51) = 15.90. Fire at 6 mm: 12.6 + 0.233 + 0.776 + 0.212 + 3.74 + 0.657 = 18.22; with D (-1.18) = 17.04.
8. **Reed use across the reference list.** Areas: 243 + 70 + 8 + 100 + 72 + 40 + 177 + 1,270 + 550 + 200 + 270 + 273 + 26 + 160 + 60 + 60 + 275 + 60 = **3,914 m2** (18 entries, 2014-2026; some 2026 entries may be planned). At 6 mm, 10.7 kg/m2 x 3,914 = 41.9 t of panel and 11.5% reed = **4.8 t of reed**; at 12 mm (top of the typical 6-12 mm range, brochure) about 9.6 t. Köbbing (via wiki Reed - Phragmites): 750-1,000 bundles per ha, 4.5-6 kg per bundle = about 3.4-6 t/ha. So 4.8 t of reed is **roughly one hectare (up to two) of reed over twelve years**. Assumes all panels are the Reed grade at EPD density; the maker does not give a per-project grade, and some fibre in 3D tiles is cellulose from toilet paper, not reed.
9. **Lupine area against biomass.** 299.3 km2 = 29,930 ha. 30,000 t / 29,930 ha = **1.0 t per hectare per year** if the figure were spread over all lupine. With the earlier 314 km2 map it is 0.96. Either "accessible" means a small share of the area at a much higher yield, or it is a low-yield, partial-area figure; the abstract says no more. Share of Iceland: 299 km2 of about 103,000 km2 = 0.29% (matches the "0.3%" in a press article seen in search). Illustration: 30,000 t of fibre at an assumed MDF-like 700 kg/m3 (assumption, not from any source) = 42,900 m3, or about 2.7 km2 of 16 mm board; this is a ceiling with 100% fibre yield and every accessible tonne used. NÍ-19001's own 2%/yr scenario gives the lupine area under 1,000 km2 in 50 years (5%: ~4,000 km2); a fibre industry taking 30,000 t from a stand growing by 6 km2 a year is not a control measure at that scale.
10. **SeaWood.** 27.95 x 1.21 = 33.82 and 14.00 x 1.21 = 16.94: VAT 21% checks. Unverified brief price: EUR 37.50-62.50 per panel on a 0.18 m2 tile = EUR 208-347 per m2; on 0.36 m2 = 104-174 per m2. Illustrative only, since the source and the tile size are unknown.
11. **PHEE.** 38 + 62 = 100. Total biobased 55%: (55 - 38) / 62 = 27% of the resin is biobased. Catalogue "biological resins" therefore overstates; maker's own 2017 deck says "plant-based resins".
12. **voorBIJ.** 35 kg fresh grass per 100 kg paper. At an assumed fresh-grass dry matter of 20-30% (assumption, I found no source), that is 7-10.5 kg dry grass, so **7-10% grass by dry mass**, if "fresh" means fresh. If the maker means 35 kg dry, it is 35%. The catalogue says "freshly mown", so the first reading is likelier; ask the maker. The rest is recycled paper fibre by definition.

## 9. Verification analysis

| Item | Class (README taxonomy) | Who | Independence | Scope and date |
| --- | --- | --- | --- | --- |
| Nabasco EPD | Threshold-based/declaration; "independent verifier, paid by the seller" | LCA by Agrodome (consultant) commissioned by NPSP; review by SGS Search Consultancy; programme: Stichting Nationale Milieudatabase | Reviewer independent of the maker but hired through the commissioning chain; I could not confirm the entry in the NMD online viewer | 8012 Reed and Fire only, 1 m2 at 6 mm, 28 Nov 2024, 5 yr validity. Says nothing about the reed's origin land |
| Efectis fire class | Threshold-based, lab test paid by the sponsor | Efectis Nederland BV | Independent lab; sponsor paid; composition "according to the sponsor" | 8012 Fire v9_01-2025, 8 mm, April 2025 |
| Bio-based content | None for Nabasco (no D6866 mentioned); PHEE cites ASTM D6866 without a certificate | n/a | n/a | n/a |
| TU Delft health and leaching study | Independent researcher, in a project with the maker | TU Delft (EU Horizon 2020 grant 869283) | Funded in the project the maker leads; report itself not found open | prototypes |

No scheme in this cluster measures the land. **A certificate on the material is not a certificate on the land** applies in full: the EPD certifies a declaration followed the standard; it does not say anything about reed beds, willow stands, lupine fields or Posidonia beaches. The two things closest to a land-side claim (voorBIJ's verge mowing, lupine control) have no scheme at all.

Also worth the wiki's attention: the Water Europe case study itself says the Dutch LCA rules (ECI/NMD) **do not count long-term carbon sequestration in products** in the footprint, and that a biocomposite traffic sign costs more than an aluminium one. A maker says in its own marketplace text that the price premium is a policy gap.

## 10. People, organizations, projects

- NPSP B.V. / Nabasco Products B.V., Delft: active (brochure 15 Jun 2026, references Sep 2026). Contact for case studies: Mark Lepelaar (NPSP). Partners: Waternet, TU Delft, AquaMinerals (calcite), Recell (cellulose from WWTP), Studio Marco Vermeulen (designs). Spin-offs from 2017.
- Matís ohf (Iceland), project manager Sophie Jensen; Efnasmiðjan ehf; funder Tækniþróunarsjóður. Project listed ongoing; start 2020.
- BlueBlocks BV / SeaWood Materials (Utrecht): active site; sample shop. Predecessor listing on Material Source (UK).
- Reduco / Beyond Wood cooperative, Zevenbergen; founder Wilfried Martens (Hortidaily interview Dec 2025). Succeeded Nova Lignum (bankrupt, per a snippet).
- Waardewenders bv (voorBIJ), linked to Het Bijenlandschap: status not checked.
- PHEE (Patras): founder Stavros Tsompanidis; site live 2026-11-29.
- Van Vliet Kastanjehout: status unconfirmed.

## 11. Leads not chased, and single-email questions

- **Nabasco (sales@nabasco.nl):** (1) What is the composition, binder and biobased content of 8040, and is there an EPD or NMD record for it? (2) Season, site and supplier of the reed; is it thatch-grade offcut, a water-board maintenance cut or purpose-harvested? (3) Reed tonnage per year. (4) The TU Delft leaching and circularity reports.
- **Efnasmiðjan / Matís (Sophie Jensen):** Is there any boards property data, and does the 30,000 t refer to fresh or dry biomass and to which area?
- **SeaWood (seawoodmaterials.com/contact):** Which seaweed, farmed where, binder (none?), fibre ratios, the fire test report, panel price.
- **Reduco (info@reduco.eu):** Current feedstock, status, binder.
- **Waardewenders:** Basis of the 35 kg, hectares of verge, any vegetation monitoring.
- **Lupine:** 1995 RALA volume "Líffræði alaskalúpínu" (yield chapter, timarit.is), Björnsson 2007 (Icelandic Agricultural Sciences 20), the Stykkishólmur cutting study (rafhladan.is), and the 2010 NÍ lupine report (utgafa.ni.is/skyrslur/2010/Lupinuskyrsla.pdf).
- **Posidonia banquettes:** POSBEMED "Governance and management of Posidonia beach-dune systems" (IUCN/UMA); Rotini et al. in Water (art.torvergata.it). Open these before any PHEE page.
- **voorBIJ/verges:** WUR edepot 662614 and 643625; Vlinderstichting verge-management PDF; WUR GO-Grass.
- **EPD record:** milieudatabase.nl viewer entry for Nabasco (not found by search).
- **Chestnut:** Fransagro (BE) product sheet says its stakes come from FSC hardwood forests in France and England; EN 350 table; WUR edepot 562097 says chestnut can be run as coppice. Not opened.

## 12. Could not reach

- **ias.is** (Björnsson 2007, lupine fertilisation and yield): connection failed twice (curl code 000). Stopped.
- **vanvlietkastanjehout.nl** (https and http): the TLS certificate is issued to a different hostname (vps-10050.firstfind.nl); the http version redirects to the https one. Two attempts via different routes; stopped, no certificate bypass used.
- **rabobank.nl** (Beyond Wood profile, June 2026): HTTP 403 once. Not retried.
- **springer.com** (s10530-020-02316-3): redirected to an authentication cookie service; not pursued.
- **TU Delft repository** File_ff0bba1f...: 404; File_be199476... is the Nabasco site page capture, not a report.
- **wur.nl** poster "seaweed for renewable building materials": 404.
- **Zenodo record 6798025** full text: restricted.
- The WebFetch of a Stad en Groen PDF returned an unreadable binary (image-only or compressed); nothing taken from it. A copy was saved by the tool harness; I did not open it.
- **NMD online viewer entry for Nabasco**: not located; cannot confirm the EPD is registered beyond its own cover.

## 13. Source list (opened)

1. Agrodome B.V. with LCAnext, *Environmental Product Declaration: Nabasco Facade panel 8012 Reed*, EN 15804+A2 and NMD Bepalingsmethode v1.1, 28 Nov 2024. https://cdn.shopify.com/s/files/1/0506/2456/1325/files/20241128_EPD_EN_Agrodome_BV_Nabasco_Facade_8012_Reed.pdf (via nabasco.nl/pages/milieuproductverklaring-epd-van-nabasco-biobased-gevelpanelen), accessed 2026-11-29. Text extracted twice (3,026 words).
2. Same, *8012 Fire*, https://cdn.shopify.com/s/files/1/0506/2456/1325/files/20241128_EPD_EN_Agrodome_BV_Nabasco_Facade_8012_Fire.pdf, accessed 2026-11-29.
3. Efectis Nederland BV, *Classification of reaction to fire performance, Nabasco 8012 Fire v9_01-2025*, 2025-Efectis-R000249, April 2025. https://nps-npsp.ams3.digitaloceanspaces.com/media/2025-Efectis-R000249%20NPSP%20BV%20lka.pdf, accessed 2026-11-29.
4. NPSP B.V., *Technical datasheet Nabasco 8012 Product Reed Fire*, v9 (24 Feb 2025). https://cdn.shopify.com/s/files/1/0506/2456/1325/files/N8012_Reed_Technical_Data_Sheet_-_Products_v9.pdf, accessed 2026-11-29.
5. Nabasco Products, *Nabasco Facade* brochure (ENG), 15 Jun 2026. https://cdn.shopify.com/s/files/1/0506/2456/1325/files/20260615_Nabasco_Cladding_-_ENG.pdf, accessed 2026-11-29.
6. Nabasco Products, *References*, September 2026. https://cdn.shopify.com/s/files/1/0506/2456/1325/files/20260610_Nabasco_References.pdf, accessed 2026-11-29.
7. NPSP and Nabasco Products, slide deck "Pushing the boundaries of bio-composites", 4 Dec 2024. https://p-ic-hosting-shared-weu-wa-platformwow-website.azurewebsites.net/media/0begqflw/presentatie-npsp-en-nabasco-products-infra-lunchlezing-december.pdf, accessed 2026-11-29.
8. Water Europe Marketplace, product 88 (*Nabasco 80xx series bio composite materials*, updated 2024-06-21), product 90 (*Facade cladding*) and case study 37 (*Waternet / NPSP / TU Delft*). https://mp.watereurope.eu/d/Product/88 , /d/Product/90 , /d/CaseStudy/37 (PDF versions), accessed 2026-11-29.
9. NPSP BV, *Bio-Circulaire Beschoeiing met Nabasco*, public SBIR summary, project 443520, 20 Dec 2024. https://www.stowa.nl/sites/default/files/assets/AGENDA/Agenda%202025/20250123%20SBIR/SBIR%20Openbare%20samenvatting%20NPSP%20dd%2020-12-2024.pdf, accessed 2026-11-29.
10. WUR, *Catalogus biobased bouwmaterialen 2025*, 2026. https://backend.wur.nl/sites/default/files/2026-03/Catalogus-biobased-bouwmaterialen-2025.pdf, accessed 2026-11-29 (Nabasco listed as maker; no composition numbers).
11. nabasco.nl home page (summary via WebFetch): sample set EUR 35.95, links to EPD, downloads, Efectis report, accessed 2026-11-29.
12. Jensen, S. and Jónsdóttir, R. (Matís), *Lupine in review, fibres of the future*, Zenodo 10.5281/zenodo.6798025, 2022 (record metadata via API; full text restricted). Accessed 2026-11-29.
13. Matís, *Lupine in a new light: development of the fibrous material of the future*, https://matis.is/en/matis_projects/lupina-i-nyju-ljosi-throun-a-trefjaefni-framtidar/ (WebFetch summary), accessed 2026-11-29.
14. Guðjohnsen, S.K. and Magnússon, B., *Lúpína, útbreiðsla 2017* (NÍ-19001), Náttúrufræðistofnun Íslands, 2019. https://utgafa.ni.is/skyrslur/2019/NI-19001.pdf, read in Icelandic via pdftotext, accessed 2026-11-29.
15. Environment Agency of Iceland, *Nature conservation management: invasive plants, Alaskan lupin*, volunteer guide 2018-19. https://ust.is/library/Skrar/Ensk-sida/ICV-sjalfbodalidasida-2018-2019/NatureConservationManagement%20Invasive%20plants%20Alaskan%20Lupin.pdf, accessed 2026-11-29.
16. Vetter, V.M.S. et al., "Invasion of a legume ecosystem engineer in a cold biome alters plant biodiversity", *Frontiers in Plant Science* 9:715, 2018. https://pmc.ncbi.nlm.nih.gov/articles/PMC5996276 (WebFetch summary, first 100,000 characters), accessed 2026-11-29.
17. seawoodmaterials.com home, /innovation/ and /wall-tiles/ (WebFetch summaries), accessed 2026-11-29. blueblocks.nl redirect notice, accessed 2026-11-29.
18. reduco.eu home (WebFetch summary), accessed 2026-11-29.
19. Greenport West-Holland via Hortidaily, "Making construction panels from eggplant residuals", 23 Dec 2025. https://www.hortidaily.com/article/9797156/making-construction-panels-from-eggplant-residuals (WebFetch summary), accessed 2026-11-29.
20. PHEE, phee.gr home (WebFetch summary), and PHEE pitch deck 2017, https://career.unipi.gr/wp-content/uploads/2017/12/phee_pitchdeck.pdf (pdftotext twice), accessed 2026-11-29.
21. WUR, "Making paper from grass", https://www.wur.nl/en/show-longread/making-paper-from-grass.htm (WebFetch summary; no voorBIJ figures), accessed 2026-11-29.
22. Search-result summaries only, not opened: Material Source (SeaWood production 2025); OceanVisions roadmap (SeaWood sells non-load-bearing panels to small projects); Stad en Groen on voorBIJ and Het Bijenlandschap; POSBEMED/Rotini et al. on banquettes; retailer and WUR pages on chestnut durability class; Rabobank profile of Beyond Wood. These appear in the text above only as leads or marked "per a search summary".
23. MaterialDistrict catalogue pages (harvested corpus): nabasco-8040-biobased-facade, nabasco, reduco-biobased-facade-panel-willow-composite, lupine-fibreboard, seawood-materials, voorbij-roadside-grass-paper, phee-seagrass-board, sustainable-chestnut-wood.
