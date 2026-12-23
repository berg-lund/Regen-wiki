---
title: Contaminated biomass as material
type: concept
status: draft
tags: [concept, phytoremediation, biomass, waste-law, biochar, verification, end-of-life, materials]
scale: EU and national; the question is formally open at both levels as of August 2025
origin: Became urgent once phytoextraction projects started producing harvests nobody could place
related: ["[[Phytoremediation]]", "[[Phytoextraction timescales]]", "[[Biochar]]", "[[European Biochar Certificate]]", "[[Regenerative end of life]]", "[[Hemp from contaminated land]]", "[[Short-rotation willow coppice]]", "[[Freiberg SRC phytoextraction]]", "[[Agromining]]"]
updated: 2026-12-23
---

# Contaminated biomass as material

> [!abstract] In one sentence
> You grew ten tonnes of biomass to pull poison out of the ground; now you own ten tonnes of biomass with the poison in it — and as of August 2025 the French regulator states that whether that harvest is *biomass* or *waste* "remains open" nationally and at European level, which is the sentence that stops every specification before it starts.

## Why this page exists

This is the page an architect or product designer needs, and the one the enthusiasm around [[Phytoremediation]] skips. Every scheme in that field ends at the same unanswered question, and this wiki's own [[Regenerative end of life]] framing makes it sharp: the five modes describe how an artefact's disposal can give something back, and **phytoextraction biomass is the one material class for which Mode 1 — return to soil — is not a virtue but a prohibition.** Putting it back would undo the work.

So where does it go? The short answer, after a full sweep of the European projects that promised to answer this: **nowhere yet, at any scale, that this research could find.**

## The legal gate

INERIS, the French public institute for industrial risk, published the second edition of its phytotechnologies guidance on 29 August 2025. On the classification of phytomass from polluted soil it says the question is essential to choosing an outlet, and that it **remains open at national and European level**, to be resolved by accumulating experience and by guidance from public authorities.

Its own interviewees list "define the status of phytomass (waste? biomass?)" as a barrier, and give the practical consequence in one line: an industrial buyer can buy *waste* from another industrial, but cannot buy it as *wood*.

The legal machinery is the EU Waste Framework Directive. Article 3 turns on whether the holder "discards" the material; Article 5(1) allows a production residue to be a **by-product** rather than waste if four tests are met:

| Test | For phytoextraction biomass |
| --- | --- |
| (a) further use is certain | Met where a value chain exists |
| (b) usable without processing beyond normal industrial practice | *"Probably the most problematic"* — Fermeglia & Perišić |
| (c) produced as an integral part of a production process | Met |
| (d) **further use is lawful** — meets all product, environment and health requirements | The hard limb |

Limb (d) is the trap. A contaminated hemp stem that must be *proved* compliant for a specific product is exactly the case the test is designed to catch. And there is no product standard to prove compliance against — see below.

Meanwhile the Industrial Emissions Directive's own definition of biomass carves out "wood waste which may contain ... heavy metals as a result of **treatment with wood preservatives or coating**". Metals taken up from soil by a living plant are not covered either way. Nobody has ruled.

> [!warning] What classification actually costs
> If the harvest is waste, a power station burning it moves from the biomass regime to the waste-incineration regime, where Annex VI sets flue-gas limits of Cd+Tl 0.05 mg/Nm³ and a 0.5 mg/Nm³ group limit for ten more metals. That is a different plant, a different permit and a different economics. The Phy2Climate project states the present reality plainly: contaminated crops "are treated as waste and end up in incineration plants or disposed in landfills" — with gate fees, meaning the grower pays.

## Would anyone burn it?

GREENLAND asked. It interviewed eight wood-energy operators in France, Germany and Sweden and eleven anaerobic-digestion operators.

- Four of the eight combustion operators **had not heard of phytotechnologies**.
- Six of seven would treat wood from soil with forest-like metal levels as biomass.
- **Five of seven would treat phytoextraction wood as waste** — citing unspreadable ashes and boiler damage.
- Digester operators would accept only 10–35% metal-enriched plant material.
- The price would have to be at or below market.

No named district-heating plant that accepted phytoextraction wood was found anywhere in this research.

### Where the metals go in a furnace

Cadmium and zinc do not stay in the bottom ash. From GREENLAND's own 40 kW combustion assays on willow and poplar chips:

| Fuel | Cd in wood | Cd in fly ash | Enrichment |
| --- | --- | --- | --- |
| Willow | 2 mg/kg | 759 mg/kg | ~380× |
| Poplar | 3.9 mg/kg | 436 mg/kg | ~112× |
| Enriched mixture | 39 mg/kg | 6,279 mg/kg | ~161× |

The French limit for the registration category is 130 mg Cd/kg in fly ash. All three exceeded it; the enriched mixture by 48 times. Zinc in the mixture's fly ash reached 247,868 mg/kg against a 15,000 limit. The Saxon test at Freiberg found 40–87% of the cadmium ending up as deposits *inside the boiler*, and in the 280 kW trial cadmium in flue dust exceeded the German TA-Luft limit of 0.05 mg/Nm³ **for all three fuels tested, including uncontaminated forest-residue chips**.

In Sweden the same chemistry is measured in a commercial plant: burning a 50/50 willow-and-hardwood mix at Ystad put **over 85% of the cadmium in the cyclone ash**, whose cadmium reached 36–45 mg/kg against a 30 mg/kg recommended maximum for ash spread back on forest. See [[Short-rotation willow coppice]].

**This is the regenerative loop failing in a specific, measurable place.** The attractive story is: willow takes cadmium out of farmland, the chips heat a town, the ash goes back to the forest, the nutrients cycle. What actually happens is that the cadmium is concentrated several hundred-fold into a fraction that then cannot legally be spread, and is landfilled.

## Would anyone char it?

This is where [[Biochar]] meets phytoremediation, and the arithmetic is decisive.

The [[European Biochar Certificate]] sets limits on **total** metal content, per tonne of dry matter. Read directly from the v10.5E guidelines (14 August 2025):

| Metal | EBC-Agro / Urban / Materials | EBC-AgroOrganic | EBC-FeedPlus | EBC-Basic |
| --- | --- | --- | --- | --- |
| Cd | **1.5 g/t** | 0.7 | 0.5 (88% DM) | *declaration only, no limit* |
| Pb | 120 | 45 | 5 (88% DM) | *no limit* |
| Ni | 50 | 25 | 25 | *no limit* |
| Zn | 400 | 200 | 200 | *no limit* |

The Swedish country annex is stricter still: Pb 100, Cd 1 mg/kg.

Now the feedstock. Stem wood from cadmium-extraction willow and poplar:

| Source | Cd in wood, mg/kg | Already over EBC-Agro's 1.5 by |
| --- | --- | --- |
| Freiberg poplar, mean | 3.94 | 2.6× |
| Freiberg willow, mean | 10.11 | 6.7× |
| Freiberg willow, max | 15.91 | 10.6× |
| Lommel willow, Tora shoots | 30 | 20× |
| Lommel willow, Loden | 37.2 | 25× |

**The wood fails the char limit before it has been pyrolysed.** And pyrolysis makes it worse: at a 25% char yield with no cadmium lost to gas, those woods give char at 16–149 mg/kg, which is 11 to 99 times the limit. To pass, **97–99% of the cadmium would have to leave the char** — and the evidence runs the other way. GOLD's own lab work reports nearly 90% of contaminating metals remaining in biochar at 450 °C, rising above 90% under autothermal conditions.

A crop that could pass would need under about 0.4 mg Cd/kg in its wood. That is not an extractor. **A biochar feedstock that cleans soil and a biochar feedstock that certifies are mutually exclusive, by arithmetic rather than by policy.**

EBC says as much itself: the concentration effect is "not critical" — *"as long as the biomass was not grown on contaminated soils"*. Residues exceeding Basic limits "must be considered as (potentially) toxic waste".

> [!warning] The EBC-Basic gap, flagged as an inference
> EBC-Basic carries **no metal limit at all** — declaration only — while the guidelines state that every class "is entitled for C-sink certification". On the face of it, a metal-loaded char could be certified Basic, sold B2B into a matrix such as concrete, and earn carbon credits, while being legally barred from soil. **No such batch was found.** This is a reading of the standard, not a documented practice, and it is recorded here so that someone can check it.
>
> It also complicates this wiki's [[European Biochar Certificate]] page, whose "composition, not consequence" framing understates the case: for the Basic class there is no composition requirement on metals either.

Does charring at least make the metal safer? Partly. Lab work on a cadmium/zinc hyperaccumulator found pyrolysis moved up to 80% of the cadmium and 70% of the zinc into oxidisable and residual fractions, with leaching lowest at 650 °C — better than ashing. But **EBC measures total content, so improved speciation does not help certification at all.** The char is less dangerous and no more certifiable.

## Would anyone recover the metal?

| Route | What exists |
| --- | --- |
| Smelting ash for Zn/Pb/Cd | An FP4 project (1998–2001) set out to do it; CORDIS holds no results. Nothing since. |
| Ash washing | Ragn-Sells' Ash2Salt at Högbytorp recovers **salts** from waste-incineration fly ash; its heavy-metal fraction is precipitated with sulfide and **landfilled**. Not a willow-ash process. |
| Bio-coke to a copper smelter | Phy2Climate asserts it, with Aurubis as a partner. No trial reported, no metal mass balance published. |
| Solvolysis | GREENLAND tested it; residue concentrations "too low to evidence a catalytic activity". |
| **Nickel from hyperaccumulator ash** | **The one route that works.** See [[Agromining]] — and it is mining naturally nickel-rich ground, not cleaning polluted ground. |

The FAO chapter that started this research said in about 2004 that metals stay in the ash after burning, that removing them is technically possible, and that contaminated ash is landfilled because recovery "is not paid for". Twenty years on, no Swedish or European counter-example was found.

## No product standard exists

If a designer wanted to specify a panel, a board or an insulation made from this biomass, there is nothing to specify against. The closest numeric limits all govern something else:

| Standard | What it covers | Cd / Pb limits |
| --- | --- | --- |
| German **AltholzV** Annex II | **Recycled** wood for wood-based materials | Cd 2, Pb 30 mg/kg |
| **Oeko-Tex Standard 100** | Textiles — *extractable*, not total | Cd 0.1, Pb 0.2 (baby class) |
| **Blue Angel DE-UZ 132** | Insulation | Limits on pigments only; no clause found on the origin or contamination of renewable raw materials |
| **EN 13432** | Compostability | Cd 0.5, Pb 50, Zn 150 |

None of them asks where the plant grew. That is both a protection and a gap: a product made from phytomass would be judged on its composition by the manufacturer's own lab, and its provenance would be invisible to every scheme above.

## Verification

Against the README's table:

- **EBC** is **threshold-based** on total content, owned by Carbon Standards International AG which also sells the C-sink credits, with an independent auditor. It cannot speak to leachability or performance, and its Basic class imposes no metal threshold at all.
- **Emission and ash limits** are threshold-based and regulator-set, with operator self-monitoring — but the decisive act is the *classification*, made per site by operator and competent authority, and no European ruling exists.
- **Outcome-based verification: none.** No independent return visit to measure the soil, the char or the ash fate was found for any site in this research. "Verified" is not a word that applies to anything found in this cluster.

## Limits & open questions

- The legal analysis above is published work by authors who are themselves partners in the project whose value chain they analyse (Phy2Climate WP6). It is analysis, not a ruling. No court case or national decision on phytomass was located.
- One lab result contradicts the rest: a 2016 study on *Sedum* reportedly found over 87% of cadmium in the **bio-oil** rather than the char. Cadmium boils near 767 °C, so temperature and plant matter; the contradiction is unresolved here and the underlying paper was not opened.
- The GOLD and Phy2Climate projects both closed in 2025 promising metals in slag or char, and neither published a metal mass balance in its public summaries.

## Related
- [[Phytoremediation]] · [[Phytoextraction timescales]]
- [[Biochar]] · [[European Biochar Certificate]] · [[Pyrolysis]]
- [[Regenerative end of life]] — the mode-1 prohibition
- [[Freiberg SRC phytoextraction]] · [[Short-rotation willow coppice]] · [[Hemp from contaminated land]] · [[Agromining]]

## Sources
1. Ineris, *Applicabilité des phytotechnologies dans la gestion des pollutions des sols — Témoignages et évolutions réglementaires*, 2nd ed., Ineris-230485-1814948-v2.0, 29 August 2025. https://www.ineris.fr/sites/default/files/contribution/Documents/Rapport-Ineris-230485-1814948_Phytotechnologies-MAJ%202025%20V2_0.pdf — accessed 2026-11-27.
2. Fermeglia, M., Perišić, M., "Nature-based solution to man-made problems: fostering the uptake of phytoremediation and low-iLUC biofuels in the EU", *Journal for European Environmental & Planning Law* 20(2):145–167, 2023. DOI 10.1163/18760104-20020007. https://zenodo.org/records/8164624 — accessed 2026-11-27.
3. European Biochar Certificate, *Guidelines for a Sustainable Production of Biochar*, v10.5E, 14 August 2025. https://www.european-biochar.org/media/doc/7/ebc_en_10_5_red.pdf — limit values read directly, accessed and verified 2026-11-27.
4. European Biochar Certificate, *Guidelines*, v10.3E, 5 April 2023. https://www.european-biochar.org/media/doc/2/version_en_10_3.pdf — accessed 2026-11-27.
5. GREENLAND consortium, *Best-practice guide appendices* (biomass valorisation: combustion assays, anaerobic digestion, operator interviews, regulation, French limit tables), via Internet Archive snapshot of greenland-project.eu. http://web.archive.org/web/20160109161110id_/http://greenland-project.eu/downloads/Greenland%20best-practice%20guide%20appendices.pdf — accessed 2026-11-27.
6. Dietzsch, A., Röhricht, C. et al., *Nutzung kontaminierter Böden — Anbau von Energiepflanzen*, Schriftenreihe des LfULG Heft 19/2011, Saxony. https://publikationen.sachsen.de/bdb/artikel/14994/documents/17993 — accessed 2026-11-27.
7. Paulrud, S., Hjörnhede, A., Svensson, M., Axby, F., *Salix som bränsle från kadmiumbelastad åkermark*, Energiforsk rapport 2015:189. https://energiforsk.se/media/21210/salix-som-bransle-fran-kadmiumbelastad-akermark-energiforskrapport-2015-189.pdf — accessed 2026-11-27.
8. Thijs, S. et al., "Tobacco, sunflower and high biomass SRC clones show potential for trace metal phytoextraction on a moderately contaminated field site in Belgium", *Frontiers in Plant Science* 9:1879, 2018 — accessed 2026-11-27.
9. GOLD project, *Summary of results of GOLD project* (D4.6 final booklet, 2025). https://www.gold-h2020.eu/wp-content/uploads/2025/05/D-4.6-Final-booklet.pdf — accessed 2026-11-27.
10. Ortner, M. et al. (Phy2Climate), *Clean biofuel production and phytoremediation solutions from contaminated lands worldwide*, 30th European Biomass Conference, 2022. https://zenodo.org/records/7038435/files/Paper_EUBCE_2022.pdf — accessed 2026-11-27; and Phy2Climate final publication, July 2025, https://www.phy2climate.eu/wp-content/uploads/2025/07/FINAL-PUBLICATION.pdf.
11. Zhang, J. et al., "Comparison of ashing and pyrolysis treatment on cadmium/zinc hyperaccumulator", *Environmental Pollution* 272:116039, 2021. DOI 10.1016/j.envpol.2020.116039 — abstract, accessed 2026-11-27.
12. Directive 2010/75/EU (Industrial Emissions Directive), Art. 3(31) and Annex VI Parts 3–4. https://www.legislation.gov.uk/eudr/2010/75/pdfs/eudr_20100075_adopted_en.pdf — accessed 2026-11-27.
13. Altholzverordnung (AltholzV), Anhänge I–II. https://www.gesetze-im-internet.de/altholzv/BJNR330210002.html — accessed 2026-11-27.
14. Dimitriou, I., Aronsson, P., "Willows for energy and phytoremediation in Sweden", FAO, *Poplars and Willows*, c. 2005. https://www.fao.org/4/a0026e/a0026e11.htm — accessed 2026-11-27.
