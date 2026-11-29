# Dossier: Material District triage (2026-11-29)

Scope: four MaterialDistrict channels, harvested whole, triaged by script plus one reading pass by the
orchestrator. Method and costs: `RESEARCH-METHODOLOGY.md` §13. Harvester: `scripts/harvest-materialdistrict.js`.
The harvested pages and index lived in the session scratchpad and are not kept; this file is the record.

## 1. Census

| Channel (URL slug) | Entries |
| --- | --- |
| `regenerative` | 21 |
| `living-materials` | 45 |
| `net-zero-carbon` | 49 |
| `bio-based-living-materials` (the tab labelled "Bio-based materials") | **791** |
| **Union, de-duplicated** | **840** |

Overlap: 775 entries sit in one channel only, 64 in two, 1 in three. 731 are Bio-based only. The whole
database is about 3,018 material URLs (`/sitemap-materials.xml`). 428 of the 840 carry a listing date
of 2019 or earlier. **The listing date is when the page was created, not when the product launched.**

The three small channels (115 entries) are curated by MD; the Bio-based channel is a bulk class. The plan had
estimated 150–300 entries for the union; it was 840. Harvest cost was zero tokens but ~25 minutes of wall
clock at the polite rate that avoided a second 429 (see §6).

## 2. What the triage found about the catalogue itself

- **"Regenerative" on MD is loose.** In the 21-entry channel there are three kinds of thing: bio-based inputs
  (straw, hemp, seaweed, roadside hay), habitat-giving materials (Urban Reef, moss concrete, living pavement,
  sea-silt ceramics, 4D tile) and plain less-bad products (bird-safe glass, aerogel glazing, permeable brick).
- **The Bio-based channel is mostly real products that are renewable, not regenerative** — Moso bamboo
  (five products), Forbo linoleum, cork floors, wool felt, wood-fibre insulation. They pass the "on the market"
  filter easily and mostly fail the wiki's "gives something back" test.
- **The catalogue's own structured fields are qualitative** (Light, Good, Moderate). Only "Recycled content"
  carries a range. Numbers have to come from the prose and from the maker.
- **MD links to no maker site and gates "Get in touch" behind a login**, on material and brand pages alike. "On
  the market" cannot be read off MD at all.
- **Scripted flags are weak discriminators.** The score (units + 3×certificates + 3×legal suffix + 2×commercial
  words − 3×one-off words) put Moso bamboo, Forbo linoleum and Pfleiderer chipboard at the top and
  student projects at the bottom, which is the right order for "is it a product", and says nothing about the
  wiki's test. The second filter (regenerative-claim language in the page text) is what surfaced BESE,
  GreenSand, Nabasco and the willow, lupine and seagrass boards.

## 3. Coverage — what was read and what was not

| | Rows | Basis |
| --- | --- | --- |
| Tier 1: score ≥ 8 | 134 | read, description 115 chars |
| Tier A: in a curated channel, or ≥ 2 regenerative-language terms in the page | 127 further | read, description 120 chars |
| Exactly one regenerative-language term, or flagged as already in the wiki | 77 further | read, description 60–90 chars |
| **Read** | **338** | |
| **Not read** | **502** | every one has **no** regenerative-language term, score ≤ 7, and is in no curated channel |

The 502 unread rows are, by construction, products whose own page makes no claim that bears on the wiki's
test. If one is a regenerative product with an unusual vocabulary, this pass missed it. The regenerative-term
list is in the harvester's session notes in `RESEARCH-METHODOLOGY.md` §13.

Duplicates of existing wiki pages: **Ponda BioPuff** and **Bananatex**. The `in_wiki` flag also matched six
rows by substring that are *not* duplicates (a peat acoustic panel, a Typha insulation by a design studio,
a PHA pellet, a biochar cob, a mycelium panel, "hemp"); each was read.

## 4. Candidates and what happened to them

Verdict key: **AGENT** = sent to a deep dive this session · **HELD** = card made, deep dive deferred for budget ·
**TABLE** = recorded here, no page.

| Material (slug) | Maker | Market | Numbers (lead, unopened) | Fate | Why |
| --- | --- | --- | --- | --- | --- |
| hemp-blocks | ISOHEMP, BE | SOLD, 1.25 M blocks/yr (press kit 2025) | two B-EPDs, technical approval, datasheet | AGENT | fills Wanted [[Hempcrete]]; best-documented product in the pass |
| hempstatic | Hempstatic GmbH, AT | early | Interreg test report names it | AGENT | independent test document |
| istraw-…, strotec-facade, faay-… | istraw (DE), Strotec (NL), Faay Vianen (NL) | SOLD / UNKNOWN | no EPD found for istraw | AGENT | straw, flax; Wanted straw thatch |
| hemp-insulation-mats, breathaplasta-…, hempcrete-facade-element | Dun Agro, Adaptavate, Studio Dørff | UNKNOWN | — | AGENT (proportionate) | status checks |
| cork-polymer-compounds-cpcs, expanded-cork-isolation, gencork-…, granorte tiles, qualycork, seacork | Amorim, Kurkfabriek van Avermaet, others | established | not checked | AGENT | no Cork page exists; the montado is the real question |
| moso-bamboo-x-treme-cladding, -n-durance-cladding, -solid-beam | Moso International, NL | established | EPDs, FSC (to verify) | AGENT | Wanted [[Bamboo]]; EPD-rich |
| bese-elements | BESE B.V., NL (2018) | SOLD (self-reported 50+ projects/yr) | none independent found | HELD | reef/marsh restoration product; fits the reef cluster |
| greensand, xiriton-with-olivine | GreenSand (NL), Acroniq | SOLD | company/model only, figures vary 200–400 kg CO2/t to 1.25 kg per kg | HELD | Wanted [[Enhanced weathering]]; certificates are a verification case |
| elm-zero, ourcarbon | EcoLocked (DE), Bioforcetech | SOLD (self-described) | first-party only; EN 12878 claim unconfirmed | HELD | check overlap with Biochar concrete |
| nabasco-8040-…, reduco-…, voorbij-…, lupine-fibreboard, phee-…, seawood-materials, sustainable-chestnut-wood | NPSP/Nabasco, Reduco, Waardewenders, Efnasmiðjan, PHEE, BlueBlocks, Van Vliet | mixed; lupine, SeaWood, PHEE are pilots or unknown | none independent | HELD / TABLE | the "harvest as management" cluster; evidence thin |
| urban-reef, moss-concrete (Respyre), leafy-panels | Urban Reef, Respyre, Leafy | PILOT | none | TABLE | habitat products at pilot stage; no installed-site data found |
| first-circular-insulation (FC-i) | FC-i | UNKNOWN; search found nothing | — | TABLE | could not be confirmed to exist |

## 5. Refusals worth naming

- **Less bad, not regenerative:** BirdShades film, Ornilux glass, Okagel aerogel glazing, YiBrick permeable brick,
  Forbo linoleum (its "CO2 neutral" claim is an audit target for a later run), Troldtekt FUTURECEM, Pfleiderer
  OrganicBoard, Sto wood-fibre insulation, the Megara polyolefin sheets.
- **Design or research projects with no seller:** For the Sea, Traditional Indian natural dyes, the Local Linen
  project, 3D-printed clay facade bricks, GreenEdge (a designer's thesis-scale hay board), the 4D Tile, Studio
  Veenhoven's Typha insulation, Pintria, the knotweed and giant-hogweed panels.
- **Mycelium products** (Ecovative, MOGU, Mykor, Myconom, Kineco, Grown.bio and more) were not researched:
  the wiki's *Mycelium composite* page already holds the finding that matters, and a catalogue pass adds
  vendors, not evidence. Candidate for an update to that page in a later run.

## 6. Method notes from the harvest

- **Rate limit.** A first run at ~0.8 requests a second began returning HTTP 429 after ~500 requests. The script
  now sleeps 1.8 s between requests, honours `Retry-After`, and **aborts** after four consecutive 429s, leaving
  finished pages on disk so a re-run resumes. The second run made 573 further requests with no 429.
- **Channel slugs are not the tab labels.** "Bio-based materials" is `bio-based-living-materials`. Read slugs from
  the DOM after clicking the tabs.
- **Pagination ends in HTTP 404**, not an empty page.
- **Cards cannot be parsed with `innerText`**: badges, maker and title run together. Parse the detail page.

## 7. Unopened leads, and single-email questions (nobody sent them)

All market cards in `cards.md` came from search-result summaries and are unopened leads. Contact-only facts —
price, minimum order, current availability — need the maker: BESE (is the 50-projects-a-year figure sites or
orders?), GreenSand (how many tonnes sold, and what verification stands behind the certificates), BlueBlocks
(is SeaWood Materials sold or only made to order?), Efnasmiðjan (is the lupine board past prototype?), PHEE
(is the board in production?).

## 8. Outcomes after the deep dives

| Family | Result |
| --- | --- |
| ISOHEMP hemp blocks + hemp and straw products | **Hempcrete** page. Dun Agro, Adaptavate, Hempstatic, istraw, EcoCocon/Strotec, Faay and Studio Dørff became rows in that page's table; Strotec, Faay and Studio Dørff were verdict NO on their own |
| Cork (Amorim, Van Avermaet, Gencork, Seacork) | **Cork** page; compounds, Seacork, Gencork and Van Avermaet are rows. Granorte and QualyCork were read in the catalogue only |
| Moso bamboo | **Bamboo** page; N-durance and Solid Beam are rows |
| BESE, GreenSand/Xiriton, EcoLocked/OurCarbon | **Run in a second round after the window reset** (dossier `md-mineral-habitat.md`): pages **Enhanced weathering** (GreenSand as the worked case; Xiriton as a corrective paragraph) and **BESE elements**; eLM Zero became a correction to *Biochar concrete*; OurCarbon NO |
| Nabasco, Reduco, VoorBIJ, lupine, PHEE, SeaWood, chestnut | **Second round** (dossier `md-managed-land.md`): pages **Nabasco facade panels** (the EPD and fire report are for 8012, not the catalogued 8040) and **Lupine fibreboard**; Reduco, voorBIJ, PHEE, SeaWood and chestnut TABLE-ONLY, with the corrections listed in the dossier |
| Urban Reef, Respyre, Leafy, FC-i | table rows only (pilots, or not found) |

The headline findings that reached pages, each checked against the source document by the orchestrator:
ISOHEMP EPD cradle-to-grave +64.42 kg CO2e/m2 against −11.45 while standing; Moso X-treme EPD −5.50 at
production and +17.9 over all modules; Amorim insulation-board EPD declaring 4,554 kg C in 115 kg of product (**superseded**: that was the February 2023
version; the December 2023 update prints 51.29 kg C and keeps the −2,040 credit — see `md-cork-bamboo.md` and
`RESEARCH-METHODOLOGY.md` §14).
Agent token counts: 316,227 (hemp/straw), 306,377 (cork/bamboo), 239,451 (managed land) and 317,238 (mineral and habitat). See `RESEARCH-METHODOLOGY.md` §13.5–13.6.
