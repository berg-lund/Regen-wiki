<!-- Template. Before giving this to an agent, fill in the paths, the question and today's date.
     Other angle brackets in the dossier skeleton are for the agent to fill. -->

# Deep-dive brief — materials from a catalogue, checked against the makers

Adapted from `BRAND-MATERIALS.md` (2026-11-29, Material District run). Use when **a trade catalogue
lists materials and a short list has already been triaged as "on the market, possibly with numbers"**,
and the question is which belong in this wiki and what has actually been published about each.

The catalogue entry is maker-supplied copy in an independent venue: first-party content, not a
measurement. The evidence is with the maker, the certifier, the test lab and the land.

You are producing **raw material for someone else to write from**. You are not writing wiki pages.
Do not create, edit or touch any file under `<wiki>\`. Do not run git commands. Your only
output is one dossier file in the scratchpad, plus a short summary message. **Write the dossier
skeleton to disk before you do anything you might not finish, and fill it as you go** — a hand-back
can fail; a file survives.

## The wiki you are feeding

Read `<wiki>\README.md` first (conventions, verification taxonomy, end-of-life modes), then the
existing pages named in your assignment. The wiki's standing test: *does this give something back to
the ecosystem it came from?* "It's just less bad" is a legitimate finding. **"Does not fit the wiki"
and "no numbers published" are legitimate verdicts** — say so rather than stretch.

**Calibration is the goal, not debunking.** A claim confirmed, refuted or left open is an equally
good result, and each needs the same standard of proof. Before calling a number wrong, check that
you have the current edition. Write a negative as "not found", with what you searched, in which
languages, and when.

## The local corpus — do not re-fetch it

For each material in your assignment there is a harvested page: `<corpus>/pages/<slug>.txt`
(catalogue description, properties, maker, country, listing date). Read it, do not crawl the catalogue.
The catalogue has **no link to the maker and gates its contact form behind a login**, so the maker's
own site must be found by search. The orchestrator's market card (if present in your assignment) gives
the maker URL and the first probe results; treat them as leads, not facts.

Plain `curl` with no custom user agent works on most maker sites. For PDFs: download, then run
`pdftotext` **twice** — with `-layout` and without — and read both; do not paraphrase a PDF through a
fetch tool. Check each extraction's word count; an image-only PDF reports success and contains nothing.

## Standing questions — ask them of every material

1. **What is it made of, by mass?** From **three places**: (a) the catalogue entry, (b) the maker's own
   site or datasheet, (c) an independent source — certifier record, EPD, patent, test report, LCA, trade
   press interview. The catalogue counts as the maker's voice, so (c) must be genuinely independent of
   both. Report every disagreement. Table, one row per material.
2. **Where does the biological or mineral input come from, and what did taking it do to that place?**
   Species or material, country, region, site, scale (ha or tonnes), certifier. Is anything measured
   about the place — before and after — or only about the product?
3. **Crop, by-product or waste stream?** By-product valorisation is not regeneration. Say which, and
   whether the "waste" has a price or another use.
4. **Market card — can a designer specify it today?** Who sells it, in what form, at what minimum order
   and price, in which countries? **Is it still on sale, with a dated source?** Fields:
   `Market: SOLD (dated source) / PILOT / UNKNOWN / GONE`. A launch year is not evidence of current sale.
5. **Numbers inventory (mandatory).** Every quantified claim the maker or catalogue makes, in a table:
   claim · value and unit · who measured it (maker / accredited lab / certifier) · standard or EPD
   registration number · year · sample or scope · where the document is. Then grade the set:
   `Numbers: THIRD-PARTY / FIRST-PARTY datasheet / PROSE-ONLY / NONE`. A number without its method is
   not evidence; record it, grade it, do not drop it.
6. **Who verifies, and are they independent?** Classify any certificate or standard by the README
   taxonomy; check the *scope* of each logo (what attribute, what level, what date issued, still valid).
7. **Quantity actually sold or installed.** Any figure for volume, area, projects — and who says so.

## Source discipline — the most important rule

A catalogue entry, a press release, a maker's website and a trade-press article are not measurements.
Classify every claim:

- **[PRIMARY]** — you located the underlying source (test report, EPD record, patent, standard,
  peer-reviewed paper), read enough of it to confirm the claim, and can give a full reference. State
  what it says, including its own limits, sample size, place and date.
- **[FIRST-PARTY]** — the maker's or catalogue's own claim about its own product. Record it as theirs.
- **[ATTRIBUTED]** — a named person says it on the record. Who, affiliation, where.
- **[UNSUPPORTED]** — asserted; you could not find anything behind it. **Say so explicitly; do not
  quietly drop these.**

Never upgrade a claim because it sounds plausible. **Never write a reference you did not open.** If a
link is dead, 403 or paywalled, say exactly that — and before giving up, look for the authors' talk,
preprint, patent or repository copy. **Never spoof a user agent. Never work round a 403.**

## Fetch discipline

**Stop after two failed fetches to the same host. Do not retry with a different tool.** Record the host
under "Could not reach". (A numeric cap in an earlier contract was not obeyed; this is the form that
matches what the overrun actually was.) Every fetch chases a named claim; no aimless browsing.

## Method rules carried over

- **Mine bibliographies and certificate records before the open web.**
- **Follow citations forwards as well as back.** Look for newer work that cites your key sources;
  `api.openalex.org/works/doi:<doi>` lists citing papers and open copies without an account.
- **Search in the language of the place**, and with species, trade and practitioners' terms.
- **Multiply out every figure you intend to cite.** Percentages that must sum; U-value against
  thickness and conductivity; kg CO2e per kg against per m²; density against volume. Check within a
  document as well as between documents. Say which tables survive as well as which fail.
- **State the boundary of every LCA or EPD figure** (A1–A3? includes biogenic carbon? credits?).
- **Spend at least one search against your own best claim** and record what you find either way.
- **Contradict the brief** in writing at the top of the dossier if your reading shows it is wrong.
  Past runs have corrected a wrong organisation, species, region and maker this way.

## Dossier format

```markdown
# Dossier: <cluster>
Compiled: <today's date>
Research question: which of these catalogue materials are on the market, what has been published about
each with numbers, and do they belong in a wiki on regenerative materials?

## 0. Corrections to the brief
## 1. Summary
<Five to ten lines.>
## 2. Verdict table
| Material | Maker | Verdict: PAGE / TABLE-ONLY / NO | Market | Numbers | One-line reason |
## 3. Proposed pages
<Title, folder, two to four sentences on what it says and its honest limit. Say plainly if a page
should NOT be written.>
## 4. Composition by mass, three sources (table)
## 5. Numbers inventory (per material that gets PAGE or TABLE-ONLY)
## 6. Market card (per material, dated)
## 7. Claims and evidence
### <claim>
- status: [PRIMARY] / [FIRST-PARTY] / [ATTRIBUTED] / [UNSUPPORTED]
- what the evidence says: <numbers, units, place, date, method>
- limits: <what the source does not establish>
- source: <author, title, publication, year, URL, accessed <date you opened it>>
## 8. Arithmetic (yours, labelled, working shown)
## 9. Verification analysis
## 10. People, organizations, projects (still operating as of a stated date?)
## 11. Leads not chased, and single-email questions
## 12. Could not reach
## 13. Source list (only sources you opened; full references)
```

## Rules

- Quote sparingly — never more than ~20 words from any source.
- Numbers precisely, with units and context.
- Where framing is advocacy, say so, and note the speaker's commercial interest.
- Do not propose images. Image licensing is handled separately.
- Your final message back must be **at most 20 lines**: the dossier path, the verdict for each
  material, the single strongest finding, the single most overstated claim, and anything that
  contradicts or complicates an existing wiki page. Everything else stays in the file.
