---
title: Biochar concrete
type: material
status: draft
tags: [material, biochar, concrete, cement, carbon-storage, construction, research-stage]
feedstock: Biochar (usually wood-derived), used as partial cement replacement, filler or aggregate
produced-by: ["University research groups — Saskatchewan, Mississippi State, and others", "ecoLocked (admixture)", "KLARK AG (ready-mix, Switzerland)"]
availability: Early commercial in Germany and Switzerland, on first-party evidence; no dedicated product standard found
end-of-life: Bound in the cement matrix. Carbon is as durable as the structure; demolition is an open question
related: ["[[Biochar]]", "[[Biochar clay plaster]]", "[[Durable carbon removal]]", "[[Regenerative end of life]]"]
updated: 2026-12-23
---

# Biochar concrete

> [!abstract] In one sentence
> Replacing a few per cent of the cement in concrete with [[Biochar]] — which, counter-intuitively, often makes the concrete *stronger* while cutting its embodied carbon, and which after fifteen years of research has reached a first few commercial suppliers without a dedicated standard or any long-term field durability data that could be found.

## Origin

Two separate motivations converge on the same mix.

**The carbon motivation.** Cement is responsible for a large share of global industrial CO₂. Any material that can replace part of it reduces that, and biochar does something no other supplementary cementitious material does: it brings *stored* carbon with it. A biochar-cement mix is reducing emissions and storing carbon at the same time.

**The performance motivation, which was the surprise.** Biochar was expected to behave like an inert, weakening filler. At low replacement levels it does not. Multiple independent studies find small additions *increase* compressive, tensile and flexural strength. The explanation offered is that biochar's porosity holds mix water and releases it slowly into the matrix — internal curing — while the fine particles densify the pore structure.

## Properties

The literature is dominated by small laboratory studies with inconsistent protocols, and a 2026 systematic review in *Polymers* attributes much of the spread in results to sample preparation and conditioning rather than to the material itself. Figures below are indicative.

| Replacement level (by cement mass) | Reported effect | Source |
| --- | --- | --- |
| **~2%** | Compressive strength **+19%**; reduced porosity. Became cheaper than control concrete once Canadian carbon credits were counted | University of Saskatchewan, *Scientific Reports*, 2025 |
| **up to 5%** | Gains in compressive, tensile and flexural strength, attributed to better hydration and finer pore structure | *Discover Sustainability* |
| **~7%** (wood biochar, pre-saturated) | ~4,200 psi (≈29 MPa) at 28 days | Mississippi State, master's thesis, 2025 |
| **10%** (mortar, range of biochars) | Ultimate compressive strength not reduced, and often increased | Mortar study with machine-learning analysis |
| **up to 60%** | Sharp strength loss; embodied carbon down by **more than half**. Authors suggest non-structural, low-strength uses such as blocks | *Sustainability*, 2025 |

**Which biochar matters.** One mortar study used machine learning to identify the three properties with most influence on strength: **initial saturation percentage, oxygen-to-carbon ratio, and soluble silicon**. This is the practically important finding on this page — "biochar" is not an input specification, and two certified chars can behave entirely differently in the same mix.

**Pre-saturation is not optional.** Dry biochar is an aggressive sponge and will pull mix water away from cement hydration. The Mississippi State work pre-saturated the char specifically to prevent this. Any trial that skips this step is testing the wrong thing.

> [!warning] A ceiling of roughly 5–10%, not 60%
> The headline-friendly studies run replacement up to 60% and report large embodied-carbon reductions. The strength data at those levels puts the material squarely in non-structural territory. The useful, defensible range for structural concrete is low single-digit percentages — which also caps how much carbon the approach can store.

## Regenerative case

**The claim.** Lower-carbon concrete that also permanently stores biogenic carbon, at no strength penalty and potentially at a strength benefit.

**What is genuinely established.**

- **The strength finding is real and has been reproduced** across several independent groups at low replacement levels. That is more corroboration than most things in this wiki's biochar group.
- **The carbon arithmetic is straightforward.** Cement avoided plus carbon stored, both calculable.
- **The economics can already work where carbon is priced.** The Saskatchewan result — cheaper than control concrete once carbon credits are counted — is the kind of finding that changes adoption, if it holds outside one jurisdiction's credit scheme.
- **The feedstock is not competing with food or forest** any more than biochar generally is.

**What is claimed but not shown.**

- **Long-term durability is the open question, and it is the one that matters.** A 2025 state-of-the-art review in the *Journal of Asian Concrete Federation* names long-term durability and structural behaviour as the research gaps. Concrete is specified on 50- to 100-year performance. Accelerated laboratory tests exist and point both ways (below); no field record over a meaningful part of that life was found, and neither was reinforcement-corrosion data — and biochar's defining property is that it is porous and holds water, which is precisely the property that drives every durability failure mode in reinforced concrete.
  - *Carbonation and chloride, favourable at low dose:* Ling et al. (2023) found that 1–3 wt% biochar reduced accelerated carbonation depth and the chloride diffusion coefficient.
  - *Freeze–thaw, unfavourable:* a 2025 Colorado School of Mines thesis, replacing part of the sand, found that biochar concrete without entrained air failed in under 15 cycles against 97 for the control. Air-entrained mixes failed at 165–185 cycles and needed 970–2,800% more air-entraining admixture. For a Nordic exterior this is the result to ask a supplier about.
  - *Correction, 2026-12-23:* this bullet previously said that nothing published covers freeze–thaw, carbonation or chloride ingress "over meaningful timescales", and the summary said there was "no commercial mix". Laboratory data exists on all three, and commercial suppliers exist (next bullet).
- **Suppliers exist; a dedicated standard was not found.** This page first said "no standard, no product, no supplier". Two suppliers have since been found:
  - *Correction, 2026-11-29:* this was too strong. ecoLocked (Berlin) sells a biochar admixture, eLM Zero, commercially and says it is CE-marked under EN 12878 and carries an EPD (GWP A1–A3 −2.96 kg CO₂e per kg, stated on its site, EPD not opened). A foundation slab at a German precast plant used 7.15 t in 135 m³ (53 kg/m³, about 2% of mass; the maker says 15 t CO₂ stored, 71% of what the EPD figure would give). **EN 12878 is the European standard for pigments for colouring cement and lime materials**, so whether it supports use as an admix replacing cement or aggregate is not clear (scope from search summaries; the standard was not opened). All of it is first-party; no durability data was found. See the [[Enhanced weathering]] page for the same "permanence assumed, not measured" structure.
  - *Added 2026-12-23:* **KLARK AG** (Landquart, Switzerland) was founded on 25 August 2025 by four construction companies to sell a biochar concrete nationally, at 50, 75 or 100% "sink rate", with three named licence holders. It says its life-cycle assessment is verified and on the Swiss public builders' KBOB list. This is from its press release; the KBOB list was not checked, and the release gives no durability data.
- **The carbon storage is only as permanent as the building.** Biochar in soil is permanent regardless. Biochar in a concrete frame is permanent until demolition, and what happens then is unstudied.
- **Variability.** See the machine-learning finding above. Without an input specification tighter than "biochar", mix design is not transferable between suppliers.

## Applications in architecture & industrial design

Honestly assessed, today:

- **Non-structural blockwork, pavers and precast** — the application the 60%-replacement study itself points to, and the one where a strength penalty is affordable.
- **Screeds and non-structural toppings.**
- **Research and demonstration projects**, with a structural engineer who has read the durability literature.

**Not on the evidence here:** anything structural, reinforced, or exposed to freeze–thaw or chlorides, unless the supplier can show test results and a declaration of performance for that mix.

For a practice wanting to use biochar in a building now, [[Biochar clay plaster]] is further along in built practice and [[Made of Air]] is further along commercially, though both have their own evidence problems.

## Availability & supply chain

| | |
| --- | --- |
| Commercial supply | ecoLocked (admixture, Berlin); KLARK AG (concrete, Switzerland) — both on first-party evidence |
| Standard | No dedicated standard found |
| Biochar input spec | Undefined; studies disagree on which properties matter — see above |
| Research centres | University of Saskatchewan; Mississippi State; numerous groups publishing 2024–2026 |
| Cost | Material cost above control; potentially net-negative where carbon is priced |

## End of life

Unresolved, and the weakest part of the proposition relative to [[Biochar clay plaster]].

Biochar bound in a cement matrix cannot be recovered for soil use. Crushed concrete containing biochar presumably behaves as ordinary recycled aggregate, with the carbon still locked in the fines — but no study of this was found. Under [[Regenerative end of life]] this is mode 1 **deferred**: the carbon stays put, and the material does nothing for an ecosystem at any point.

Whether the stored carbon can be *credited* depends on the EU methodology for carbon storage in building products, planned for the end of 2026 — see [[Durable carbon removal]]. A credit regime that pays for carbon in buildings would move this material faster than any performance finding.

## Caveats

- **Durability data is the gating item.** Everything else is secondary.
- **Porosity cuts both ways.** The property that gives internal curing and strength gains is the property that raises water transport, carbonation and corrosion concerns.
- **Publication bias is likely.** A field where nearly every published result is positive, with no agreed protocol, is a field that has not yet published its failures.
- **Mind the units and the baseline.** "Cuts concrete's carbon footprint by 58%" and "+19% strength" come from different studies at different replacement levels and are not available simultaneously.
- **Cement replacement competes with alternatives that are already standardised** — ground granulated blast furnace slag, fly ash, calcined clay — which have decades of durability data. Biochar's distinguishing argument is the stored carbon, not the performance.

## Related
- [[Biochar]] — the material and its certification classes
- [[Biochar clay plaster]] — the other building route; worse data, better built practice, far better end of life
- [[Made of Air]] — biochar as a polymer filler, commercially realised
- [[Durable carbon removal]] — the buildings methodology that would change the economics
- [[Regenerative end of life]] · [[Hempcrete]] · [[Low-carbon concrete]]

## Sources
1. "Impact of biochar on strength, durability, and carbon sequestration in cement-based materials", *Biochar*, October 2024. https://doaj.org/article/6e0735cf0bb54e34bbb58e09909061ad — accessed 2026-11-05
2. University of Saskatchewan study reported in *Scientific Reports*, 2025 — 2% biochar, +19% compressive strength, cost parity with carbon credits, summarised by the Advanced Carbons Council. https://advancedcarbonscouncil.org/blogpost/2151389/513321/Adding-biochar-to-cement-yields-concrete-that-s-stronger-more-environmentally-friendly — accessed 2026-11-05
3. "Biochar Concrete: a state-of-the-art review", *Journal of Asian Concrete Federation*, 2025 — identifies long-term durability and structural behaviour as open gaps. https://jacf.sfulib3.publicknowledgeproject.org/index.php/jacf/article/view/134 — accessed 2026-11-05
4. Biochar Today, "Replacing sixty percent of cement with biochar cuts concrete manufacturing carbon footprint by over fifty-eight percent" — summary of the *Sustainability* 2025 study. *(trade press)* https://biochartoday.com/news/replacing-sixty-percent-of-cement-with-biochar-cuts-concrete-manufacturing-carbon-footprint-by-over-fifty-eight-percent/ — accessed 2026-11-05
5. Biochar Today, "Concrete gets a green upgrade: biochar boosts strength by 19% and reduces porosity". *(trade press)* https://biochartoday.com/news/concrete-gets-a-green-upgrade-biochar-boosts-strength-by-19-and-reduces-porosity/ — accessed 2026-11-05
6. "Experimental investigation of low-carbon concrete", Mississippi State University, 2025 — pre-saturation and 7% replacement results. https://biochartoday.com/wp-content/uploads/2026/06/Experimental_Investigation_of_Low-Carbon_Concrete_.pdf — accessed 2026-11-05
7. "Toward predictive design of lignocellulosic mycelium-bound and biochar composites: a process–structure–property framework", *Polymers*, 2026, DOI 10.3390/polym18131652 — on testing-protocol variability. https://www.citedrive.com/en/discovery/toward-predictive-design-of-lignocellulosic-mycelium-bound-composites-a-processstructureproperty-framework-quantitative-synthesis-and-standardization-roadmap/ — accessed 2026-11-05
8. "Engineering and scaling cement-based carbon storage systems", Mountain Scholar. https://mountainscholar.org/items/3c2c9bca-2ce7-4c3f-a66d-eb666dc4181a/full — accessed 2026-11-05
9. Ling, Y., Wu, X., Tan, K. & Zou, Z., "Effect of Biochar Dosage and Fineness on the Mechanical Properties and Durability of Concrete", *Materials* 16(7): 2809, 2023. https://doi.org/10.3390/ma16072809 — *abstract read* — accessed 2026-12-23.
10. Dunne, A.B., *Investigating the effect of biochar on the frost durability and durability assessment of concrete*, thesis, Colorado School of Mines, 2025. https://hdl.handle.net/11124/181165 — *abstract read* — accessed 2026-12-23.
11. immo!nvest, report of the KLARK AG press release, 10 September 2025. https://www.immo-invest.ch/en/pflanzenkohle-beton-eroeffnet-perspektiven-fuer-klimaneutrale-bauwirtschaft *(first-party claims)* — accessed 2026-12-23.
