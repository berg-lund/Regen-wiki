# Dossier: Hemp, straw and flax building materials (Material District catalogue)
Compiled: 2026-11-29
Research question: which of these catalogue materials are on the market, what has been published about each with numbers, and do they belong in a wiki on regenerative materials?

Working files (PDFs and text extractions): `...\scratchpad\md\work\hemp\` (ISOHEMP), `...\work\hempstatic\`, `...\work\adaptavate\`, `...\work\dun\`, `...\work\faay\`, `...\work\straw\`. All PDFs extracted with `pdftotext` both with and without `-layout`; word counts in section 13.

## 0. Corrections to the brief

1. **ISOHEMP is Belgian, and the catalogue is wrong.** Material District lists country "Netherlands" for ISOHEMP. The ATG approval, both EPDs, the datasheet and the press kit all give Rue Georges Cosse 1 / Rue Grand Champ, 5380 Fernelmont, Belgium. The brief's premise is right; the catalogue's is not.
2. **ISOHEMP makes hemp-lime blocks, but the "lime" is mostly not air lime.** The 2025 EPD recipe is hemp shiv + air lime + *natural hydraulic binder* (NHL), and NHL is the largest binder component (see section 4). The 2021 EPD recipe was different again. The product has been reformulated at least twice (ATG foreword: "modification of the components").
3. **The two EPDs exist, but they are not two valid documents.** B-EPD 21-0078-001 (PAL36) was valid to 16.09.2026 and is **expired as of today (2026-11-29)**. It has been superseded by B-EPD 025-0078-002 (PAL36EX), published 06.10.2025, valid to 06.10.2030. The two give different recipes, densities and totals. Do not cite them as a pair.
4. **The datasheet URL in cards.md is a 404** (`isohemp.com/sites/default/files/fichiers/...`). The same datasheet (updated 10/05/25) is on an S3 bucket and on byggematerialer.dk (a Danish merchant); I read both and they match except for layout.
5. **The ATG is a 2026 version.** ATG 3169 was reissued 06/02/2026, valid to 05/02/2031, replacing a 2024–2029 version. It covers only the solid blocks, non-load-bearing, not the U-/perforated blocks, lintels or footings.
6. **"Hempcrete" page is the right output, and the evidence is one-sided.** Everything measurable here is about the product (density, λ, carbon accounting). Nothing is measured about the land. Premise on soil/rotation confirmed: no document from ISOHEMP, Dun Agro, Hempstatic or Studio Dørff reports a soil, biodiversity or yield measurement.
7. **The "118.8 kg CO2e saved per m3" Hempstatic claim is not in the Interreg report, and not on the Material District page.** I could not locate its source at all (section 7). The same digits, 118.8 kg, appear in ISOHEMP's EPD as the *upper bound of block mass per m2* (footnote "111.6 kg/UF à 118.8 kg/UF"). I have no evidence of a link; flagging in case it is a transcription error upstream.
8. **Strotec's "89% straw / 10% timber" does not match the only EPD that exists for the panels it uses.** EcoCocon's EPD (v003, 2026-09-25) gives 68.6% straw, 25.1% timber, 5.6% plywood, 0.8% screws by mass (average panel). Strotec has no EPD of its own that I could find.
9. **Studio Dørff's "hempcrete façade element" is not shown to be a product.** I found no maker page, no dimensions, no number. Verdict NO (design concept at most).

## 1. Summary

ISOHEMP is a real, large, currently trading producer (1.25 million blocks a year, September 2025 press kit; ATG renewed February 2026) with the best paper trail of any hemp product I know of: an independent technical approval, a programme-registered, third-party-verified EPD (ULiège authors, WeLOOP verifier, B-EPD operator), and a datasheet. The numbers mostly survive the arithmetic. The weak points are the ones the wiki cares about.

**What the EPD says about carbon, precisely.** Per m² of 360 mm wall (0.36 m³, 115.2 kg): production A1–A3 = **−17.38 kg CO2e**; in the building A1–B1 = **−11.45**; cradle-to-grave A1–C4 = **+64.42**. The hemp's biogenic uptake (−62.0 kg in A1) is almost exactly cancelled by fossil emissions from the binders in the same module (+62.2 kg). The only credit that survives end-of-life in the model is lime carbonation (about −23.5 kg, modules A3 and B1). The EPD itself states that under EN 15804 all biogenic carbon must be re-emitted ("pas de stockage") and models 100% inert landfill, releasing +72.2 kg in C4. So the block "stores" carbon only while it stands, and the headline is a modelling convention plus carbonation, not a measured sink.

**Land side: nothing.** Hemp is French (La Chanvrière de l'Aube supplied the 2021 data; "France" in 2025), modelled from the ADEME Agribalyse inventory, no certifier, no hectares, no soil or biodiversity measurement in any ISOHEMP document. "A certificate on the material is not a certificate on the land" fits exactly: the ATG explicitly excludes "the sustainable use of raw materials".

Single most overstated claim: ISOHEMP's CEO in the 2025 press kit, "each m³ of 36 cm blocks stores 51.87 kg CO2". That figure is the 2021 EPD's gross biogenic content **per m²** (0.36 m³), hemp only, before end-of-life, and the same EPD family's cradle-to-grave total is positive.

The other seven materials are thinner: Dun Agro mats (sold, first-party datasheet that does add up, 15% polyester), Adaptavate (trading, first-party datasheet), Hempstatic (pilot, report co-authored by the company, LCA table internally inconsistent), istraw and Strotec/EcoCocon (straw panels; EcoCocon has an EPD, istraw none found), Faay (gypsum-faced flax board, no EPD) and Studio Dørff (no product).

## 2. Verdict table

| Material | Maker | Verdict: PAGE / TABLE-ONLY / NO | Market | Numbers | One-line reason |
| --- | --- | --- | --- | --- | --- |
| hemp-blocks | ISOHEMP SA, Fernelmont BE | **PAGE** (inside a Hempcrete page; anchor) | SOLD (press kit 2025-09-12; ATG issued 2026-02-06) | THIRD-PARTY (ATG, B-EPD) + FIRST-PARTY (datasheet) | Best-documented hemp product; the carbon accounting and the absent land evidence are the page |
| hemp-insulation-mats | Hennepverwerkingsbedrijf Dun Agro B.V., Oude Pekela NL | **TABLE-ONLY** (row in Hempcrete page) | SOLD (RVO meldcode KA27135, page checked 2026-10-08; retailer brochure undated) | FIRST-PARTY datasheet with DoP; EPD in NMD not opened | Hemp fibre fraction, 85/15 with recycled polyester; ~1,300-1,600 ha own growing; no outcome data |
| hempstatic | Hempstatic GmbH, Vienna AT | **TABLE-ONLY** (or NO) | PILOT | FIRST-PARTY (co-authored Interreg report; LCA inconsistent) | Acoustic panels tested in one Slovenian pilot; carbon claim does not survive its own table |
| istraw | istraw.projects GmbH, Kirchanschöring DE | **TABLE-ONLY** | SOLD per trade listings (Heinze, undated) | PROSE-ONLY + ETA 22/0233 for blow (not opened) | Straw is a by-product; binder-free claim is the maker's; no EPD found |
| strotec-facade | Strotec B.V. NL (EcoCocon panels) | **NO** (mention EcoCocon EPD in a straw row) | UNKNOWN / PILOT | PROSE-ONLY (EcoCocon EPD exists, Strotec's own does not) | Catalogue composition disagrees with the EPD of the panel it is built on |
| faay + flax-wall-core | Faay Vianen B.V. NL | **NO** | SOLD (long-established; press release undated) | PROSE-ONLY ("580 kg CO2/m3" unsupported) | Gypsum-faced flax-shive panel; certificates are FSC/PEFC/KOMO on the product |
| hempcrete-facade-element | Studio Dørff NL | **NO** | UNKNOWN | NONE | No evidence it is a manufactured product; biodiversity features are a design brief |
| breathaplasta-wall-plaster | Adaptavate Ltd, Bristol UK | **TABLE-ONLY** | SOLD (Jewson nationwide 2025-05; TDS revised 2026-09-08; news 2025-12) | FIRST-PARTY datasheet | Trading; hemp stated only for Universal grade, no percentage; no carbon figure published for Breathaplasta |

## 3. Proposed pages

**Hempcrete** (`Materials/Hempcrete.md`, fulfils the wanted link). What it says: hemp shiv in a lime binder; the ISOHEMP block as the one product with an approval and a verified EPD; the carbon story told in modules, not slogans (A1–A3 negative, in-building negative, cradle-to-grave positive, carbonation the only durable credit); recipes that changed; and the plain statement that no one has measured what hemp growing does to the land, with the existing [[Hemp from contaminated land]] page as the contrast (fibre from clean land has a market; fibre from dirty land has none). Honest limit: one maker's EPD, written by a university on the maker's data, and a hemp supply chain that is a modelled inventory rather than a farm. Include a short comparison table (Dun Agro mats, Hempstatic, Adaptavate, EcoCocon/Strotec straw) so the wiki has one place for "other hemp and straw products".

**Do NOT write** separate pages for Hempstatic, istraw, Strotec, Faay, Studio Dørff or Adaptavate. None has a measurement about the land and only EcoCocon has a verified EPD; each is one table row.

**Optional, only if the orchestrator wants a straw page:** "Straw building panels" (EcoCocon EPD pattern: A1–A3 −94.0, A1–C4 +38.3 kg CO2e/m², straw a priced co-product at 9.7% allocation). It would repeat the Hempcrete page's carbon argument with a second EPD, which is useful as a check but not a new idea. Wanted [[Thatch]] is straw *thatching* and is not covered by this assignment.

Suggested corrections to existing pages: none required. [[Hemp from contaminated land]] says nobody has sold anything made from phytoremediation hemp; nothing here contradicts that (ISOHEMP's shiv is from ordinary French farmland). [[Bananatex]]'s "certificate on the material is not a certificate on the land" gains a second instance in the ATG's explicit exclusion.

## 4. Composition by mass, three sources

ISOHEMP PAL36EX (360 mm block). Basis for B and C is the dry components per functional unit (1 m² = 0.36 m³).

| Component | (a) Catalogue (MD hemp-blocks) | (b) Maker datasheet (updated 10/05/25) | (c) Independent: B-EPD 025-0078-002 (2025) | ATG 3169 (2026) |
| --- | --- | --- | --- | --- |
| Hemp shiv | not stated | **80%** | 35–45 kg/UF = ~40% (mid); the LCA's own biogenic carbon implies 39.4 kg = 34.2% of the 115.2 kg block | "hemp shives" (no %) |
| Air lime | "lime" unspecified | 9% | 8–15 kg = ~12% (mid) | "mixture of aerial and hydraulic lime" |
| Hydraulic binder (NHL) | – | 11% ("hydraulic lime") | 40–55 kg = ~48% (mid) | same |
| Water | – | – | 70–80 kg/UF | water |
| Sum | – | 100% | components sum 83–115 kg (mid 99.0); block 115.2 kg at 12% moisture | – |

- **Datasheet 80/9/11 sums to 100 but cannot be mass.** 80% hemp by mass in a 270–320 kg/m³ block would be 216–256 kg of shiv per m³, which exceeds the bulk density of loose shiv (~100–110 kg/m³, my assumption; the EPD does not state it). A plausible reading is proportions by *loose volume* of the mix: using EPD masses with assumed bulk densities (shiv 110, NHL 700, air lime 500 kg/m³) gives 80% / 15% / 5% by volume, close to the datasheet's 80 / 11 / 9. This is my inference, labelled; ISOHEMP does not state the basis.
- **EPD 2025 vs EPD 2021 disagree on recipe:** 2021 (PAL36, 340 kg/m³, 122.4 kg/UF): shiv 29–32% (32–35 kg), air lime 29–32% (32–35 kg), NHL 37–41% (40–44 kg). 2025: air lime fell from ~33 kg to ~11.5 kg and NHL rose from ~42 to ~47.5 kg. Different binder, different carbonation credit (32.62 kg CO2/UF in 2021, 23.51 kg in 2025).
- Independence note: the EPD's composition is itself ISOHEMP primary data (section 3.13). It is verified, not measured. I found no truly independent compositional analysis (no lab assay of a delivered block); the ATG names components but gives no percentages.

Other materials:

| Material | (a) Catalogue | (b) Maker datasheet / site | (c) Independent |
| --- | --- | --- | --- |
| Dun Agro mat | 85% hemp fibre, 15% recycled polyester bico, soda fire retardant (MD, 2026-10-29 listing) | same (retailer brochure, `DoP-24/67/001`); "bio-based 85%" | RVO meldcode page says biobased content 85% (government register, but fed by the maker). No lab assay found |
| Hempstatic | hemp shives, lime, natural earth pigments | Interreg report 2.1.1: hemp shives, "lime-based binder", water; **2.5.2: panels with "gypsum-based bonder"** (contradiction inside one document) | none |
| istraw.panels | highly compressed straw, no binder, lignin as binder, laminated with hydrophobic recycled cardboard | not opened (handbook 404) | none found |
| istraw.blow | 100% straw, no flame retardant, 90–105 kg/m³ | not opened | Heinze listing cites ETA 22/0233 (search result, not opened) |
| Strotec façade | ~89% compressed straw, ~10% FSC timber (EcoCocon panel), "98% biobased" | not found | EcoCocon EPD (International EPD System EPD-IES-0033692:003): straw 48.7 kg (68.6%), timber 17.79 (25.1%), plywood 3.94 (5.6%), screws 0.55 (0.8%) of 70.98 kg/m²; percentages sum to 100.1 (rounding) |
| Faay | flax core, wood and plaster | press release: core of flax shives, plasterboard each side; NBD spec: fibre-reinforced gypsum 2×10 mm + 15 mm, "vlasvezelplaat" core | none |
| Breathaplasta | "hemp lime plaster" (2018 listing) | Universal TDS: "hemp-lime plaster"; Thermal TDS: "lime-based"; website: no Portland cement, no gypsum, no synthetics | none |

Percentages that must sum: Dun Agro 85+15=100 (survives); EcoCocon 48.7+17.79+3.94+0.55 = 70.98 (survives; matches stated total); ISOHEMP 2025 EPD dry components 83–115 vs block 115.2 including moisture (survives); datasheet 80+9+11=100 (sums, basis unstated).

## 5. Numbers inventory

### ISOHEMP hemp blocks

| Claim | Value and unit | Who measured | Standard / registration | Year | Sample / scope | Where |
| --- | --- | --- | --- | --- | --- | --- |
| Thermal conductivity (catalogue "declared") | 0.071 W/mK | ISOHEMP (datasheet); the ATG's 90/90 value for the thick group is also 0.071 | EN 12667 / EN 1745 (ATG) | 2025/2026 | 200–360 mm blocks | datasheet; ATG Table 1 |
| Thermal resistance "up to 5.37" | 5.37 m²K/W dry, 5.07 at 50% RH, for 360 mm | simulated (EPD) | EN 1745; ISO 10456 style | 2025 | 360 mm, coated one side | EPD 2025 p.8; datasheet |
| Phase shift | 23.6 h | calculated, ISO 13786 | – | 2025 | 360 mm | datasheet; EPD |
| Block density | 320 kg/m³ ±10 (EPD, "dry", 12% moisture); datasheet 320 and 355 "at delivery ±10%"; ATG gross dry 310 / 270 (50/50) | EPD/datasheet: ISOHEMP; ATG: lab recognised by approval operator | EN 772-13 | 2025/2026 | – | as listed |
| Compressive strength | 0.20 MPa mean (ATG 50/95) | recognised lab for UBAtc | EN 772-1 | 2026 | non-load-bearing | ATG Table 1 |
| Reaction to fire | B-s1, d0 | lab for ATG | EN 13501-1, EN 13823 | 2026 | – | ATG |
| Fire resistance | 45 / 60 / 120 / 240 min by thickness | ISOHEMP datasheet | not stated | 2025 | plastered | datasheet only |
| Vapour resistance µ | <3.0 (ATG), 2.8 (datasheet/EPD) | lab | EN ISO 12572 | 2026 | – | ATG; datasheet |
| Moisture movement | 3.2 mm/m (specimens tested at 34–36 weeks instead of 22 days, unsealed: a stated deviation) | lab | EN 772-14 | 2026 | – | ATG fn.2 |
| Sound absorption α / Rw | 0.85 / 37–44 dB | EPD lists EN ISO 354 and ISO 10140-2; datasheet marks Rw "simulated" | – | 2025 | – | EPD; datasheet |
| GWP A1–A3 | −17.38 kg CO2e/m² (−48.3 per m³) | ULiège (Léonard, Groslambert); verified WeLOOP 19.08.2025 | EN 15804+A2, B-EPD PCR; B-EPD 025-0078-002 | 2025 | PAL36EX; data 2023-09-01 to 2024-08-31; single plant | EPD pp.14, 26 |
| GWP A1–B1 | −11.45 kg CO2e/m² | same | same | 2025 | – | EPD p.26 |
| GWP A1–C4 | **+64.42** kg CO2e/m² (+178.9 per m³) | same | same | 2025 | 60-yr RSL; 100% inert landfill | EPD p.26 |
| Carbonation stored | 23.51 kg CO2/m² (blocks + joint mortar); 85% of theoretical max assumed | ISOHEMP estimate, EN 16757 Annex G | – | 2025 | – | EPD p.11 |
| "Each m³ of 36 cm blocks stores 51.87 kg CO2" | 51.87 | CEO, press kit | 2021 EPD biogenic content per m² (hemp only) | 2025 | – | press kit p.3 |
| "A hectare of hemp absorbs up to four times more CO2 than a hectare of forest" | – | CEO, press kit | none cited | 2025 | – | [UNSUPPORTED] |
| Production | 1.25 million blocks/yr; >2,000 sites "this year"; 50% export; capacity 5 million/yr (2021 plant) | ISOHEMP (press kit) | – | 2025-09-12 | – | press kit pp.3 |

Grade: **Numbers: THIRD-PARTY** for density, strength, fire, vapour, thermal (ATG) and carbon accounting (B-EPD) – with the qualification that the EPD inputs are the maker's primary data. Fire resistance minutes, sound reduction (partly simulated) and the press-kit carbon slogans are FIRST-PARTY.

### Dun Agro hemp mat
85/15 composition; λ 0.039 W/mK; density 30–40 kg/m³; Rd up to 4.615 m²K/W at 180 mm (0.18/0.039 = 4.615, survives; 30 mm = 0.769 survives); µ 2; fire C-s2,d0; absorption index 0.70, class C; test methods EAD 040005-00-1201 / EN 12667 etc. Doc: DoP-24/67/001 (cited, not opened). Who measured: not stated in the brochure. Grade: **FIRST-PARTY datasheet**, with EN/EAD method references and a Declaration of Performance. Brochure also says "CO2 negatief" (no figure) and "no pesticides" (first-party). RVO register entry: Rd ≥3.5 for ≥140 mm (0.14/0.039 = 3.59, consistent), biobased 85%, MKI 1.06. EPDs: milieudatabase.nl says seven Dun Agro hemp products are in the NMD at category 1; it does not say the mats are among them. Undated page, "© 2026".

### Hempstatic
Absorption ~0.6 at 500 Hz to >0.9 at 1 kHz (ISO 354, **supplied by the producer**; the report says so); pilot RT reduction 0.5 s at 500 Hz with 9.5 m² / 4.5 m² panels (ZAG measurement, ISO 3382-2, 2025-05-30 / 2025-07-08); µ 5.7±0.2, sd 0.21 m (40 mm), EN ISO 12086; fire B-s1,d0 (SBI, EN 13823); TVOC 90 µg/m³ and formaldehyde 0.23 µg/m³ at 28 days (EN 16516); colour ΔE 1.9 after 300 h xenon; LCA −38.27 vs 680 kg CO2e/m². Catalogue "Bs1d0" matches; "84%" matches report 2.1.4 text but not its table. Grade: **FIRST-PARTY** (co-authored report, producer-supplied lab data, inconsistent LCA).

### Adaptavate Breathaplasta
Thermal: λ 0.101 W/mK measured (data sheet "REVISED 08 09 2026"), 0.18 tabulated, mean compressive 3.4 N/mm², dried density 570 g/L, A1. Universal: dried density 1090 g/L, λ 0.27 tabulated. Who measured: not stated. No EPD, no carbon figure for Breathaplasta found. Grade: **FIRST-PARTY datasheet**. (A hemp-lime plaster at 0.101 W/mK measured is better than hemp-lime wall mixes at 0.08–0.09 only in the sense that it is a plaster; I did not open the cited MDPI paper.)

### Strotec / EcoCocon, istraw, Faay, Studio Dørff
- EcoCocon EPD (International EPD System, EPD-IES-0033692:003, version 2026-09-25, valid to 2031-09-25, verifier David Palm, Dalemarken AB; LCA practitioner Sabine Krauss, Artelia): declared unit 1 m² of average panel, 400 mm, 71 kg/m² (178 kg/m³). GWP-total A1–A3 −94.0; A4 +27.4 (2,500 km assumed); A5 +1.44; C3 +102; D −26.8; A1–C4 +38.3 kg CO2e/m² (my sum). **This is EcoCocon's number, not Strotec's.** Strotec façade: Numbers: PROSE-ONLY.
- istraw: blow density 90–105 kg/m³, λ from 0.043, class E, ETA 22/0233 (all from the catalogue; only the ETA number was corroborated by a trade listing). Mdf "capacity up to 100,000 m²/month" is maker-only. Grade: **PROSE-ONLY**.
- Faay: "stores more than 580 kg CO2 per m3" – no method, [UNSUPPORTED]. Grade: **PROSE-ONLY**.
- Studio Dørff: no numbers. Grade: **NONE**.

## 6. Market card

| Item | Market | Evidence (dated) | Form, MOQ, price, countries |
| --- | --- | --- | --- |
| ISOHEMP blocks | **SOLD** | Press kit 2025-09-12 (1.25 M blocks/yr, 2,000+ sites "this year", 50 staff, five countries, 50% export); ATG 3169 issued 2026-02-06; EPD published 2025-10-06; MD listing 2026-02-14; EcoCocon-style merchant listing at Materialbank.eu seen only in a search result | Blocks 7.5–36 cm, 600 mm long, 25 per pallet at 36 cm (ATG Table 2); mortar and plaster systems; Belgium, France (sales office in Sainte-Savine), NL, DE. Price and MOQ not found (merchant listing not opened) |
| Dun Agro mats | **SOLD** | RVO meldcode KA27135 page, content last checked 2026-10-08; Bouwcenter Concordia stocks 60–140 mm (brochure, undated) | 1100 × 600 mm, 30–180 mm, 3–16 mats per pack; NL; made to measure on request; produced with a partner factory in Czech Republic (milieudatabase.nl) |
| Hempstatic | **PILOT** | Interreg report v4.0, 2025-09-30: one pilot room set, Nigrad, Maribor | 500 × 500 × 40 mm panels; start-up (founded 2022 per card); no price |
| istraw | **SOLD** (trade listings) | Heinze product pages (undated); MD listing 2026-02-18 | blow-in, panels 38 mm × 800 mm; DE; no price |
| Strotec façade | **UNKNOWN** | MD 2026-08-27; DDW programme page (not opened; site returned 301 then 503); EcoCocon reports a large Eindhoven project (search summary, not opened) | prefab façade element; NL |
| Faay | **SOLD** | Long-standing product; press release undated; MD listing 2023-12-18 | VP54/VP70 panels, 400 mm wide; NL/BE |
| Studio Dørff | **UNKNOWN** | MD 2026-02-14 only | none |
| Breathaplasta | **SOLD** | Jewson partnership 2025-05; sales +45% claim 2024-11; Dec 2025 review says nationwide at Jewson; TDS revised 2026-09-08; SigmaRoc/funding 2025 | 9 kg sacks, 112 per pallet; UK |

## 7. Claims and evidence

### ISOHEMP stores carbon / "carbon negative"
- status: [PRIMARY] for the EPD arithmetic; [FIRST-PARTY] for the slogan
- what the evidence says: EPD 025-0078-002, GWP-total per m² (modules A1, A2, A3, A4, A5, B1, C1, C2, C3, C4, D): +1.56, +5.19, −24.1, +1.48, +14.0, −9.57, +0.543, +1.88, +0.309, +73.1, −8.19. A1: fossil +62.2, biogenic −62.0, luluc +1.31. A3: fossil-class −12.6 (carbonation at curing), biogenic −11.5 (pallets). A5: biogenic +10.7 (pallets). C4: fossil +0.956, biogenic +72.2. B1 −9.57 is carbonation. The EPD writes that EN 15804 requires re-emission of all biogenic carbon ("no storage"). It models 100% inert landfill, with a 10% degradable fraction for hemp, half emitted as methane with 70% flared. Interpretation (section 13 of the EPD) still says the blocks give "significant environmental advantages" from carbon storage in hemp and lime.
- limits: C4 is a scenario, not an observation; the EPD itself calls it an assumption and notes ISOHEMP's new recycling line (RecyHemp, up to 15,000 m³/yr, 1.25 M euro, 460,000 euro regional support) may change it. A 100-year GWP horizon is used. Carbonation uses 85% of the stoichiometric maximum (my check: 23.51 kg is 79% of the ceiling that treats all 59 kg of binder as pure Ca(OH)2; real NHL contains hydraulic silicates, so this is probably a generous estimate; not verified).
- source: Léonard A., Groslambert S. (Université de Liège), B-EPD 025-0078-002, IsoHemp PAL36EX, published 06.10.2025, valid to 06.10.2030, verified N. Adibi (WeLOOP) 19.08.2025; programme operator FPS Public Health. https://orbi.uliege.be/bitstream/2268/339259/1/B-EPD%20-%20025-0078-002%20-%20IsoHemp%20PAL36EX%20-%20VF%20-%20signed.pdf (accessed 2026-11-29; 20,116 words).

### EPD 2021 (superseded)
- status: [PRIMARY]
- what the evidence says: B-EPD 21-0078-001, PAL36, published 16.09.2021, valid to 16.09.2026 (expired). A1–A3 −19.83 kg CO2e/m² (text); A1–A5+B1 −23.12 (text); modules in table 6.11, 6.16, −32.1, 2.11, 7.59, −13.0, 0.481, 1.42, 0.261, 53.1, D 4.76; my sum A1–C4 = **+32.1** (the document does not print this total). Mass allocation of hemp (2021) versus economic allocation (59% straw / 41% seed, 2025) is one of the changes. 2021 text: after landfill "15%" of the biogenic carbon decomposes, 44.09 kg CO2/m² "stored" over the life cycle; the 2025 version drops that framing.
- limits: expired, different recipe and density; do not cite as current.
- source: Léonard A., Groslambert S., B-EPD 21-0078-001, IsoHemp PAL36, 2021. https://cdn.shopify.com/s/files/1/0754/5684/0023/files/b-epd_21-0078-001-00-00-fr_isohemp_pal36_signed.pdf (accessed 2026-11-29; 19,219 words).

### Technical approval ATG 3169
- status: [PRIMARY]
- what the evidence says: valid 2026-02-06 to 2031-02-05; approval operators Buildwise and SECO Belgium, certification operator BCCA; holder Isohemp sa. Solid blocks only; non-load-bearing; compressive strength 0.20 N/mm²; B-s1,d0; λ at 90/90: 0.077 (D) / 0.080 (Ui) for the thin group and 0.068 / 0.071 for the thick group; the thin/thick split follows the block height (300 mm vs 200 mm). Fixing, impact and shear tests; moisture protection mandatory; acoustics "not assessed". Disclaimer: the approval "does not cover ... the sustainable use of raw materials".
- limits: no composition percentages; no carbon; moisture-movement test deviated from the standard (specimens 34–36 weeks old, unsealed). Table 1 is a merged-cell layout that pdftotext flattens; the mapping of the two density/λ columns to block sizes is inferred from the width and height rows.
- source: UBAtc, ATG 3169 ISOHEMP hemp concrete unit, 2026. https://www.isohemp.com/sites/default/files/2026-02/ATG3169E_0.pdf (accessed 2026-11-29; 5,172 words).

### Hemp origin, scale and certification (question 3)
- status: [PRIMARY] for "French", [UNSUPPORTED] for everything else
- what the evidence says: 2021 EPD: shiv produced by La Chanvrière de l'Aube; the hemp inventory is Agribalyse 3.0.1 (ADEME), with La Chanvrière among the farms that supplied primary data. 2025 EPD: "le chanvre est produit en France", Agribalyse 3.1.1, economic allocation straw/seed 59/41, straw co-products fibre 60.6 / shiv 36.9 / dust 2.5%. Press kit: "short supply chain from local sectors", while the plant is in Belgium and the shiv is French. No hectares, no farm count, no certifier, no soil or biodiversity measurement in any ISOHEMP document. Search-result summaries (not opened) put La Chanvrière at 7,500–11,000 ha and 500–750 members, with a 120 km sourcing radius; treat as leads.
- my order-of-magnitude estimate (assumptions labelled): 1.25 M blocks/yr at 4.8 kg (7.5 cm) to 13.8 kg (36 cm) = 6,000–17,300 t of block; shiv at 34–40% = 2,000–6,900 t; at ~50% shiv yield from straw (2021 EPD mass split) = 4,000–13,800 t of straw; at an assumed 6–8 t/ha = roughly 500–2,300 ha. Belgium planned about 800 ha of hemp in 2025 in total (search summary of a Walloon agriculture document, not opened), so most of the shiv has to be imported, consistent with the EPD.
- limits: ISOHEMP does not state its volumes of hemp; this is not a finding about the farms.
- sources: both EPDs above; ISOHEMP press kit "RecyHemp", 2025-09-12, https://www.isohemp.com/sites/default/files/2025-09/IH_RECY_INNAUG_Dossier-Presse_A4_FR.pdf (accessed 2026-11-29; 1,506 words).

### Hemp is "regenerative" (rotation, soil, nitrogen, biodiversity)
- status: [UNSUPPORTED] for all five makers
- what the evidence says: Dun Agro states no pesticides and deep roots improving soil structure (first-party, milieudatabase.nl page, undated). Studio Dørff's catalogue text says hemp "can contribute to reduced nitrogen inputs and support agricultural biodiversity" (catalogue, no source). Hempstatic's report says hemp "binds up to 46% of its dry biomass weight in CO" (symbol lost in extraction; if CO2, this confuses carbon content, about 47–48% of dry matter, with CO2, which would be about 170%). Not one document gives a soil carbon, nutrient or biodiversity measurement, before or after.
- limits: absence from the documents I opened is not proof of absence in the world.

### Hempstatic report (question 4)
- status: [FIRST-PARTY] in substance, with [PRIMARY] third-party lab and pilot work for acoustics and fire
- what the evidence says: Interreg Central Europe, "D.2.2.1 Report on tested bio-concrete solutions", v4.0, 30.09.2025. Authors include Elena Yaneva of Hempstatic (CEO and co-founder per a Vienna event listing seen in search). Lab data: water vapour, colour (ISO 4892-2), emissions (EN 16516, 28-day TVOC 90 µg/m³, formaldehyde 0.23 µg/m³), SBI fire test (B-s1,d0). The ISO 354 absorption curve was **supplied by the producer**. Pilot: Nigrad, Dogose near Maribor, ZAG measured RT before (2025-05-30) and after (2025-07-08), 38 panels, 9.5 m² face area on the ground floor, 4.5 m² upstairs, RT reduced by 0.5 s at 500 Hz in both rooms, in two rooms joined by an open stair (the report says this is a deviation from ISO 354). The report concedes thermal performance was not measured.
- the LCA: compares Hempstatic "insulation panels" with flexible PUR foam, FU 1 m². Table 4 phases: biocomposite −0.079 + 0.3566 + 0.0659 + 0 = 0.343 kg CO2e/FU; PUR 1.424 + 1.424 + 0.0356 + 0.10 = 2.984. Stated totals: −38.27 vs 680 kg CO2e/m². The totals do not equal the phase sums; the percentage from phases is 88.5%, from the stated totals 105.6%, the text says "approximately 94%" and elsewhere "up to 84%". The product tested is an acoustic absorber, the baseline an insulation foam, and the report says elsewhere that the panels have a gypsum-based bonder (2.5.2) against "lime-based" in 2.1.1. No author, tool, database, EPD number or boundary for the LCA is given.
- **"118.8 kg CO2e saved per m3": not in this report, not on the catalogue page.** The catalogue says "84% lower CO2" and gives no per-m³ figure. Source not found; first-party at best.
- limits: no thermal data, no EPD, no hectares or origin of the shiv ("by-product of industrial hemp" only).
- source: Kustermann A., Zentner J., Hausner L., Yaneva E., Gutsmandl S., Rudolf R., Palou M., Interreg Central Europe, D.2.2.1, 2025. https://www.interreg-central.eu/wp-content/uploads/2026/07/D.2.2.1-Report-on-tested-bio-concrete-products.pdf (accessed 2026-11-29; 12,893 words).

### Straw is a by-product, binder-free (question 5)
- status: [FIRST-PARTY] for istraw; [PRIMARY] for EcoCocon's allocation
- what the evidence says: istraw: catalogue says straw is "a widely available agricultural by-product, sourced regionally where possible", panels "without added binders", lignin as binder, laminated with recycled cardboard; mdf bonded with "solvent-free, emission-free adhesives". Handbook URL in the card returns 404 (S3 bucket, one failed fetch, not retried). One search-result summary says 98% straw content; not opened. EcoCocon EPD: straw is bought from the market; the ecoinvent straw dataset carries a **9.7% economic allocation factor**, which means straw has a price and a share of the farm's burden, i.e. a co-product, not a free waste. The EPD does not say where the straw is grown. In every case straw already has competing uses (soil incorporation, animal bedding) that none of these documents discusses.
- limits: nothing about soil carbon removed when straw leaves the field, which is the actual regenerative question.
- source: EcoCocon s.r.o., Straw Panel from EcoCocon, EPD-IES-0033692:003, 2026. https://ecococon.eu/assets/legal/epd_ecococon_2024.pdf (accessed 2026-11-29; 18,149 words). (The 2022 EPD link in a search result returned an HTML page, not a PDF; one failed fetch.)

### Hempcrete's net carbon claim is disputed in the literature (question 6, search against my own best claim)
- status: [ATTRIBUTED] via search-result summaries only; **papers not opened** (see section 12)
- what the evidence says: Arehart, Nelson and Srubar (J. Cleaner Production 266, 121846, 2020) is described in the search result as a theoretical model of 36 hempcrete mixes for a 1 m² wall with U = 0.27 W/m²K, estimating 18.5–38.4% of binder emissions recoverable by in-situ carbonation and a minimum life-cycle result of −16.0 kg CO2e/FU once biogenic storage is counted. Another search result (a later cradle-to-gate study of 36 US mixes, Developments in the Built Environment, Dec 2024) is summarised as finding that not all mixes are net storing, one high-density cement-based mix emitting about 8.16 kg CO2/m². An Italian LCA is summarised as questioning the assumption of full carbonation (XRD). A Carbon Leadership Forum thread is cited on 100-year GWP versus long-horizon accounting (forum post, not peer-reviewed).
- relation to ISOHEMP: ISOHEMP's EPD sits on the less favourable side of Arehart's range: A1–B1 −11.45 and A1–C4 +64.42 kg CO2e/m² at U ≈ 0.19, because it uses the EN 15804 rule and landfills the biogenic carbon. The disagreement in the literature is about accounting conventions (does stored carbon count while the building stands, how long, and what is the end-of-life), plus mix design and carbonation rate. The EPD itself says the end-of-life it models is an assumption.
- limits: none of these papers opened; do not cite figures as read.

### Adaptavate (company status)
- status: [PRIMARY] for trading; [FIRST-PARTY] for composition
- what the evidence says: Adaptavate Ltd, Unit 7 Vertex Business Park, Bristol; TDS revised 8 September 2026; Jewson nationwide stocking (press release May 2025); year review December 2025 mentions a £2.7 m pre-Series A round and a planned Series A in 2026. Companies House search lists ADAPTAVATE LIMITED (09214364, incorporated 2014-09-11) and ADAPTAVATE INNOVATIONS LIMITED (10108546, incorporated 2016-04-07); status not retrieved from the listing. The catalogue entry (2018, "hemp lime plaster", "Renewable: No") is a 2018 listing that predates the 2023 Thermal/Universal/Smooth range. Hemp is named only in the Universal TDS; the website states "no Portland cement, no gypsum, no synthetics" and gives no ingredient list or carbon figure.
- limits: no percentage of hemp, no EPD.
- source: Adaptavate Ltd, TDS Breathaplasta Thermal and Universal, https://adaptavate.com/media/pages/resources/specification/3c1f273da1-1761216268/tds_thermal_plaster.pdf and .../4c17e9e92e-1761216278/tds_universal_plaster.pdf (accessed 2026-11-29; 1,003 and 1,033 words); https://adaptavate.com/news/adaptavates-transformational-year-2025 (accessed 2026-11-29).

### Studio Dørff "hempcrete façade element"
- status: [UNSUPPORTED]
- what the evidence says: the catalogue entry has no dimensions, density, binder ratio, test or reference project. A web search for the studio found only the catalogue entry. Contact is login-gated. The text describes design features (niches, nesting boxes, green zones), none quantified. Verdict: a design proposal, not a product, until the studio shows a made, tested element. Single-email question: "Has a hempcrete element with integrated habitat features been manufactured, by whom, and where is it installed?"

### Faay "stores more than 580 kg CO2 per m3"
- status: [UNSUPPORTED]
- what the evidence says: no method, no EPD, no boundary found. The only environmental marks I found are ISO 14001/9001, KOMO, FSC, PEFC and a NIBE classification, all on the product or the factory. NBD specification: fibre-reinforced gypsum faces 2 × 10 mm (one side) and 15 mm (other) around a flax core. The maker says the shives are a by-product of linen, paper and linseed production (a search-result summary of a maker document; the catalogue's flax-wall-core page says the same). The figure is consistent in size with the gross carbon content of a flax-shive core (about 350 kg of dry biomass per m³ at 1.65 kg CO2/kg is 580 kg, my back-calculation with an assumed carbon fraction) but that would be gross uptake in a panel half made of gypsum board, not a net figure per m³ of wall.
- source: Faay Vianen B.V., press release "FAAY scheidingswanden", undated, https://www.faay.nl/wp-content/uploads/persbericht-Faay-Scheidingswanden.pdf (accessed 2026-11-29; 783 words); NBD bestektekst FAAY wanden, https://nbd-online.nl/download/49428-210225-Bestekteksten-FAAY-wanden-en-plafonds-Kingsize (Word .doc, text strings only, accessed 2026-11-29).

## 8. Arithmetic (mine, working shown)

1. **EPD module sums (kg CO2e per m², GWP-total):** A1–A3 = 1.56 + 5.19 − 24.1 = −17.35 (EPD states −17.38). A1–B1 = −17.35 + 1.48 + 14.0 − 9.57 = −11.44 (−11.45). A1–C4 = −11.44 + 0.543 + 1.88 + 0.309 + 73.1 = 64.39 (64.42). A1–D = 56.2. All within rounding; the EPD's own summary survives. Module-to-column mapping was read from the table's value order in the raw extraction, then confirmed against the EPD's own summary figures.
2. **Biogenic balance:** −62.0 (A1) − 11.5 (A3) + 10.7 (A5) + 72.2 (C4) = +9.4 net biogenic over A1–C4, positive because the landfill methane is characterised at 29.8 for biogenic CH4. Fossil-class A1–C4 = 53.7, of which carbonation is about −22 (A3 −12.6 incl. operating emissions, B1 −9.57).
3. **EPD 2021 A1–C4:** −19.83 + 2.11 + 7.59 − 13.0 + 0.481 + 1.42 + 0.261 + 53.1 = +32.1.
4. **Hemp mass from the biogenic figure:** 61.97 kg CO2 ÷ 1.572 kg CO2/kg shiv = 39.4 kg shiv = 34.2% of 115.2 kg. Per m³: 61.97 ÷ 0.36 = 172.1 kg CO2 (EPD prints 172.1, survives). EPD 2021: 34.2 kg × 1.517 = 51.9 kg CO2 (survives).
5. **Density × volume:** block 0.6 × 0.2 × 0.36 = 0.0432 m³ × 320 = 13.8 kg; × 8.333 blocks = 115.2 kg (survives). 2021: 5.556 × 0.6 × 0.3 × 0.36 = 0.36 m³; × 340 = 122.4 kg (survives). ATG gross dry 270 kg/m³ × 0.36 = 97.2 kg dry; EPD 115.2 ÷ 1.12 = 102.9 kg dry at 12% moisture; EPD dry components 83–115 (mid 99). The three sit within about 6% of each other. Maximum block weight 17.2 kg (EPD, datasheet pallet 455 kg) implies 398 kg/m³ for the heaviest block, 24% above nominal.
6. **Thermal resistance and U-value (360 mm).** R = 0.36 ÷ 0.067 = 5.373 (EPD dry, "5.37"); 0.36 ÷ 0.071 = 5.070 ("5.07 at 50% RH"). The EPD and the datasheet R-row survive; the catalogue's pairing "0.071 W/mK ... up to 5.37 m²K/W" does not (0.36 ÷ 0.071 = 5.07). With EN ISO 6946 surface resistances Rsi 0.13 + Rse 0.04: U = 1 ÷ (5.07 + 0.17) = **0.191 W/m²K**; with dry λ: 1 ÷ (5.373 + 0.17) = 0.180; with 2 × 15 mm plaster at an assumed λ 0.7: 0.189. For the thin group at the ATG 90/90 λ 0.080, a 250 mm wall: R = 3.125, U = 0.30 (at 0.071: 0.27). Datasheet R-row for 75 mm: 0.075 ÷ 0.071 = 1.056, matches the printed 1.06, but the table prints λ 0.075 for the thin blocks, which would give 1.00; the R-row seems to use the thick-block λ for every thickness (about 6% generous for 75 mm blocks; I could not verify which columns the 355/0.075 group spans).
7. **Phase shift sanity check:** α = λ/(ρc) = 0.067 ÷ (320 × 1,400) = 1.5e−7 m²/s (c assumed 1,400 J/kgK); penetration depth sqrt(αT/π) for T = 86,400 s = 0.064 m; lag ≈ d/δ/(2π) × 24 h = 21 h for 0.36 m. The datasheet's 23.6 h is the same order; plausible.
8. **Carbonation ceiling:** 59 kg binder × (44.01 ÷ 74.09) × 0.85 = 29.8 kg CO2; EPD claims 23.51 (79%).
9. **Press-kit slogan:** 51.87 kg per m² ÷ 0.36 = 144 kg per m³, so the stated "per m³" is wrong by a factor 2.8 and is gross hemp biogenic content in any case. The slogan is the 2021 figure although the 2025 EPD has −62.0 (gross) and +64.42 (net grave).
10. **Volume of hemp (estimate):** see section 7, 500–2,300 ha.
11. **Datasheet composition by volume (inference):** shiv 39.4 kg ÷ 110 = 0.358; NHL 47.5 ÷ 700 = 0.068; air lime 11.5 ÷ 500 = 0.023; shares 80 / 15 / 5% vs datasheet 80 / 11 / 9. Bulk densities are my assumptions.
12. **Dun Agro:** 0.18 ÷ 0.039 = 4.615, 0.03 ÷ 0.039 = 0.769 (brochure rows survive); 0.14 ÷ 0.039 = 3.59 (RVO Rd ≥ 3.5, survives).
13. **EcoCocon:** 48.7 + 17.79 + 3.94 + 0.55 = 70.98 (survives); 178 kg/m³ × 0.4 m = 71.2 (survives). A1–C4 = −94.0 + 27.4 + 1.44 + 0.025 + 1.43 + 102 + 0.005 = +38.3. Straw share 68.6%, not 89%.
14. **Hempstatic:** see section 7; phase sums 0.343 and 2.984 vs stated totals −38.27 and 680. Phase-based reduction 88.5%; total-based 105.6%.

## 9. Verification analysis

README taxonomy, and what each logo actually covers:

| Mark | What it certifies | Level and date | Taxonomy row | Independent of the maker? |
| --- | --- | --- | --- | --- |
| ATG 3169 (UBAtc) | the block meets stated performance, under production control | issued 2026-02-06, valid to 2031-02-05; Buildwise/SECO approval, BCCA certification | Threshold-based (physical product) | Yes for performance; disclaimer excludes health and "sustainable use of raw materials" |
| B-EPD 025-0078-002 | a calculated LCA conforms to EN 15804+A2 and the B-EPD PCR | 2025-10-06 to 2030-10-06; verified by WeLOOP (a consultancy) 2025-08-19 | Not in the taxonomy: a disclosure of a modelled number. Closest: measured-and-modelled, product only | Verifier independent of the author; but the author (ULiège) was commissioned by the owner, the inputs are the owner's data, and the programme operator takes no responsibility for the content |
| EcoCocon EPD (International EPD System) | same | 2026-09-25 to 2031-09-25, verifier David Palm | same | same pattern |
| Dun Agro DoP / NMD data | declared performance under EAD 040005; NMD category 1 data | DoP-24/67/001 | Threshold-based (manufacturer's declaration) | Maker's own declaration; NMD check not read |
| FSC / PEFC / KOMO (Faay) | wood in the panel, product quality | not dated | Practice-based on the timber; nothing on flax | Third-party certifiers; no relevance to the flax |
| Farm side (all) | nothing | – | **No scheme at all** | – |

The pattern is the same as [[Bananatex]] and [[Ponda BioPuff]]: the verified artefact is the product or the calculation, and the land has no mark. The ATG says so in writing. The one useful addition is that the EPD, uniquely among the documents here, shows *which* of its numbers are conventions: it prints the EN 15804 rule that biogenic carbon is to be re-emitted. "Does the product store carbon?" is answered in the document: in the building yes, in the landfill model no; carbonation is the only credit that survives, and it is an estimate.

Three questions from the README: (1) Did anyone measure it? Product: yes. Land: no. (2) Who, and who paid? The EPD's author is a university commissioned by the manufacturer; the verifier is a consultancy hired through that process. (3) Could the measurement have detected the claimed change? There is no land measurement, so the question is empty.

## 10. People, organizations, projects (operating as of 2026-11-29?)

- **IsoHemp SA/NV**, Fernelmont, Belgium; founded 2012 by Olivier Beghin (CEO), Jean-Baptiste de Mahieu, Anthony De Mot (operations); 50+ staff; second plant opened 2021; RecyHemp line announced 2025-09-12 (1.25 M euro, 460,000 euro from the Walloon recovery plan). Operating: yes (press kit 2025-09, ATG Feb 2026).
- **ULiège, Prof. Angélique Léonard and Dr Sylvie Groslambert**: authors of both EPDs and of an earlier SETAC conference poster on IsoHemp (2016; not opened).
- **WeLOOP (Naeem Adibi)**: verifier of both EPDs. A consultancy.
- **UBAtc / Buildwise / SECO / BCCA**: approval and certification bodies.
- **La Chanvrière de l'Aube**: French hemp cooperative, shiv supplier per the 2021 EPD. Operating (search summaries).
- **Dun Agro Hemp Group**, Oude Pekela NL: operating (RVO page checked 2026-10-08). Area 928–1,600 ha depending on source and year; undated or unopened sources.
- **Hempstatic GmbH**, Vienna: start-up; CEO Elena Yaneva; Interreg Central Europe partner. Operating as of the 2025-09-30 report; no later dated source.
- **Adaptavate Ltd**, Bristol: operating (TDS 2026-09-08). Investors named in its Dec 2025 post include British Land and Kajima.
- **EcoCocon s.r.o.**, Voderady SK: operating (EPD 2026-09-25). **Strotec B.V.**: not verified beyond the catalogue and a DDW listing.
- **istraw.projects GmbH**, Kirchanschöring DE: operating per trade listings (undated).
- **Faay Vianen B.V.**: operating, long-standing.
- **Studio Dørff**: not found.

## 11. Leads not chased, and single-email questions

- To ISOHEMP (De Mahieu, jb@isohemp.be per the EPD): the hectare and farm count behind 1.25 M blocks; whether any farm-side certificate (organic, ISCC, SAI) applies; the basis (mass or volume) of the datasheet's 80/9/11; why the 2025 recipe changed; whether RecyHemp has taken any end-of-life block yet.
- The b-epd.be registry record for 025-0078-002 and 21-0078-001, to confirm the status of the 2021 declaration (not fetched).
- Materialbank.eu ISOHEMP price listing (seen in a search result; not opened).
- NMD entries for Dun Agro hemp mats, and the DoP-24/67/001 PDF.
- La Chanvrière's own area and member figures; Agribalyse hemp inventory (what the farm is modelled as, including nitrogen).
- istraw: ETA 22/0233 text on eota.eu; the straw-board handbook (404 at the card URL; ask the maker).
- The four hempcrete carbon papers, in full: Arehart et al. 2020, the 2024 Developments in the Built Environment study, the Italian LCA (Pelosato), and Lecompte et al. 2017 (cited by the EPD for the carbonation assumption).
- Ithra materials page for Hempstatic (timed out); Hempstatic's own site (hempstatic.com 302-redirected to allhemp.com, which I did not follow because I could not tell whether it is the same company).
- Strotec DDW programme page and the Eindhoven project (Rustenburgstraat, 89 homes; search summary only).
- Companies House status of the two Adaptavate entities.

## 12. Could not reach

- doaj.org (403), mdpi.com (403), aisberg.unibg.it (403), scholar.colorado.edu (403): one fetch each, not retried by another tool. ui.adsabs.harvard.edu returned an empty page (JavaScript). Consequence: the hempcrete-literature check rests on search-result summaries.
- orbi.uliege.be record pages: one WebFetch failed with a DNS error (EAI_AGAIN); the bitstream PDF itself downloaded by curl. No further attempts at the record page.
- isohemp.com datasheet path in cards.md: 404 (one attempt); substitute copies read.
- tososto.fra1.digitaloceanspaces.com (istraw handbook): 404, one attempt.
- ecococon.eu 2022 EPD link: served an HTML downloads page instead of a PDF (one failed fetch); the 2024-path PDF worked.
- site.ddw.nl: 301 then 503 (Retry-After 3600); stopped.
- materials.ithra.com: timeout; wu.ac.at event page: 404.
- hempstatic.com: 302 redirect to allhemp.com, not followed.
- Material District brand pages and contact forms are login-gated.

## 13. Source list (opened)

1. UBAtc, ATG 3169, ISOHEMP hemp concrete unit, valid 06/02/2026–05/02/2031. https://www.isohemp.com/sites/default/files/2026-02/ATG3169E_0.pdf. 5,172 words layout / 5,168 raw. Accessed 2026-11-29.
2. Léonard A., Groslambert S., B-EPD 025-0078-002 IsoHemp PAL36EX, 06.10.2025. https://orbi.uliege.be/bitstream/2268/339259/1/B-EPD%20-%20025-0078-002%20-%20IsoHemp%20PAL36EX%20-%20VF%20-%20signed.pdf. 10,063 / 10,053 words. Accessed 2026-11-29.
3. Léonard A., Groslambert S., B-EPD 21-0078-001 IsoHemp PAL36, 16.09.2021. https://cdn.shopify.com/s/files/1/0754/5684/0023/files/b-epd_21-0078-001-00-00-fr_isohemp_pal36_signed.pdf. 9,614 / 9,605 words. Accessed 2026-11-29.
4. IsoHemp, Technical data sheet – Hemp blocks, updated 10/05/25. https://s3.us-east-2.amazonaws.com/prod-hml/ISH_technical_datasheet_Hempblock_EN_2025_2026-02-24-175523_trnb.pdf (857 words); 2024 version https://byggematerialer.dk/isohemp-block-datablad-1419758/fil-files/Technical-data-sheet-hemp-blocks-2024-EN.pdf (827 words). Accessed 2026-11-29.
5. IsoHemp, press kit "IsoHemp lance RecyHemp", 12 Sept 2025. https://www.isohemp.com/sites/default/files/2025-09/IH_RECY_INNAUG_Dossier-Presse_A4_FR.pdf. 1,506 / 1,498 words. Accessed 2026-11-29.
6. IsoHemp, brochure "Naturellement Performant" UK 2026. https://www.isohemp.com/sites/default/files/2026-01/IH_Brochure_Naturellement-Performant_UK_2026-1_0.pdf. 536 / 534 words (grepped, not read through). Accessed 2026-11-29.
7. Kustermann A. et al., Interreg Central Europe D.2.2.1 Report on tested bio-concrete solutions, v4.0, 30.09.2025. https://www.interreg-central.eu/wp-content/uploads/2026/07/D.2.2.1-Report-on-tested-bio-concrete-products.pdf. 6,447 / 6,446 words. Accessed 2026-11-29.
8. EcoCocon s.r.o., EPD-IES-0033692:003, Straw Panel from EcoCocon, 2026-09-25. https://ecococon.eu/assets/legal/epd_ecococon_2024.pdf. 9,088 / 9,061 words. Accessed 2026-11-29.
9. Dun Agro / Bouwcenter Concordia, brochure "Hennep isolatiematten", undated. https://api.bouwcenter.nl/siteassets/ventures/concordia/bio-based/bcconcordia_dunagro_folder_Isolatiematten_nl.pdf. 622 / 623 words. Accessed 2026-11-29.
10. RVO, meldcode KA27135 Dun Agro hennep isolatiemat – Gevel. https://www.rvo.nl/meldcodes-isolatie/ka27135-dun-agro-dun-agro-hennep-isolatiemat-gevel (fetched through a summarising tool; content "last checked 8 October 2026"). Accessed 2026-11-29.
11. milieudatabase.nl, "Building with hemp fibre: Dun Agro now with 7 environmental declarations in the NMD", undated. https://milieudatabase.nl/en/database/featured-category-1-product-card-holder-in-dutch/building-with-hemp-fibre-dun-agro-now-with-7-environmental-declarations-in-the-nmd/ (summarising tool). Accessed 2026-11-29.
12. Adaptavate Ltd, TDS Breathaplasta Thermal (1,003 words) and Universal (1,033 words). URLs in section 7. Accessed 2026-11-29.
13. Adaptavate, "Adaptavate's transformational year", Dec 2025; product page /products/breathaplasta. https://adaptavate.com/news/adaptavates-transformational-year-2025 (summarising tool). Accessed 2026-11-29.
14. Companies House, search "adaptavate", https://find-and-update.company-information.service.gov.uk/search/companies?q=adaptavate (list only; status not shown). Accessed 2026-11-29.
15. Faay Vianen B.V., press release (783 words) and NBD bestektekst (.doc strings). URLs in section 7. Accessed 2026-11-29.
16. Material District catalogue pages (local harvest): hemp-blocks (listed 2026-02-14), hemp-insulation-mats (2026-10-29), hempstatic (2025-03-06), istraw (2026-02-18), strotec-facade (2026-08-27), faay (2023-12-18), flax-wall-core (2021-04-13), hempcrete-facade-element (2026-02-14), breathaplasta (2018-07-25).

Search-result summaries consulted but **not opened** (leads only): Arehart et al. 2020 abstract; 2024 Developments in the Built Environment cradle-to-gate hempcrete study; Pelosato et al. (Bergamo); Carbon Leadership Forum thread; La Chanvrière figures (DRAAF, Journal des Entreprises, Terre-net); Walloon agriculture hemp document; Heinze istraw listings; Companies House unrelated entity ADAPTTECH LIMITED (not Adaptavate; disregard).

Token cost: the harness gave no per-phase counts to this agent, so none are stated here rather than estimated. Qualitatively: nearly all the value came from three PDFs (ATG, both EPDs) read in full; the web searches mostly returned leads that had to be re-opened as documents.
