---
title: Pyrolysis
type: practice
status: draft
tags: [practice, pyrolysis, biochar, energy, waste, process]
parent-concept: "[[Regenerative end of life]]"
region: Worldwide; artisan kilns in the Global South, container and continuous plants in Europe
cycle-time: Minutes to hours per batch; the limiting cycle is the feedstock preparation, not the reactor
related: ["[[Biochar]]", "[[Terra preta]]", "[[Kon-Tiki kiln]]", "[[Swedish municipal biochar plants]]", "[[Ithaka Institute]]", "[[Durable carbon removal]]"]
updated: 2026-11-05
---

# Pyrolysis

> [!abstract] In one sentence
> Heating biomass to 400–800 °C with the oxygen excluded, so it decomposes into a solid carbon skeleton, a condensable oil and a combustible gas — and the part nobody warns you about is that preparing the feedstock is harder than running the reactor.

![A Kon-Tiki flame curtain kiln during a burn. The flame at the surface consumes the oxygen and the pyrolysis gases, so the char below stays in a reducing atmosphere — an open-top kiln doing the job of a sealed retort.](../attachments/images/kontiki-kiln-pyrolysis.jpg)
*Photo: Tim Brunauer, CC BY-SA 4.0. [Commons file page](https://commons.wikimedia.org/wiki/File:Kontiki_kiln.jpg)*

## How it works

Dry organic matter heated without oxygen does not burn; it falls apart. Cellulose, hemicellulose and lignin break into volatile fragments that leave as gas and vapour, and what remains behind is a fused, aromatic, mostly-carbon residue with the original cell structure still visible in it. That residue is charcoal, and when it is made to be used rather than burned it is [[Biochar]].

Three product streams come out of every pyrolysis, and the split between them is set almost entirely by **temperature and residence time**:

| Regime | Typical conditions | Favours | Used for |
| --- | --- | --- | --- |
| **Slow pyrolysis** | 350–600 °C, minutes to hours, slow heating | **Char** (~25–35% of dry feed) | Biochar production |
| **Fast pyrolysis** | ~500 °C, seconds, very rapid heating | **Bio-oil** (up to ~70%) | Liquid fuels and chemicals |
| **Gasification** | > 700–800 °C with limited air or steam | **Syngas** | Power and heat; char is a by-product |

For biochar, slow pyrolysis is the relevant regime. Higher peak temperatures give a more condensed, more stable char with higher surface area and a lower H/C<sub>org</sub> ratio — but less of it. This is the central trade-off of the whole field: **the more permanent the carbon, the less of it you get.**

Pyrolysis is also, usefully, close to energy-neutral once running. The gases are burned to heat the reactor, and the surplus becomes process heat, district heat or power. In the Nordic context that co-product is often what makes the economics work at all.

### Reactor types, in ascending order of capital cost

- **Flame curtain kilns (Kon-Tiki).** An open, cone-shaped metal or earth pit. Biomass is added in layers; the flame at the surface consumes the oxygen and the escaping pyrolysis gases, keeping the char beneath it in a reducing atmosphere. The burn is quenched with water at the end. Developed and published openly by Hans-Peter Schmidt and Paul Taylor at the [[Ithaka Institute]], explicitly as "the democratisation of biochar production" — the design can be built by a village welder and produces certifiable char. See [[Kon-Tiki kiln]].
- **Retorts and batch containers.** A sealed vessel heated externally. Telge Återvinning in Sweden runs a container solution split into a drying section and a pyrolysis section; it works, and it is labour-intensive, because material is loaded into racks and driven in and out by hand.
- **Rotating drum (trumpyrolys).** A heated rotating tube; the feedstock moves through continuously. This was the configuration in the 2025 Renova pilot test, heated by burning its own pyrolysis gases, with a peak of 700 °C.
- **Screw and auger reactors.** Continuous, compact, and the configuration where feedstock geometry causes the most trouble — see Constraints.

## Ecosystem effects

Pyrolysis has no direct ecosystem effect; it is a conversion step. Its effects are entirely downstream and are covered elsewhere: what the char does in soil is on [[Biochar]], what the carbon does in the atmosphere is on [[Durable carbon removal]].

Two things do belong here, because they are properties of the *process*:

- **PAH formation is a process-control problem, not a feedstock problem.** Polycyclic aromatic hydrocarbons form when pyrolysis vapours recondense on the char, and air ingress makes it worse. In the 2025 Renova pilot, the finished biochar passed EBC limits on metals, dioxins and furans but **failed the PAH requirements outright**, which the testers attributed to air entering the reactor at the feed point. The proposed fix in a full-scale plant was an air lock. Slow pyrolysis generally produces less PAH than gasification, and higher carrier gas flow reduces it.
- **Metals are concentrated, not destroyed.** Whatever cadmium, zinc or lead was in the feedstock ends up in a smaller mass of char. One Swedish plant design deliberately runs a second, high-temperature line specifically to drive off metals such as cadmium, which allows it to take more contaminated feedstocks.

## Material outputs

| Material | Typical form | Used for |
| --- | --- | --- |
| Biochar | Friable black granules, 1–25 mm | [[Biochar]] — soil, filtration, feed, building materials |
| Pyrolysis gas | Non-condensable, burned on site | Reactor heat, surplus to district heating |
| Bio-oil / pyrolysis oil | Dark, acidic, unstable liquid | Fuel, chemical feedstock; difficult to upgrade |
| Wood vinegar / pyroligneous acid | Condensate | Horticultural and agricultural use, traditionally |
| Recovered heat | — | District heating — the co-product that funds Nordic plants |

## Processing chain

This is the part of the page worth reading twice, because it is where biochar projects actually fail.

```
feedstock → coarse crushing → drying → screening → fine chipping → pyrolysis → quenching → sizing/charging
                └──────────────── ~43% of mass remains ────────────────┘   └── ×25% ──┘
```

A full-chain Swedish test in February 2025 put numbers on this. Starting from woody garden waste ("ris", 3–25 cm diameter):

| Step | Mass remaining |
| --- | --- |
| Coarse crushing (leaves and soil removed) | ~90% |
| Drying, screening, chipping | ~43% of the original |
| **Pyrolysis reactor** | **×25%** |
| **Finished biochar** | **~10% of incoming material** |

7,000 tonnes a year in, about 700 tonnes of biochar out — and the report notes this is **lower than earlier studies had assumed**. Sizing a plant from reactor yield rather than whole-chain yield overstates output by a factor of two and a half.

> [!warning] The bottleneck is the feed screw, not the furnace
> Most working biochar plants run on **wood chips or pellets**, which are uniform in size, shape and moisture. Crushed brushwood and garden waste are not: however much they are screened, long thin splinters survive, tangle with each other and jam the conveying screws that move material through the process.
>
> That single difference is why plants built on a waste-diversion argument keep struggling, while plants built on a sawmill's by-product do not. With variable feedstock, **pre-treatment is critical, must produce a material with no long pieces, and must run in several stages** — and it is made harder by the feedstock varying in species and moisture through the year.
>
> The plant-by-plant record of this in Sweden, including the failure that closed a pilot and the procurement structure that made one plant impossible to debug, is on [[Swedish municipal biochar plants]].

## Design applications

- **Specify the certification class, not the process.** From a designer's side, pyrolysis parameters are the producer's problem; what transfers into a specification is the [[European Biochar Certificate]] class and the H/C<sub>org</sub> figure.
- **Treat pyrolysis as a heat plant that makes a material.** In district-heating countries the surplus heat is often the larger revenue stream. Siting a plant is therefore a heat-network question before it is a waste question.
- **Small is viable.** The [[Kon-Tiki kiln]] shows the floor: the technology does not require an industrial plant, and for site-scale reuse of arisings — see [[Deadwood retention]] for the alternative use of the same material — a flame curtain kiln is a credible piece of landscape infrastructure rather than a laboratory curiosity.

## Constraints

- **Feedstock geometry and homogeneity**, above all else. See the processing chain.
- **Moisture.** Wet feedstock must be dried, and drying is an energy cost that competes with the product's own climate claim.
- **Yield.** ~10% whole-chain from unprepared woody waste.
- **Capital cost.** A process converting 10% of its input into a product with an unstable price leaves little margin for an elaborate pre-treatment line. Two Swedish municipal projects were halted on cost before construction — see [[Swedish municipal biochar plants]].
- **Air ingress.** See PAHs above.
- **Scale economics need year-round operation**, which a seasonal garden-waste stream does not naturally provide.

## Who is doing this
- [[Ithaka Institute]] — open-source kiln design and the practice literature
- [[Swedish municipal biochar plants]] — SVOA, Telge, NSR, Sysav, Renova, VAFAB
- Skånefrö / Ecoera, Hammenhög — agricultural residues with district heat co-product
- Cortus Energy — Köping test plant and Höganäs, with a planned capacity of roughly 4,500 t/yr
- Pyreg, Syncraft, NGE — EBC-endorsed system providers
- WtE (Waste to Energy technology), Vrigstad — Swedish pilot testing

## Related
- [[Biochar]] — the product
- [[Kon-Tiki kiln]] — the open-source end of the technology
- [[Swedish municipal biochar plants]] — where these constraints were learned the expensive way
- [[Durable carbon removal]] — why reactor temperature has become a financial parameter
- [[Deadwood retention]] — the competing claim on the same woody residue
- [[Charcoal]] · [[Gasification]] · [[District heating]]

## Sources
1. Renova AB, "Biokol – nuläge Sverige, tekniska förutsättningar och efterfrågan", board document, February 2025 — the pilot test, yields, PAH failure and plant experiences. https://goteborg.se/wps/PA_Pabolagshandlingar/file?id=53686 — accessed 2026-11-05
2. Hans-Peter Schmidt and Paul Taylor, "Kon-Tiki — the democratization of biochar production", *the Biochar Journal* / Ithaka Institute. https://www.biochar-journal.org/en/ct/39 — accessed 2026-11-05
3. Carbon Standards International, European Biochar Certificate overview — endorsed system providers and laboratories. https://www.carbon-standards.com/en/ebc — accessed 2026-11-05
4. "Biochar for agronomy, animal farming, anaerobic digestion, composting, water treatment, soil remediation, construction, energy storage, and carbon sequestration: a review", *Environmental Chemistry Letters*, 2022. https://link.springer.com/article/10.1007/s10311-022-01424-x — accessed 2026-11-05
5. "Levels of persistent toxic substances in different biochars and their potential ecological risk assessment" — PAH formation and pyrolysis regime. https://agris.fao.org/search/en/records/65dfa2d07c7033e84beea015 — accessed 2026-11-05
6. Fransson et al., conference abstract on the Hammenhög plant's two pyrolysis lines including high-temperature metal separation, Biochar II. https://dc.engconfintl.org/biochar_ii/60 — accessed 2026-11-05
7. Inderes, "Positiv respons på Cortus satsning på biokol" — Köping and Höganäs capacity. https://www.inderes.se/releases/positiv-respons-pa-cortus-satsning-pa-biokol — accessed 2026-11-05
