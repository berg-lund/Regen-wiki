---
title: Sahel regreening attribution
type: concept
status: draft
tags: [concept, sahel, remote-sensing, verification, drylands, attribution, africa]
scale: 2.4 million km² of Sahelian cropland in the largest study; 9.2 Mha gaining significant tree cover against 7.5 Mha losing it
origin: The dispute dates from Herrmann, Anyamba and Tucker (2005), who found the greening largely rainfall-driven with a possible human signal on top
related: ["[[Farmer-managed natural regeneration]]", "[[Great Green Wall]]", "[[Soil carbon verification]]", "[[Rangeland soil carbon]]", "[[Woody plant encroachment]]", "[[Harmonized Results Management Framework]]"]
updated: 2026-12-23
---

# Sahel regreening attribution

> [!abstract] In one sentence
> Parts of the Sahel have more vegetation than they did in the 1980s; whether that is rain returning after the great droughts or farmers keeping trees has never been settled, and the twenty-year argument about it is the clearest worked example in this wiki of a measured trend that cannot carry the claim made from it.

## Why this page exists

This wiki keeps meeting the same structure: a real change, a plausible cause, and an indicator that cannot distinguish that cause from a confounder. In [[Soil carbon verification]] the confounder is sampling depth and interannual noise. In [[Rangeland soil carbon]] it is rainfall. Here it is rainfall again, and the stakes are higher, because the Sahel regreening is the single most-cited success story in dryland restoration and underwrites the case for [[Farmer-managed natural regeneration]] and, by association, the [[Great Green Wall]].

The honest position is not that the regreening is fake. It is that **the published evidence does not separate the two causes**, almost everyone writing about it has a stake in one answer, and the one study that tries hardest uses tree density as both its cause and its measure.

## The thing being measured

Three different quantities get called "regreening", and they behave differently.

| Quantity | What it is | What it is sensitive to |
| --- | --- | --- |
| **NDVI trend** | a greenness index from coarse satellite imagery, 1982 onward | overwhelmingly herbaceous growth — grass and crops — which responds to this year's rain |
| **Woody cover** | tree and shrub canopy, mapped from very-high-resolution imagery | slow; needs sub-metre imagery to see a Sahelian tree at all |
| **Tree count** | individual crowns, now detectable by deep learning at 15 m and below | the newest, and the only one that gets near what farmers actually manage |

Almost all the long time series are NDVI. Almost all the claims are about trees. That gap is where the argument lives.

Worse, the species the case rests on defeats the index. *Faidherbia albida* — the Sahel's signature parkland tree, and the reason the practice works agronomically — **sheds its leaves in the rainy season**. During the months when NDVI is high and being measured, the trees are bare. The researchers who made the strongest case for FMNR said so themselves.

## The two positions

**Rainfall.** Herrmann, Anyamba and Tucker (2005) analysed NDVI from 1982 to 2003 against satellite rainfall and concluded that rainfall is the main driver of the Sahel greening, with evidence of a residual factor "hypothetically a human-induced change superimposed on the climate trend". The Sahel droughts of the 1970s and 1980s were extreme; much of the subsequent greening is recovery toward the prior mean.

Brandt et al. (2018) mapped West African woody cover at 100 m from very-high-resolution imagery validated against 72 field sites in Senegal, Mali and Niger. Their decision-tree model explains 67% of the variation, and apportions it: rainfall 32%, terrain 23%, population density 13%, sand 12%, rainfall variability 12%, distance to villages 6%, fire 2%. Grouped, that is about **44% climatic and 35% edaphic against 21% management**.

**Management.** Sendzimir, Reij and Magnuszewski (2011) argue that rainfall cannot be the whole story: on-farm tree density drops sharply at the Niger–Nigeria border, where rainfall is *higher*, and the rainfall increase came partly as extreme events rather than as more growing-season water. This is a qualitative systems analysis, not a causal test, and its own text concedes that "no study has systematically examined how all the potential factors interacted".

Brandt et al.'s own result has a management-shaped piece in it: semi-arid Sahelian **farmland carries more woody cover than neighbouring savannah** (11% against less), while in the sub-humid zone farmland carries less (21% against 33%). Something people do is holding trees on dry farmland. The paper does not say it is FMNR.

> [!note] The concession that is rarely quoted
> The 2009 IFPRI report that produced the famous "5 million hectares" figure checked whether the Maradi–Zinder corridor stands out in the satellite greening record. It does not: the corridor "did show an increased greening trend, but it did not stand out above many other areas in the Sahel", and "the results did not single out this region". That is the advocates' own finding, in the document that launched the claim. It means NDVI cannot be used as evidence for FMNR — and, equally, cannot be used against it.

## The best current attempt, and its flaw

A 2025 preprint by Lee, Brandt, Reij and colleagues is the strongest pro-management evidence so far: 25 years of Landsat with a deep-learning model trained on 9.9 billion trees, at 15 m, across 2.4 million km² of cropland in the 0–800 mm rainfall zone.

Its findings, with the arithmetic done out:

- 12% of Sahelian trees — about 1.2 billion — stand on cropland.
- **9.2 Mha of cropland (4%) gained significant tree cover**, adding 1.3 Mha of canopy.
- **7.5 Mha (3.2%) lost significant tree cover**, shedding 0.84 Mha of canopy.
- Net: **+0.46 Mha of canopy across 240 Mha of cropland — 0.19% of the area.**
- Gains concentrate near villages. Niger: 2.7 Mha of cropland gaining, adding 289 kha of canopy. Nigeria has the largest net increase.

Two things follow. First, the signal is real and it is small, and the loss figure is nearly as large as the gain — a fact absent from every summary of Sahel regreening this wiki encountered. Second, the attribution still does not close:

- **FMNR "intensity" is proxied by a 2012 survey tree count** — over 2,500 trees within a 2 km radius. Tree density is therefore both the cause being tested and the measure of it. Finding that high-density areas gained more trees is close to circular.
- **The control villages are outside Niger** and were "assumed not to be practising FMNR".
- **Rainfall is not tested.** The authors acknowledge that disentangling it "remains a challenge".
- Nigeria's larger gains are attributed to some combination of FMNR diffusion, population growth raising fuelwood production, and land abandonment — which is to say, unresolved. This also complicates the border argument that was management's best evidence.
- Chris Reij is a co-author, as he is of the 2009 report, the 2011 analysis and the 2016 restatement.

## Why it matters beyond the Sahel

Three things generalise, and all three apply to pages elsewhere in this wiki.

1. **A trend is not a cause.** Twenty years of a rising index is compatible with recovery from a drought, with a management change, and with both. Adding years of data does not fix this; only a design with a counterfactual does, and there isn't one.
2. **The index can be blind to the thing claimed.** NDVI tracks grass. The programme's own reviewers found that reported vegetation area across the Sahel jumped from 402 to 420 million hectares between 2011 and 2012 — a wet year reading as 18 million hectares of new vegetation. Compare the finding in [[Soil carbon verification]] that sampling to 30 cm can reverse the sign of a soil-carbon result. Both are cases where the measurement is real and the inference is not available.
3. **The measurers are the advocates.** Not dishonestly — the work is published, methods stated, concessions made in the text. But the hectare figures, the time series and the newest attribution study share authors, and no re-run of the analysis from outside that network was found. This is the same structure as the "independent researcher, funded by the industry" row in the wiki's verification table: honesty inside the loop is not independence of the loop.

## What would settle it

Nothing in the literature does this, and it is worth naming so the gap is visible:

- paired FMNR and non-FMNR sites **in the same rainfall zone**, selected before the fact rather than after;
- an FMNR measure independent of tree density — adoption surveys, by-law records, project rolls;
- woody cover rather than NDVI, over the full period, with rainfall as an explicit covariate;
- and the loss side reported alongside the gain side, every time.

Until then the defensible statement is the modest one: **parts of the Sahel have more trees on farmland than the surrounding savannah, the gain is concentrated near villages, it is partly offset by losses elsewhere, and people are plausibly a substantial part of the reason.**

## Related
- [[Farmer-managed natural regeneration]] — the practice this dispute is about
- [[Great Green Wall]] — the programme that cites the regreening without having caused it
- [[Soil carbon verification]] — measuring without being able to detect, in soil
- [[Rangeland soil carbon]] — the same rainfall confounder, on another continent
- [[Woody plant encroachment]] — where more trees on dry grassland is counted as damage
- [[Harmonized Results Management Framework]] — what happens when an index this weak becomes an official indicator

## Sources

1. Herrmann, S.M., Anyamba, A. and Tucker, C.J., "Recent trends in vegetation dynamics in the African Sahel and their relationship to climate", *Global Environmental Change* 15 (2005), 394–404. https://doi.org/10.1016/j.gloenvcha.2005.08.004 — abstract only; accessed 2026-11-27.
2. Brandt, M., Rasmussen, K., Hiernaux, P., et al., "Reduction of tree cover in West African woodlands and promotion in semi-arid farmlands", *Nature Geoscience* 11 (2018), 328–333. https://doi.org/10.1038/s41561-018-0092-x — accessed 2026-11-27.
3. Reij, C., Tappan, G. and Smale, M., *Agroenvironmental Transformation in the Sahel: Another Kind of "Green Revolution"*, IFPRI Discussion Paper 00914, 2009. https://oerafrica.org/system/files/2024-01/agroenvironmental-transformation-sahel_0.pdf — accessed 2026-11-27.
4. Sendzimir, J., Reij, C.P. and Magnuszewski, P., "Rebuilding resilience in the Sahel: regreening in the Maradi and Zinder regions of Niger", *Ecology and Society* 16(3) (2011), 1. https://doi.org/10.5751/ES-04198-160301 — accessed 2026-11-27.
5. Lee, S., Brandt, M., Reij, C., et al., preprint on 25 years of tree-cover change on Sahelian cropland, Research Square, version 1, 3 September 2025 — **a preprint, not peer reviewed as read**; accessed 2026-11-27.
6. Herrmann, S.M. and Tappan, G.G., "Vegetation impoverishment despite greening: a case study from central Senegal", *Journal of Arid Environments* 90 (2013), 55–66 — cited from the bibliography of Garrity and Bayala (2019); not opened.
7. Todd, D., *Independent Review of the Great Green Wall Accelerator*, UNCCD Evaluation Office, February 2023, reproducing the World Bank's SAWAP lessons on NDVI. https://www.unccd.int/sites/default/files/2024-05/GGWA%20review%20final%20report%20formatted.pdf — accessed 2026-11-27.
8. Chomba, S., Sinclair, F., Savadogo, P., Bourne, M. and Lohbeck, M., "Opportunities and constraints for using farmer managed natural regeneration for land restoration in sub-Saharan Africa", *Frontiers in Forests and Global Change* 3 (2020), 571679. https://doi.org/10.3389/ffgc.2020.571679 — accessed 2026-11-27.
