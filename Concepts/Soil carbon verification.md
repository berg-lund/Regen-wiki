---
title: Soil carbon verification
type: concept
status: draft
tags: [concept, verification, soil, carbon-markets, carbon-farming, measurement]
scale: Global; the voluntary carbon market's agricultural methodologies, and every "builds soil carbon" claim made for a material
origin: The measurement problem is old; the crediting problem dates from the soil-carbon market's growth after 2018
related: ["[[Soil organic carbon]]", "[[Durable carbon removal]]", "[[Savory Institute]]", "[[Climate Beneficial wool]]", "[[Fibershed]]", "[[Carbon farming]]", "[[Biochar]]"]
updated: 2026-12-23
---

# Soil carbon verification

> [!abstract] In one sentence
> Soil carbon is the most-claimed and least-verifiable benefit in this wiki: the change is slow, the variance is enormous, the schemes that sell it sample the top 30 centimetres, and there is at least one long-term trial where measuring only the top 30 centimetres reverses the sign of the answer.

## Why this page exists

Half the materials in this wiki carry a soil-carbon claim somewhere in their marketing — [[Climate Beneficial wool]], [[Haitian regenerative cotton]], [[Regenerative natural rubber]], anything certified by the [[Savory Institute]]. The README asks two questions of every such claim: *did anyone measure it, and who was that someone?*

This page adds a third, and it turns out to be the one that bites:

> [!warning] Could that measurement have detected the change being claimed?
> A scheme can be outcome-based in form — people really do go back to the field with a soil probe — and still be incapable of detecting its own claim. Sampling design, depth and duration decide whether a number means anything. None of them appear in marketing copy.

## The measurement problem

### Depth can reverse the answer

The single most useful result for this wiki comes from a 19-year trial in California's Central Valley, sampled to **two metres** at five depth increments, with bulk-density change accounted for.

| System | 0–30 cm | 30–200 cm | Net over 2 m |
| --- | --- | --- | --- |
| Winter cover crops alone, conventional management | **+1.44 Mg C/ha** (+3.5%) | **−14.86 Mg C/ha** (−10.8%) | **−13.4 Mg C/ha** |
| Cover crops **plus** composted poultry manure | — | — | +21.8 Mg C/ha (+12.6%) |

The authors' own conclusion is the point: measuring only the top 30 cm would have shown cover crops *increasing* soil carbon, and ignoring the subsoil "may lead to false conclusions."

**The caveats matter and must travel with the number.** This is one experiment, at one site, one climate and soil type, under irrigated conventional annual cropping. It does not show that cover crops drain subsoil carbon elsewhere, and the authors themselves flag high variance at depth. It is a demonstration that shallow sampling *can* mislead, not proof that it generally does.

Note also what the second row is not. The compost treatment gained carbon, but composted manure is **imported** — carbon moved onto the field from somewhere else. Whether that is sequestration or bookkeeping depends on accounting the compost's origin, which the study did not set out to do.

### Detection takes years to decades

A power analysis across 13 long-term sites in the US Midwest asked how long you must wait to detect a real change in soil organic carbon. With five replications:

- **8 to over 100 years** to detect a plough-versus-no-till difference.
- **11 to 71 years** to detect change over time under no-till.

Minimum detectable differences increased with depth. Fine-textured soils and higher-residue systems detect sooner. This is a designed-experiment analysis, not the sampling design a credit project uses — but it establishes the order of magnitude of the problem.

### Single fields are unreliable; projects can work

Using high-density sampling from 45 cropland fields, Bradford et al. imposed known stock changes and tested whether sampling recovered them. Individual-field estimates "frequently" showed marked gains and losses **when no change had occurred**. Higher sampling density narrowed the range without removing the problem.

At project level the picture improves: with enough fields and density — their example is roughly 30 fields at 1.2 ha per sample — about 80% of estimates landed within 20% of the true change.

**So the honest summary is not "soil carbon cannot be verified."** It is: *field-level verification is unreliable, project-level verification is achievable at a cost, and the cost is why it is rarely done that way.*

## The saturation question — and a claim this wiki should stop making

It is widely repeated, including [elsewhere in this wiki](../Materials/Climate%20Beneficial%20wool.md), that soil carbon "saturates". That is true in principle and misleading in practice.

From 1,144 soil profiles across 78 studies, mineral-associated organic carbon sits at:

| | Current stock | Estimated mineralogical capacity | Fill |
| --- | --- | --- | --- |
| Topsoil (0–30 cm) | 448 Pg C | 1,443 ± 141 Pg C | **42%** |
| Subsoil (30–100 cm) | 451 Pg C | 3,153 ± 312 Pg C | **21%** |

The ceiling is real but mostly far away. What saturation actually limits is the **rate**: across 103 accrual measurements, soils below 10% saturation gained carbon roughly **three times faster** than soils at 50%.

The useful consequence for reading a claim is the opposite of the usual one. A degraded field has room and will accrue quickly. **A high per-hectare accrual rate claimed for land already under long conservation management, or already near its natural level, is a red flag** — that is precisely where the rate should be slowest.

Two honest limits on these figures: "capacity" is a statistical upper envelope fitted to natural ecosystems, not a measured ceiling for any particular soil; and it covers only mineral-associated carbon, not the particulate fraction, which is not capped by mineral surface area but is far less persistent. See [[Soil organic carbon]].

## What the credit protocols actually do

In October 2025 the Integrity Council for the Voluntary Carbon Market approved the first two agricultural soil methodologies as CCP-eligible.

| | CAR U.S. Soil Enrichment Protocol v1.1 | Verra VM0042 v2.2 |
| --- | --- | --- |
| Minimum sampling depth | **30 cm** | **30 cm** |
| Resampling | At least every 5 years | 5–10 years |
| Quantification | Biogeochemical model, initialised and calibrated by samples | As above |
| Permanence | 40 years, via agreement and shared buffer pool | 40 years monitoring |
| Common-practice threshold | 50% of county land | 20% |
| Notable exclusion | **Rotational and intensive grazing excluded**, because of uncertainty in animal numbers | — |

Three things follow that are worth stating plainly.

**The credit is a model output.** It is not the difference between two measured stocks. Measurement initialises and validates the model; the model produces the tonnes. On this wiki's scale that is neither threshold-based nor properly outcome-based. The honest label is **measured-and-modelled**.

**The sampling floor is 30 cm** — the exact depth the California trial shows can invert the result for some systems.

**Grazing is excluded from the CAR protocol.** The one agricultural practice this wiki writes about most — see [[Savory Institute]] and [[Climate Beneficial wool]] — was left out of the approved methodology on the grounds that the animal numbers are too uncertain to model. That is a significant admission, and it comes from the crediting side, not the critics.

**Two public schemes, added 2026-12-23.** The EU's rules for carbon farming, in force since 17 December 2026, also sample to 30 cm, but do allow grazing. In Australia, soil credits issued in 2023 implied gains of about 2–8 t C/ha/yr against roughly 0.1–1.2 in field studies, and Mitchell *et al.* (2024, abstract only) attribute them largely to rainfall. That is this page's third question answered in practice: samples were taken, and they mainly recorded the weather. Details and sources are on [[Carbon farming]].

## How big could it be anyway?

The World Resources Institute's 2020 analysis is the most-cited sceptical position. Its arithmetic: cover crops on 85% of annually planted US cropland — against **under 4%** today — would sequester "around 100 million tons of carbon dioxide per year", offsetting "about 18% of U.S. agricultural production emissions and 1.5% of total U.S. emissions." It adds that building stable organic matter "requires around one ton of nitrogen for every 12 tons of carbon sequestered", and that "the vast majority of farmers who practice no-till also plow up their soils at least every few years", reversing gains.

**This is contested, and the wiki should say so without pretending to adjudicate.** WRI is a think tank writing commentary, not a peer-reviewed soil-science group, and the cover-crop arithmetic is its own. A group of soil scientists led by Keith Paustian wrote a rebuttal arguing the mitigation potential is significant; WRI's own follow-up concedes its title "could have been clearer", that yields may improve under regenerative practice, and that the dispute is really about "the significance we assign" to soil-carbon gains. *The Paustian letter could not be retrieved while writing this page, so its argument is reported only as WRI describes it — which is not good enough, and this section should be revisited.*

Note too that this is a **different question** from the one the rest of the page addresses. Global mitigation potential and whether a particular farm's credit can be verified are separate problems, and arguments about the first are frequently deployed against the second.

## Where this sits in the wiki's verification taxonomy

| Scheme | What is verified | Who verifies | Type | Independence |
| --- | --- | --- | --- | --- |
| CAR SEP / Verra VM0042 | Modelled stock change, measured inputs | Third-party body **appointed and paid by the project proponent** | Measured-and-modelled | Independent of the standard-setter; **not of the seller** |
| ICVCM CCP label | The methodology, not any field | ICVCM | Meta-level audit | Independent of developers; private body, not a public standards body |
| [[Savory Institute]] EOV | Ecological indicators against a reference area — **not carbon** | Savory Institute | Outcome-based, on proxies | First-party |
| Carbon Farm Plan ([[Fibershed]]) | That a plan exists and is implemented | Fibershed / Carbon Cycle Institute | Plan-based | First-party |
| [[European Biochar Certificate]] | Material properties at manufacture | Contracted auditor | Threshold-based | First-party |

This table is why the README's two-state view — first-party or independent — is not enough. The soil-credit protocols introduce a third state: **an independent verifier who is appointed and paid by the party being verified.** That is the normal structure of financial audit, and it is better than self-certification, but it is not the same as independence.

## Questions to put to anyone selling a soil-carbon claim

1. **To what depth did you sample?** If the answer is 30 cm, ask what is happening below it.
2. **How many points, over how many fields, and how often?** A single field cannot carry a credible number.
3. **Is the figure measured or modelled?** Almost always modelled. Ask what the model's uncertainty deduction was.
4. **How long has the baseline been running?** Detection takes years; a two-year claim is not a measurement.
5. **Was any carbon imported?** Compost and manure brought in from elsewhere move carbon; they do not create it.
6. **What is the land's starting condition?** High accrual claimed on already-good land contradicts the saturation evidence.
7. **Who pays the verifier?**
8. **What happens if it reverses?** Ask about the buffer pool and what the permanence commitment is actually enforceable against.

## Limits of this page

- The Tautges result is one site. It is load-bearing here and deserves replication; treat it as a demonstration of a failure mode, not a general law.
- Several sources were read as author abstracts rather than full texts, because of paywalls. Where that is so, the source list says it.
- The counter-argument to WRI is incompletely sourced, as noted above.
- Nothing here establishes that regenerative practices are bad for soil. The evidence that they improve soil *health* — structure, infiltration, biology — is a separate and much stronger literature. The narrow claim of this page is that **the carbon number specifically is hard to verify**, which is not the same thing.

## Related
- [[Soil organic carbon]] — what is actually being measured, and why the "humus" model was abandoned
- [[Durable carbon removal]] — the opposite case: [[Biochar]] escapes all of this by verifying at the kiln
- [[Savory Institute]] · [[Climate Beneficial wool]] · [[Fibershed]] — pages that rest on soil claims
- [[Carbon farming]] · [[Permaculture]]

## Sources

1. Tautges, N.E., Chiartas, J.L., Gaudin, A.C.M., O'Geen, A.T., Herrera, I., Scow, K.M., "Deep soil inventories reveal that impacts of cover crops and compost on soil carbon sequestration differ in surface and subsurface soils", *Global Change Biology* 25(11): 3753–3766, 2019. https://doi.org/10.1111/gcb.14762 — *abstract read via Europe PMC (PMID 31301684); full text paywalled* — accessed 2026-11-18
2. Necpálová, M., et al., "What does it take to detect a change in soil carbon stock? A regional comparison of minimum detectable difference and experiment duration in the north central United States", *Journal of Soil and Water Conservation* 69(6): 517–531, 2014. https://doi.org/10.2489/jswc.69.6.517 — accessed 2026-11-18
3. Bradford, M.A., Eash, L., Polussa, A., Jevon, F.V., Kuebbing, S.E., Hammac, W.A., Rosenzweig, S., Oldfield, E.E., "Testing the feasibility of quantifying change in agricultural soil carbon stocks through empirical sampling", *Geoderma* 440: 116719, 2023. https://doi.org/10.1016/j.geoderma.2023.116719 — *abstract via Crossref; truncated* — accessed 2026-11-18
4. Georgiou, K., Jackson, R.B., Vindušková, O., Abramoff, R.Z., et al., "Global stocks and capacity of mineral-associated soil organic carbon", *Nature Communications* 13: 3797, 2022. https://doi.org/10.1038/s41467-022-31540-9 — *full text read* — accessed 2026-11-18
5. Integrity Council for the Voluntary Carbon Market, "Observations in relation to category assessment: Sustainable Agriculture", October 2025. https://icvcm.org/wp-content/uploads/2025/10/Board-Observations_Sustainable_Agriculture.pdf — *full text read* — accessed 2026-11-18
6. Smith, P., Soussana, J.-F., Angers, D., Schipper, L., et al., "How to measure, report and verify soil carbon change to realize the potential of soil carbon sequestration for atmospheric greenhouse gas removal", *Global Change Biology* 26(1): 219–241, 2020. https://doi.org/10.1111/gcb.14815 — *abstract only* — accessed 2026-11-18
7. Ranganathan, J., Waite, R., Searchinger, T., Zionts, J., "Regenerative Agriculture: Good for Soil Health, but Limited Potential to Mitigate Climate Change", World Resources Institute, 12 May 2020. *(think tank commentary, not peer-reviewed)* https://www.wri.org/insights/regenerative-agriculture-good-soil-health-limited-potential-mitigate-climate-change — accessed 2026-11-18
8. Searchinger, T., Ranganathan, J., "Further Explanation on the Potential Contribution of Soil Carbon Sequestration on Working Agricultural Lands to Climate Change Mitigation", WRI, 24 August 2020. https://www.wri.org/insights/insider-further-explanation-potential-contribution-soil-carbon-sequestration-working — accessed 2026-11-18
9. Sanderman, J., Hengl, T., Fiske, G.J., "Soil carbon debt of 12,000 years of human land use", *PNAS* 114(36): 9575–9580, 2017. https://doi.org/10.1073/pnas.1706103114 — **note the 2018 correction below; the original abstract still reads 133 Pg C**
10. "Correction for Sanderman et al.", *PNAS* 115(7): E1700, 2018. https://doi.org/10.1073/pnas.1800925115 — global agricultural soil carbon debt revised to **116 Pg C** — accessed 2026-11-18
11. Oldfield, E.E., Eagle, A.J., Rubin, R.L., Rudek, J., Sanderman, J., Gordon, D.R., "Crediting agricultural soil carbon sequestration", *Science*, 17 March 2022. https://doi.org/10.1126/science.abl7991 — *abstract only* — accessed 2026-11-18
12. Indigo Ag, "Why calibration and validation are critical in soil carbon models". *(company marketing; self-reported)* https://www.indigoag.com/blog/why-calibration-and-validation-are-critical-in-soil-carbon-models — accessed 2026-11-18

---
*Images: see `attachments/images/`. Record licence and attribution for every image used.*
