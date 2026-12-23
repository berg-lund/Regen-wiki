---
title: Durable carbon removal
type: concept
status: draft
tags: [concept, carbon-removal, cdr, carbon-markets, verification, biochar, permanence]
scale: Global voluntary and, from 2026, EU-regulated carbon markets
origin: Emerged as a distinct market category around 2020, separating "permanent" removals from forestry and soil offsets
related: ["[[Biochar]]", "[[European Biochar Certificate]]", "[[Pyrolysis]]", "[[Regenerative end of life]]", "[[Savory Institute]]", "[[Climate Beneficial wool]]"]
updated: 2026-12-23
---

# Durable carbon removal

> [!abstract] In one sentence
> The market for carbon that is removed from the atmosphere and expected to stay removed for centuries rather than decades — a category invented to escape the credibility problems of forestry offsets, now overwhelmingly supplied by [[Biochar]], and currently arguing with itself about how to measure the one property it is named after.

## What it is

A carbon credit is a promise about the future. The useful distinction is **how long the promise lasts**:

| | Typical durability | Reversal risk | Examples |
| --- | --- | --- | --- |
| **Avoided emissions** | n/a — nothing is removed | n/a | Most legacy offsets |
| **Nature-based removal** | Decades | High — fire, harvest, drought, management change | Afforestation, soil carbon — see [[Climate Beneficial wool]] and [[Savory Institute]] for how fragile this gets |
| **Durable removal** | **Centuries to millennia** | Low | Biochar, BECCS, direct air capture with geological storage, enhanced weathering |

The category exists because the first two kept failing audits. Durable removal was defined to be the thing that couldn't burn down.

In practice the category is far less diverse than its definition suggests. Direct air capture is expensive and tiny. BECCS is large but tied to specific industrial sites. **Biochar is cheap, deployable with existing equipment, and verifiable at the moment it is produced** — so it supplies almost all of the volume that actually gets delivered.

## Why it is regenerative — and where it is only "less bad"

Durable removal is, strictly, a *remediation* category rather than a regenerative one: it takes carbon out of the air and does not necessarily do anything for an ecosystem. A buried tonne of char in an inert landfill would count.

Biochar is the exception within the category, and that is precisely why it matters to this wiki: the same tonne can store carbon **and** do something useful on the way — hold water in an urban planting bed, filter zinc out of road runoff, sequence through a livestock cycle. See [[Cascading biochar use]].

The tension is that the carbon market pays for the first and is indifferent to the second. See Limits.

## How permanence is measured

For biochar this comes down to one number and a growing argument about it.

**The incumbent metric is the H/C<sub>org</sub> molar ratio** — hydrogen to organic carbon. Low hydrogen means a condensed, aromatic, fused carbon structure that microbes struggle to break down. The thresholds in use:

| Threshold | Who uses it | Meaning |
| --- | --- | --- |
| H/C<sub>org</sub> < 0.7 | [[European Biochar Certificate]], basic requirement | Qualifies as biochar at all |
| H/C<sub>org</sub> < 0.5 | Isometric, CRCF-aligned module, per production batch | Creditable |
| H/C<sub>org</sub> ≤ 0.4 | Carbon Standards, EBC persistence class | Highly persistent; a **fixed 75% permanence factor** is applied |
| ~0.3%/year decay | Common modelling assumption | ≈ 74% of carbon remaining after 100 years |

**The argument has two sides, and they pull in opposite directions.** This is worth laying out because almost all coverage picks one and presents it as the consensus:

- **"H/C alone is not enough."** Petersen and Sanei (2025, *GCB Bioenergy*) argue H/C is a robust proxy for carbonisation but should not be used alone to judge permanence, and should be paired with **random reflectance (R₀)** petrographic analysis. Sanei et al. (2024) proposed a 2% reflectance benchmark for the inertinite fraction — the most stable carbon. Reflectance is now in the EU's draft biochar methodology. The warning attached: metric limitations could undermine the credibility of the credit systems that rely on them.
- **"The current model understates biochar, not overstates it."** The same group's work on the two-pool decay model argues its *parameterisation* may not adequately reflect biochar's sequestration potential — that is, the standard model may be too pessimistic. Ringsby and Maher (2025) ask directly whether oversimplified durability metrics undervalue biochar carbon removal.

So the state of play is: everyone agrees the metric is crude; nobody agrees in which direction it is wrong.

## Regulation: the EU CRCF

The **Carbon Removals and Carbon Farming Regulation (EU) 2024/3012** created the EU's first public certification framework for carbon removal. Its permanent-removals methodology — covering biochar carbon removal (BCR) alongside DACCS and BioCCS — was adopted by the Commission on **3 February 2026** as Delegated Regulation (EU) 2026/285, published in the Official Journal on 17 April and in force from **7 May 2026**.

What it changes:

- **Only the stable fraction counts.** The methodology certifies only the portion of biochar durable enough to be considered permanent, rather than the whole carbon content.
- **The activity period was cut from 10 years to 5** during drafting.
- **Nothing has been certified under it yet.** No certification scheme has been recognised, so no CRCF unit could be issued in 2026; recognition was expected to open during the year, with first certified units late 2026 or 2027. *Update, 2026-12-23:* nine schemes have applied, among them Isometric, Puro.earth and Carbon Standards International; none is recognised, and the Commission now expects the first recognitions around the first quarter of 2027 ([Commission list](https://climate.ec.europa.eu/eu-action/carbon-removals-and-carbon-farming/certification-schemes_en)). The separate rules for soil, peat and trees are on [[Carbon farming]].
- **It is being challenged.** Environmental NGOs filed an internal review request arguing the approach will not deliver permanent removal as the regulation requires, and flagging the absence of monitoring rules for biochar specifically. The Commission's own carbon removal expert group raised concerns before adoption.

A separate methodology for **carbon storage in building products** was planned for the end of 2026 — the one that would matter for [[Biochar concrete]] and [[Biochar clay plaster]].

## Material outputs

| Output | Notes | Page |
| --- | --- | --- |
| Carbon removal credits (CORCs, and CRCF units from 2026/27) | The traded product | — |
| A revenue stream that pays for biochar plants | The reason Nordic municipal plants pencil at all | [[Swedish municipal biochar plants]] |
| Certified biochar | The physical product, whose spec is now partly set by credit rules | [[Biochar]] |

## Relevance to architecture & industrial design

- **It is the money behind the material.** A biochar plant's economics usually rest on three legs — char sales, recovered heat, and carbon credits. Specifying biochar means buying into a product whose price is partly set by a commodity market in promises.
- **The buildings methodology is the one to watch.** If carbon stored in building products becomes certifiable under the CRCF, the economics of [[Biochar concrete]], biochar-filled polymers and biochar plasters change materially, and so does the pressure to use them.
- **It is a worked example of the wiki's verification problem, at scale.** The question the README asks of every page — *did anyone measure it, and who was that someone?* — has an uncomfortable answer here. See below.

## Limits, tensions & open questions

> [!warning] Verification happens at the kiln, not in the ground
> Biochar credits are issued on the basis of **how much char was produced, what its H/C<sub>org</sub> was, and that it was delivered to an approved use**. Nobody goes back to the field and measures. That is not a scandal — the physical argument for aromatic carbon stability is genuinely strong, and this is why biochar can be audited cheaply at all. But it should be named plainly: the certificate attests to a *material property at the point of manufacture* and a *modelled decay curve*, not to a measured outcome.
>
> On the README's scale, this is **threshold-based** verification. It is more rigorous than the plan-based schemes elsewhere in this wiki, and it is not outcome-based.

- **Market concentration is extreme.** Biochar supplied **89.4%** of the 116,800 tonnes of durable CDR delivered in Q2 2025 (CDR.fyi), and secondary trackers put biochar at 93–94% of *contracted* volume in Q1 2026. Within that, one Bolivian producer, Exomad Green, has claimed around **half of all biochar carbon removal credits globally**, and signed a 1.24 Mt, ten-year agreement with Microsoft in May 2025. A category defined by its reliability is currently one company's supply chain away from a credibility event.
- **Puro.earth reports a much lower share — 43% of market-verified durable volumes** — because it is measuring something different. Delivered, contracted, issued and verified are four different numbers, and coverage mixes them freely. Treat any single percentage with suspicion unless it names which.
- **Credits reward the wrong property.** Revenue per tonne of carbon rewards making char with the lowest possible H/C, which means the highest pyrolysis temperature, which means the **lowest yield** and often the least agronomically useful product. The incentive pushes against the use that justified the material.
- **Feedstock sourcing is the weak joint.** The carbon case collapses if the biomass would otherwise have stayed as living forest, or if the heat it displaced was already renewable. Producer claims about "forestry residues" rest on certification systems that are themselves contested, and no independent assessment of the largest producers' sourcing surfaced in researching this page.
- **The whole category is first-party, again.** Standards owned by private Swiss companies, auditors contracted by the certified party, registries owned by marketplaces. The CRCF is the first attempt at a public framework, and it is under legal challenge from the environmental groups it was meant to satisfy.
- **It is not a substitute for not emitting**, and the most common misuse of this page's subject is as a line item that lets a buyer avoid harder decisions.

## Related
- [[Biochar]] — the material that supplies this market
- [[European Biochar Certificate]] — the standard that defines the product
- [[Pyrolysis]] — where the temperature-versus-yield trade-off is actually made
- [[Savory Institute]] · [[Climate Beneficial wool]] — the nature-based alternative and why its permanence is weaker
- [[Regenerative end of life]] · [[BECCS]] · [[Direct air capture]] · [[Enhanced weathering]]

## Sources
1. European Commission, "EU sets world's first voluntary standard for permanent carbon removals", 3 February 2026. https://climate.ec.europa.eu/news-other-reads/news/eu-sets-worlds-first-voluntary-standard-permanent-carbon-removals-2026-02-03_en — accessed 2026-11-05
2. European Commission, "Certification methodologies" — carbon removals and carbon farming. https://climate.ec.europa.eu/areas-action/carbon-removals-and-carbon-farming/certification-methodologies_en — accessed 2026-11-05
3. European Parliamentary Research Service, "Certifying EU permanent carbon removals", briefing, 2026. https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/785709/EPRS_BRI(2026)785709_EN.pdf — accessed 2026-11-05
4. Bellona Europa, "The European Commission moves forward with CRCF permanent removals despite concerns from the Carbon Removal Expert Group", 17 November 2025. *(advocacy organisation)* https://eu.bellona.org/2025/11/17/the-european-commission-moves-forward-with-crcf-permanent-removals-despite-concerns-from-the-carbon-removal-expert-group/ — accessed 2026-11-05
5. WWF EU, "Environmental NGOs challenge the Commission on EU carbon removal methodologies". *(advocacy organisation)* https://www.wwf.eu/ — accessed 2026-11-05
6. Carbon Gap, "EU CRCF Explained: Inside the EU's Carbon Removal Certification" — recognition timeline. https://tracker.carbongap.org/policy/crcf/ — accessed 2026-11-05
7. Isometric, "Explaining random reflectance" — the 2% R₀ benchmark and its inclusion in EU draft methodology. *(registry with a commercial interest in the metric)* https://isometric.com/writing-articles/explaining-random-reflectance — accessed 2026-11-05
8. H. Petersen and H. Sanei, "The H/C molar ratio and its potential pitfalls for determining biochar's permanence", *GCB Bioenergy*, 2025. https://pub.geus.dk/en/publications/the-hc-molar-ratio-and-its-potential-pitfalls-for-determining-bio/ — accessed 2026-11-05
9. H. Sanei et al., critique of the two-pool decay model's parameterisation, *Biochar* 7, 2025. https://doaj.org/article/15e946f581124ea6938245cbb0b7ae19 — accessed 2026-11-05
10. Sylvera, "Are Biochar Carbon Credits Reliable? What to Look For in 2026". *(ratings agency; commercial interest)* https://www.sylvera.com/blog/biochar-carbon-credits — accessed 2026-11-05
11. Puro.earth, "Biochar's market leadership in carbon removal", October 2025. *(registry's own material)* https://puro.earth/insights/post/346-biochars-market-leadership-in-carbon-removal/ — accessed 2026-11-05
12. BusinessGreen, "'Historic deal': Microsoft agrees landmark biochar purchase to remove over 1.2 million tonnes of CO2", 2025. https://www.businessgreen.com/news/4413987/historic-deal-microsoft-agrees-landmark-biochar-purchase-remove-million-tonnes-co2 — accessed 2026-11-05
13. Carbon Pulse, "Exomad upgrades biochar carbon removal target to 1m t/year". https://www.qcintel.com/carbon/article/exomad-upgrades-biochar-carbon-removal-target-to-1m-t-year-49185.html — accessed 2026-11-05

---
*Images: see `attachments/images/`. Record licence and attribution for every image used.*
