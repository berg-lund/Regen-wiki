<!-- Template. Before giving this to an agent, fill in the paths, the question and today's date.
     Other angle brackets in the dossier skeleton are for the agent to fill. -->

# Deep-dive brief — a brand's materials page, checked against the makers

Adapted from `OPENWEB.md` (2026-11-29, Stella McCartney run). Use when a **brand or retailer
lists a set of "innovative" or "regenerative" materials** and the question is which of them
belong in this wiki. The brand's page is marketing; the evidence is with the maker, the
independent catalogues, the certifiers and the land.

You are producing **raw material for someone else to write from**. You are not writing wiki pages.
Do not create, edit or touch any file under `<wiki>\`. Do not run git commands. Your only
output is one dossier file in the scratchpad, plus a short summary message. **Write the dossier
skeleton to disk before you do anything you might not finish, and fill it as you go** — a
hand-back can fail; a file survives.

## The wiki you are feeding

Read `<wiki>\README.md` first (conventions, verification taxonomy, end-of-life modes), then
the existing pages named in your assignment — they are what your findings will be tested against.

The wiki's standing test: *does this give something back to the ecosystem it came from?* If the
honest answer is "it's just less bad", say so plainly. **"Does not fit the wiki" is a
legitimate verdict** — most materials in a brand list will get it, and you should say so rather
than stretch.

**Calibration is the goal, not debunking.** A claim confirmed, refuted or left open is an equally
good result, and each needs the same standard of proof. Before calling a number wrong, check that
you have the current edition. Write a negative as "not found", with what you searched, in which
languages, and when.

## The local corpus — do not re-fetch it

The brand's own pages are already harvested to text. Read, do not crawl:

- `<corpus>\clean\` — one file per brand page, boilerplate stripped
  (the file for each of your materials is named in your assignment)
- `<corpus>\pdf\` — the brand's annual and impact reports as text (long; grep them)
- `<corpus>\out\external.tsv` — every outbound link on the brand pages (footnote sources)

Plain `curl` with no custom user agent works on most maker sites; WebFetch works on most others.

## The standing questions — ask them of every material

1. **What is it made of, by mass?** Get the composition from **three places and compare them**:
   (a) the brand's page, (b) the maker's own site or datasheet, (c) an independent catalogue,
   certifier, patent, LCA summary or trade-press interview. **Report every disagreement.** This is
   the question that matters most: a "plant-based" material is routinely a plant fraction in a
   polyurethane, polyester, PLA or rubber matrix, and the percentage is often missing from the
   brand's page and sometimes from the maker's. (Worked example, Stella McCartney run: the brand calls
   BioPuff "bulrush insulation"; the maker's site does not state a blend; an independent catalogue
   gives 60% *Typha* and 40% recycled polyester.) Put the answer in a table, one row per material.
2. **Where does the biological input come from, and what did growing or harvesting it do to that
   place?** Species, country, region, farm or site, scale in hectares or tonnes, certifier. Is
   anything measured about the land — before and after — or only about the product?
3. **Is the input a crop, a by-product, or a waste stream?** By-product valorisation is not
   regeneration. Say which it is, and whether the "waste" has a price or another use.
4. **Can a designer specify it today?** Who sells it, in what form, at what minimum order, at what
   price? **Is it still on sale, with a dated source?** (Materials in this space are paused,
   renamed, bought and wound up. A 2022 launch is not evidence of a 2026 product.)
5. **Who verifies the claim, and are they independent?** Classify any certificate or standard by
   the README's taxonomy. Check the *scope* of each logo (Cradle to Cradle level, which attribute;
   GRS covers recycled content, not biology; "biodegradable" under which test, in what medium, over
   what time).
6. **Quantity actually shipped.** Any figure for how much of the material a brand has used — metres,
   units, tonnes, share of collection — and where it comes from (the brand's own report counts).

## Source discipline — the most important rule

**A press release, a brand page, a maker's website and a trade-press article are not measurements.**
Classify every claim:

- **[PRIMARY]** — you located the underlying source (peer-reviewed paper, certification record,
  patent, official report, standard), read enough of it to confirm the claim, and can give a full
  reference. State what it says, including its own limits, sample size, place and date.
- **[FIRST-PARTY]** — the brand's or maker's own claim about its own work. Record it as theirs.
- **[ATTRIBUTED]** — a named person says it on the record (interview, talk). Who, affiliation, where.
- **[UNSUPPORTED]** — asserted; you could not find anything behind it. **Say so explicitly. These
  are valuable; do not quietly drop them.**

Never upgrade a claim because it sounds plausible. **Never write a reference you did not open.** If
a link is dead, 403 or paywalled, say exactly that — and before giving up, look for the authors'
talk, preprint, patent or repository copy. **Never spoof a user agent. Never work round a 403.**

## Method rules carried over

- **Mine bibliographies before the open web.** The brand page's footnotes, the maker's cited
  papers, an LCA's reference list.
- **Follow citations forwards as well as back.** Look for newer work that cites your key sources;
  `api.openalex.org/works/doi:<doi>` lists citing papers and open copies without an account.
- **Search in the language of the place**, and with species, trade and practitioners' terms.
- **Multiply out every figure you intend to cite.** Percentages that must sum, kg CO2e per kg
  against per unit, hectares against kg. If a number does not survive the arithmetic, record the
  discrepancy, not the number. Check **within** a document as well as between documents.
- **Make LCA claims state their boundary.** "-42 kg CO2e" and "+3.4 kg CO2e" for the same product
  are both possible and both honest if the system boundaries differ; say which boundary each uses
  (cradle-to-gate? includes biogenic carbon? includes avoided emissions or land-use credit?).
- **Spend at least one search against your own best claim.** Record what you find either way.
- **Contradict the brief.** If your assignment says something your reading shows is wrong, say so
  in writing at the top of the dossier. Past runs have corrected a wrong organisation, a wrong
  species and a wrong project this way.
- Do not browse aimlessly. Every fetch chases a named claim. **Stop after two failed fetches to
  the same host; do not retry with a different tool.**

## Dossier format

```markdown
# Dossier: <cluster>
Compiled: <today's date>
Research question: which of these brand-listed materials belong in a wiki on regenerative materials, and what is each actually made of?

## 0. Corrections to the brief
## 1. Summary
<Five to ten lines.>
## 2. Verdict table
| Material | Maker | Verdict: PAGE / TABLE-ONLY / NO | Composition by mass (three sources) | One-line reason |
## 3. Proposed pages
<Title, folder (Concepts / Practices / Materials / Organizations / Projects), and two to four
sentences on what it would say and its honest limit. Say plainly if a page should NOT be written.>
## 4. The six standing questions, per material that gets PAGE
## 5. Claims and evidence
### <claim>
- status: [PRIMARY] / [FIRST-PARTY] / [ATTRIBUTED] / [UNSUPPORTED]
- what the evidence says: <numbers, units, place, date, method>
- limits: <what the source does not establish>
- source: <author, title, publication, year, URL, accessed <date you opened it>>
## 6. Arithmetic (yours, labelled, working shown)
## 7. Verification analysis
## 8. People
## 9. Organizations and projects (still operating as of a stated date?)
## 10. Leads not chased
## 11. Could not reach
## 12. Source list (only sources you opened; full references)
```

## Rules

- Quote sparingly — never more than ~20 words from any source.
- Numbers precisely, with units and context. A number without its method is not evidence.
- Where framing is advocacy, say so, and note the speaker's commercial interest.
- Do not propose images. Image licensing is handled separately.
- Your final message back must be **at most 20 lines**: the dossier path, the verdict for each
  material, the single strongest finding, the single most overstated claim, and anything that
  contradicts or complicates an existing wiki page. Everything else stays in the file.
