# Large-scale source mining for this wiki — method, costs, and what to do differently

Written 2026-11-18 after mining all 94 episodes of the *Future Ecologies* podcast.
**Extended the same day (§8) after sweeping all 564 items of fibershed.org** — an
organisation's own website rather than a podcast back-catalogue. That run cost
**~1.9M tokens where a naive application of §2 would have cost ~5.6M**, and the
difference is almost entirely one change to Phase 1. If you are mining a website
rather than a transcript corpus, **read §8 before §2.**

**Extended again on 2026-11-18 (§9) after a three-source run with no subagents.**
If someone handed you a short list of sources rather than a corpus, none of §2
applies: **read §9 and skip the rest.**

**Extended again on 2026-11-27 (§10) after a wide open-web run with two supplied
sources and five parallel agents.** The missing case: no corpus, but a question too
broad for one reader. **If the request is wide and the sources are few, read §10** —
it clusters the question rather than the corpus, and it carries the one rule this
file had not previously stated: *re-fetch the numbers the pages will be built on
yourself, before writing.*

**Extended again on 2026-11-27 (§11) after a 61-page advocacy website with a large
PDF trail.** The small-corpus case: **under about a hundred pages, skip triage
entirely**, harvest the site for its link index, and mine the linked PDFs instead —
and audit each document against *itself*, not only against its later editions.
**§11.10 is the one to read even if you read nothing else here:** the run's best
evidence came from a dashboard that both the agent and the orchestrator had written
off as unreachable because a plain fetch returned an empty page.

**Extended again on 2026-11-29 (§12) after a brand's list of thirty "innovative
materials".** The case where the corpus is a *company's marketing page* and the
evidence is with the makers. If the request is "go through the materials on this page
and add the ones that fit", read §12: it carries the one question that changed every
verdict — *what is it made of, by mass, according to three sources?* — and the
observation that the brand's own annual report is the cheapest audit instrument in
the run.

**Extended again on 2026-11-29 (§13) after a 3,000-material trade catalogue.** The case where
the list is too big to read and its own tags do not measure what you want. If the request is "find the
products on this marketplace that fit", read §13: **run the census and show the user the counts before
choosing scope** (the plan's estimate was off by 3×), filter on two separate axes, and read the product's
own audit instrument — for building products, the EPD's module table, where a verified declaration put
4,554 kg of carbon in 115 kg of cork. *(That was a superseded version, which the run did not notice; the current
one says 51.29 kg and keeps a credit eleven times larger — §14, which is why "check the version" is now in §6.)*

Lives in `.claude/` so it travels with the repo and stays out of the Obsidian vault.

This is a working note for future sessions, not a style guide. For how pages should
read, see `README.md` and `Templates/`.

---

## 1. The shape of the task

"Go through a large corpus (podcast back-catalogue, journal archive, conference
proceedings, an organisation's publications), find what fits this wiki, and write it
up." The corpus is far too large to read, most of it is irrelevant, and the useful
part is buried in things that look identical to the useless part from outside.

**Result from this run:** 94 episodes → 11 scored "core" → 8 deep dives → 26 new
pages, 1 template, 5 corrections to existing pages.

---

## 2. The pipeline that worked

### Phase 0 — Harvest to disk first. Spend zero model tokens on retrieval.

**This is the highest-leverage step and the easiest to skip.**

Before launching anything, find the bulk-access route to the corpus and pull it all
to local disk as clean text. Here that was Squarespace's JSON endpoint:

```
https://<site>/<collection>?format=json          # 20 items + pagination cursor
https://<site>/<collection>?offset=<cursor>&format=json
```

Each item's `body` field held the **entire page** — show notes, credits, source
links and the full transcript. Five paginated requests got all 94 episodes.

Other corpora have equivalents: WordPress `/wp-json/wp/v2/posts?per_page=100`,
RSS/Atom with full content, sitemap.xml, an OAI-PMH endpoint, `arxiv` bulk API,
a publisher's OA dump, or just `curl` over a known URL pattern.

Then convert HTML → text **with a script, not a model**. This run used a ~100-line
Node script that stripped scripts/styles, converted block tags to newlines, decoded
entities, split each page at the transcript anchor, and wrote three artefacts:

| Artefact | Contents | Purpose |
| --- | --- | --- |
| `sweep/<slug>.md` | metadata + show notes + every outbound link with its anchor text | cheap triage input |
| `transcripts/<slug>.txt` | speaker-attributed, timestamped body text | deep-dive input |
| `scholarly-links.md` | per-item index of DOI / journal / `.gov` / institutional links | the citation backbone |

**Why it matters:** the expensive failure mode is N subagents each fetching a
250 KB page and dragging HTML boilerplate through a context window. Harvesting
first made every downstream step a local file read.

**Numbers here:** 94 items, 2.98M chars of transcript, 544k chars of notes,
3,014 outbound links, **205 scholarly links across 43 items**. Cost: zero tokens.

### Phase 1 — Triage with the cheap model, on notes only.

6 **Haiku** agents, ~16 items each, balanced by byte count (greedy bin-packing, not
alphabetical — item sizes vary 10×).

Each read a shared `RUBRIC.md` rather than a long prompt. The rubric carried: what
the wiki is, a 0–3 scoring scale with concrete anchors, the exact output block
format, and hard rules (*notes only, no transcripts, no web, no search, do not skip
a file, be strict — a 3 should be rare*).

Each agent wrote `triage/batch-N.md` **and** returned the same text. Writing to disk
matters: it survives the context window and can be re-read and re-merged.

**Result:** 94 scored, zero gaps, zero duplicates. Distribution **3=11, 2=27, 1=21,
0=35** — healthy. If everything scores 2, the rubric is too soft to be useful.

**Cost: ~1.03M tokens** across the six agents, of which maybe 15k came back to the
orchestrator.

### Phase 2 — Opus vets the merged table and picks clusters.

Merge the batch files with a script, verify coverage against the file list, then
**group by target page rather than by item**. Several episodes feed one page; one
episode can feed four. This run collapsed 11 core + 27 adjacent items into 8
clusters.

### Phase 3 — Deep dive with the mid model, one agent per cluster.

8 **Sonnet** agents. Each got a shared `DEEPDIVE.md` contract plus a short
cluster-specific brief naming the local transcript paths, **the existing wiki pages
to read and test against**, and 3–5 specific questions worth answering.

The `DEEPDIVE.md` contract is the thing to reuse. Its load-bearing parts:

1. **Source discipline.** The corpus is tertiary. Nothing from a transcript may
   become a citation. Classify every claim:
   - `[PRIMARY]` — located and read the underlying source; give the full reference
   - `[ATTRIBUTED]` — a named person's on-record testimony; record who and when
   - `[UNSUPPORTED]` — asserted, nothing found. **Do not quietly drop these.**
2. **Hunt for disconfirmation.** "If the episode makes a strong claim, spend at
   least one search looking for work that disputes it."
3. **A fixed dossier skeleton** (summary / proposed pages / claims+evidence /
   against the existing wiki pages / verification analysis / people / orgs / leads
   not chased / source list).
4. **Write the dossier to disk; return at most 20 lines.** Path, proposed pages,
   strongest finding, weakest claim, anything contradicting an existing page.
5. **Never touch the wiki.** Dossiers only.

**Cost: ~1.64M tokens.** Returned ~160 lines total to the orchestrator; the eight
dossiers totalled 350 KB on disk, read selectively while writing.

### Phase 4 — Opus writes every page.

No subagent writes wiki prose. Voice, proportion, and the decision about what *not*
to claim are the whole value. Read one dossier, write its cluster, move on — this
keeps orchestrator context flat instead of accumulating.

Spot-check load-bearing sources yourself before writing. Two of three checked here
changed the text (see §4).

---

## 3. Costs from this run

| Phase | Model | Tokens |
| --- | --- | --- |
| Harvest + conversion | none (scripts) | **0** |
| Triage, 94 items | Haiku ×6 | ~1.03M |
| Deep dives, 8 clusters | Sonnet ×8 | ~1.64M |
| Writing 26 pages + corrections | Opus (orchestrator) | ~250k |
| **Total** | | **~2.9M** |

Estimated beforehand at 1.5–2.5M. The overrun was entirely in the deep dives, from
agents chasing contradicting evidence — worth it, and worth budgeting for next time.

Rough rule: **triage ≈ 10k tokens per item; a deep dive ≈ 200k per cluster.**

---

## 4. What actually produced the value

The method's output was not "more pages". It was **better-calibrated pages**, and
the gains came from a few specific moves:

- **Giving deep-dive agents the existing wiki pages.** Triage agents couldn't see
  them and said so — they could not tell when an episode *tested a claim a page
  already made*. Fixing that in Phase 3 is what surfaced all four corrections.
- **Asking agents to check a connection you suspect is false.** Asking directly
  whether cultural burning links to terra preta returned a clean "no source does" —
  which protected an existing page from an invented mechanism.
- **Verifying flagged sources personally.** A dossier reported conflicting growth
  figures in a key paper; reading the PDF showed the result was only significant
  after two of six sites were dropped. That caveat is now on the page.
- **Letting agents say "do not write this."** They recommended against six proposed
  pages (a practice with no evidence base, a Materials page with no material, a
  person page for a memoirist). Every refusal was correct.
- **Tracking what was *not* read.** Dossiers marked abstract-only and
  could-not-open sources; those markers were carried into the citations.

Across eight dossiers the agents marked **more claims unsupported or overstated than
they confirmed.** That asymmetry is the method working, not failing.

---

## 5. Mistakes made here — don't repeat them

- **I inferred episode content from its bibliography.** I briefed an agent that a
  series "discusses Savory, EOV and wool". It grepped all three transcripts: zero
  hits. Those works were in the show-notes citation list only. The agent rebuilt the
  dossier from the papers and said so. **Lesson: grep the corpus before asserting
  what it contains, and tell agents to correct your premise in writing.**
- **The HTML splitter silently failed on 2 of 94 items** (transcript present but no
  anchor). Caught only because an agent mentioned reading a transcript it shouldn't
  have had. **Lesson: after any bulk conversion, run a shape check** — here, count
  timestamp-pattern lines in files believed to have no transcript.
- **Not checking `main` before opening the PR.** The branch was three commits
  behind; another session had added pages and revised the same README section.
  Nearly buried someone else's work. **Lesson: `git fetch` and diff against the base
  before the final write-up, not after.**
- **Overestimating my own corrections.** Several first-draft sentences were sharper
  than the evidence. The dossiers' `limits:` fields are the corrective — read them
  as carefully as the findings.

---

## 6. Reusable checklist

0. **First, is this a corpus at all?** A handful of supplied sources is not, and none
   of the steps below apply to one. Then ask how *wide* the question is.
   - Narrow question, two to five sources → **§9**. No subagents.
   - **A supplied source the wiki may already cite → §15.** Grep the wiki for its title
     first. If a page cites it "as read by a research agent", the job is to find what
     that summary dropped: evidence grades in table notes and captions, and the
     review's own trade-offs. (Added 2026-12-10.)
   - **Wide question, few or no sources → §10.** Cluster the question by where in the
     chain it bites, fan out one agent per cluster with `prompts/OPENWEB.md`, and
     re-fetch the two or three load-bearing numbers yourself before writing.
   - **A brand or retailer's list of materials, to be filtered for the wiki → §12.**
     Harvest the list's pages and the brand's annual report, fan out one agent per
     material family with `prompts/BRAND-MATERIALS.md`, and ask every material for
     its composition by mass from three sources.
   - **A catalogue or marketplace of products, too big to read, with the evidence at the makers → §13.**
     Census and show the counts first; harvest with a resume path and an abort on repeated 429s; filter on
     product-ness *and* on the wiki's own test; read EPD module tables; size the fan-out to the plan window.
   - A website → **§8**. A transcript back-catalogue → **§2**.
   - **A website under about a hundred pages → §11.** Harvest it, strip the
     boilerplate, read the substantive pages yourself, and spend nothing on triage.
     Then treat its `pdfs.tsv` as the real corpus.
0a. **Note which open questions are single-email questions** — is this project still
   running, did that trial ever publish — and say in the PR that nobody sent them.
   This method has no step for asking a human being, and some answers have no other
   source. (Added 2026-11-27 from §10.5.)
1. Find the bulk endpoint. Harvest everything to disk. **Zero model tokens.**
2. Convert to text with a script. Emit a cheap triage view, a full view, and a
   citation index. Run a shape check on the output.
3. Write `RUBRIC.md` once. Balance batches by size. Haiku. Notes only, no web.
   Insist on strictness and on writing results to disk.
4. Merge with a script; verify coverage; check the score distribution.
5. Cluster by **target page**, not by source item.
6. Write `DEEPDIVE.md` once. Sonnet, one agent per cluster. Give each the relevant
   existing pages, specific questions, and a disconfirmation instruction. Dossier
   to disk, ≤20 lines back.
7. Verify every flagged source yourself.
7a. **Make every document's own numbers sum, and convert every unit, before quoting
   it.** Drift between editions is the obvious audit; contradictions *inside* one
   report are the cheaper one and nobody else has looked. (Added 2026-11-27 from §11.)
   **First confirm it is the current edition**: read the cover's "last updated" line and,
   for a third-party copy, ask whether a later version exists before calling a number
   wrong. For an EPD, check that biogenic carbon in product matches EN 16449
   (0.5 × dry mass) *and* that the biogenic GWP modules balance to about zero across
   A1–C4. (Added 2026-11-29 from §14.)
7b. **Open the dashboard.** If the subject publishes a live portal, read it in a
   browser and pull its tables from the DOM, however empty a plain fetch came back.
   On the GGW run this took fifteen minutes and beat 80,000 words of PDFs. (§11.10.)
7c. **Trace a review's load-bearing numbers to the paper it cites.** Paraphrase drifts:
   in §15 a review turned a mixed holm/cork oak site at 21% cover, best of four years,
   into "a cork oak savanna at 30% cover may sequester up to 140". One citation, one
   `pdftotext`, and the run's only correction. (Added 2026-12-10 from §15.)
8. Write the pages yourself. One cluster at a time.
8a. **A warning box telling the reader which paragraphs apply to which thing is a
   split signal, not a fix.** If a page needs to say "figures below are X unless
   marked", it is two pages. Splitting also makes a thin evidence base legible:
   beside a deep one under shared headings, it reads as a caveat rather than as a
   stub. (Found on the reed cluster, split 2026-11-27 — see
   `.claude/dossiers/reed.md` §2.)
9. `git fetch`; reconcile with the base branch.
10. Check links, frontmatter and conflict markers with a script before committing.

---

## 7. Scratch layout used

```
<scratchpad>/fe/
  raw/<slug>.html        harvested page bodies
  sweep/<slug>.md        notes + links  (triage input)
  transcripts/<slug>.txt full text      (deep-dive input)
  triage/batch-N.md      agent output
  findings/<topic>.md    dossiers
  manifest.json  stats.json  scholarly-links.md
  RUBRIC.md  DEEPDIVE.md  harvest.ps1  convert.js
```

Scratchpads are cleared by reboots and cleanup. **Anything worth keeping must be
copied into the repo** — which is why this file exists. The dossiers themselves were
not kept; if a future run wants them, copy `findings/` to `.claude/dossiers/` before
the session ends.

---

## 8. Second run: an organisation's own website (fibershed.org, 2026-11-18)

**Corpus:** 564 pages, posts and podcast entries; 70 affiliate and 205 producer
directory records; 199 distinct linked PDFs. **Result:** 6 new pages, 5 corrections
to existing pages, 7 dossiers, and 12 proposed pages the agents talked me out of.

The pipeline in §2 holds. Three parts of it change, and one of those changes is
worth more than everything else in this document.

### 8.1 Phase 0 — WordPress has three routes in, and you need all three

```
/wp-json/wp/v2/posts?per_page=100&page=N&_fields=id,slug,link,date,modified,title,excerpt,content
/sitemap_index.xml          (or /wp-sitemap.xml)
/wp-json/wp/v2/taxonomies   (and /types)
```

**Three failure modes, each of which silently wrecked part of a run:**

1. **`content.rendered` comes back EMPTY for page-builder pages.** Spectra,
   Elementor, Divi and WPBakery store layout as blocks the REST API does not render.
   Here **202 of 211 pages returned nothing**, and the REST call reported success.
   Fix: refetch those URLs as HTML and take `<main>`. **This is why the shape check
   is non-negotiable** — count items with under 30 words *per type*. Posts were fine;
   pages were 96% empty. A single corpus-wide average would have hidden it.
2. **The custom post types are invisible in `/wp/v2/types`.** The affiliate and
   producer directories — the most structured, highest-value data on the whole site —
   had no REST route at all. They appeared only as `types` entries inside
   `/wp/v2/taxonomies`, and as `producers-sitemap.xml` and `affiliate-sitemap.xml`
   in the sitemap index. **Always read the sitemap index.** It is the only reliable
   census of what a site actually contains.
3. **Boilerplate lives inside `<main>`.** A "Recent Stories" sidebar widget appeared
   in 185 of 207 page files, which inflated link counts and would have fed three
   spurious headlines to every agent. Detect generically: any line appearing in more
   than ~15% of same-type items is boilerplate. Strip it, then recount.

`scripts/harvest-wordpress.js` does all of this, with the shape check and the
boilerplate pass built in. It takes a base URL and an output directory.

**The link index was the richest single output, and it was free.** Extracting every
anchor with its text produced `pdfs.tsv` — 199 distinct PDFs, including the complete
2018–2025 report series, nine practice quick guides, a community anthology, and
**three of the previous session's "leads not chased"**. Downloading and
`pdftotext`-ing 36 of them gave ~230k words of primary documents. The previous
session had searched for several of these by hand and failed. **Harvest the links
before you search the web for anything.**

### 8.2 Phase 1 — do not use agents to triage a website. This is the whole saving.

The podcast run spent **~1.03M tokens triaging 94 items** (≈11k each) because six
Haiku agents each read full notes files. Applied to 564 items that is **~5.6M tokens**.

Instead: the conversion script emits **the entire corpus as one index** — type, date,
word count, link counts, slug, title, 400-character excerpt. For 564 items that file
is **30 KB of titles and excerpts, about 9k tokens.** The orchestrator reads it
directly, then applies a mechanical pre-filter on structured metadata (category,
date, PDF and scholarly-link counts) and reads the surviving ~170 titles.

**Total Phase 1 cost: about 60k tokens instead of 5.6M. Same coverage.**

> **Rule.** Spend model tokens on triage only when relevance cannot be read off
> metadata. A website gives you categories, tags, dates and link counts for free; a
> podcast transcript gives you nothing but prose. Model triage is for the second
> case. And the orchestrator is the *right* reader for an index, because it is the
> one that knows the wiki.

A directory of structured records needs **no triage at all** — parse it to TSV and
read the TSV. The 70-row affiliate table answered a question ("is there a Swedish
fibershed?") that the previous session had flagged as the blocker for the whole
cluster, and parsing it cost nothing.

### 8.3 Phase 3 — point agents at local files and forbid re-crawling

Seven Sonnet agents, one per cluster, each given: the shared `SWEEP.md` contract,
the local corpus paths, named seed files, the existing wiki pages to test against,
and 5–6 specific questions. Explicit instruction: **the corpus is on disk, grep it;
at most ~8 external fetches, each chasing a named claim.**

Cost: **1,514,130 tokens across seven agents** (160k–314k each, mean 216k), returning
about 140 lines to the orchestrator and 253 KB of dossiers to disk. Close to the
podcast run's 200k-per-cluster rule of thumb, so **that estimate holds.**

Two additions to the `DEEPDIVE.md` contract, both of which earned their place —
the merged version is `prompts/SWEEP.md`:

- **A fourth claim grade, `[FIRST-PARTY]`.** PRIMARY / ATTRIBUTED / UNSUPPORTED is
  not enough for an organisation writing about itself. Its own records of its own
  activity — practice counts, acreage, payments, protocols, membership — are good
  evidence for *what it does* and weak evidence for *whether it works*. Without this
  grade agents either overstate those figures as PRIMARY or discard them as
  UNSUPPORTED. Both are wrong.
- **"Watch for numbers that move."** Where the same metric is restated across years,
  compare editions and report any drift. This one instruction produced the single
  best finding of the run: **nine documented restatements across the report series,
  in both directions, never acknowledged, including one report whose text and its own
  chart give different totals.** A sixteen-year corpus of self-published annual
  reports is an audit opportunity, and nobody else has done the audit.

### 8.4 What produced the value this time

- **Telling agents to correct my premise in writing.** They did, repeatedly: there is
  no hempcrete in the corpus (the one building is adobe with hemp-fibre compressed
  earth bricks, which is more interesting); the practice quick guides contain *no*
  sequestration figures, so a brief built around checking them was void; a seed file
  I named did not exist; a "natural dye archive" I expected to be a database is a
  2022 call for swatches. **Grep before asserting what a corpus contains** — §5's
  first lesson, and it kept being right.
- **Agents recommending against pages.** Seven agents argued against roughly twelve
  proposed pages — a dye page where no dye passes the wiki's test, per-affiliate
  pages, a cooperative whose domain no longer resolves, mill profiles with no
  throughput figures. Every refusal was correct. **This is the method working.**
- **Verifying flagged claims personally — and expecting some to dissolve.** An agent
  reported that the wiki's "$30 million USDA grant" was contradicted by "$18M" in an
  annual report. Both are real: $30M awarded, $18M of it going directly to land
  stewards. **A reported contradiction is a lead, not a correction.** Two minutes of
  grepping local PDFs settled it. Conversely, verifying the one industry-funded fire
  study personally turned up the finding its page now leads on: the study's own data
  shows grazed land almost never reaches the fuel load that matters in extreme fire
  weather, which nobody citing its headline mentions.
- **Reading the organisation against itself across time.** Both of the run's
  strongest findings came from comparing the same organisation's documents to each
  other, not from outside sources: the restatement pattern, and a verification
  standard that went from "at least 50% verified fibre by weight" in 2018 to no
  minimum content threshold at all in 2025.

### 8.5 Costs

| Phase | Model | Tokens |
| --- | --- | --- |
| Harvest, conversion, PDF extraction | none (scripts) | **0** |
| Triage of 564 items + 275 directory records | orchestrator, reading an index | ~60k |
| Deep dives, 7 clusters | Sonnet ×7 | **1,514,130** |
| Source verification, writing, corrections | Opus (orchestrator) | ~280k |
| **Total** | | **~1.85M** |

Against **~5.6M** for a naive application of §2. The saving is Phase 1 and nothing
else; the deep dives cost what §3 predicts, and they are where the value is. If you
need to cut further, cut the number of clusters, not the depth of each.

### 8.6 Additions to the checklist in §6

0. **Read the sitemap index first.** It is the census. Custom post types hiding there
   are usually the most structured data on the site.
1. After any bulk conversion, run the shape check **per type**, not overall.
2. Strip lines repeated across >15% of same-type items before anyone reads anything.
3. Extract every outbound link with its anchor text. Mine `pdfs.tsv` for primary
   documents **before** searching the web.
4. If the corpus has usable metadata, **triage it yourself from an index.** Do not
   spawn triage agents.
5. Parse structured directories to TSV. They need no triage and often answer the
   question that was blocking a whole cluster.
6. Give deep-dive agents local paths and forbid re-crawling. Cap external fetches.
7. Add `[FIRST-PARTY]` to the claim grades and the "numbers that move" instruction.
8. Copy the dossiers to `.claude/dossiers/` before the session ends.

### 8.7 What this run could not reach

Recorded so the next session does not spend tokens rediscovering it: the California
Board of Forestry prescribed-herbivory white paper (HTTP 403 on every attempt, and
**do not** work around it by spoofing a user agent); the chaptered text of California
SB 707 (403 from the legislature, two trackers, the regulator and a legal database);
*Agronomy* 12(5):1210 on wool pellets (403); and the RFMI ecosystem maps, which are
behind a password on Fibershed's own site.

---

## 9. Third run: a handful of supplied sources (reed, 2026-11-18)

**Corpus:** three sources handed over in the request — an SLU project page, a Lund
University conference paper (full PDF attached), and a ResearchGate record.
**Result:** 3 pages, 1 dossier, 2 link updates, 0 corrections to existing pages.

Sections 2 and 8 are both about corpora. This run had no corpus, and the useful
thing to record is what replaces the pipeline when there is nothing to mine.

### 9.1 There is no pipeline, and that is the finding

Phases 0–3 do not apply. No harvest, no triage, no clustering, **no subagents**. The
orchestrator reads everything itself, because there is nothing to delegate: with
three sources there is no relevance question, and §8.2's rule — spend model tokens
on triage only when relevance cannot be read off metadata — collapses to zero.

What does carry over from §2 Phase 0 is the retrieval discipline: **download the
PDFs and run `pdftotext`, never fetch a document through a model in order to read
it.** That is what made reading five documents in full affordable, and it still
costs nothing.

### 9.2 The supplied sources were the weakest ones used

This is uncomfortable and worth writing down plainly.

| Source | Supplied? | What it actually gave |
| --- | --- | --- |
| SLU project page, *Vass – framtidens nyttogröda* | **yes** | Context, people, >200,000 ha of Swedish coastal reed. **No nutrient figures at all.** |
| Dabaieh & Sakr 2015, full PDF | **yes** | The best vernacular construction detail located anywhere — and it is about a **different species** (*Arundo donax*), and publishes **no measured results** from its own workshop. |
| Zámolyi & Herbig, ResearchGate record | **yes** | Nothing. HTTP 403. |
| **BalticReed, two project reports** | no — one web search | The two best documents in the run; most of three pages. |
| **Köbbing *et al.* 2013** | no — **BalticReed's reference list** | Every property, price and market figure on the material page. |
| **Ashworth 2026, SLU thesis** | no — an SLU news item found by search | The **only measured number** in the whole cluster. |

**Mine the reference lists of what you were given before searching the open web, and
search the web before concluding the supplied sources are the evidence.** §8.1 said
this about a website's link index — "harvest the links before you search the web for
anything" — and it holds just as hard for a three-item corpus. The single
highest-yield action in this run was reading one report's bibliography.

A corollary for the brief: **say so in writing when the supplied sources turn out not
to carry the claim.** Here the request named reed's nutrient-removal property and
attached a paper that never mentions it. That is not a problem with the request; it
is the ordinary case, and §5's first lesson — grep before asserting what a corpus
contains — applies to sources handed over as much as to ones you found.

### 9.3 Cost

| Phase | Model | Tokens |
| --- | --- | --- |
| 5 PDFs downloaded, `pdftotext` extraction, shape checks | none (shell) | **0** |
| Reading 5 documents (29,583 words extracted), 13 web searches, 10 fetches | Opus (orchestrator) | — |
| Writing 3 pages + dossier (10,407 words) | Opus (orchestrator) | — |
| **Session context at the end of the research-and-writing turn** | | **262,027** (202,367 of it messages) |

> **Read that number carefully.** It is the session's *context window*, read from the
> session itself — not cumulative tokens billed. Every turn re-sends its context, so
> the billed total is a multiple of it. §3 and §8.5 report per-agent *consumption*,
> which is a different and larger measure. A run with no subagents has no clean
> equivalent, and this is an honest floor rather than the true figure.
>
> If the next small run wants something comparable, **record the plan-limit
> percentage before and after** (`get_usage`). This run left the 5-hour window at 24%.

Against §8's 1.85M and §2's 2.9M, a three-source run costs on the order of a tenth,
and the whole difference is the absence of subagents. **Small runs are cheap. The
reason to be disciplined about them is quality, not cost.**

### 9.4 What produced the value

- **Reading two project reports end to end rather than fetching summaries.** The
  summaries were accurate. But both findings the pages are built on — that the
  nutrient-removal harvest and the building-material harvest are six months apart,
  and that the project's economics section is captioned *"Numbers are fictional and
  only for illustration"* — are visible only when you read the whole document in
  order. **A summary of a report cannot show you that two of its pages contradict
  each other.** This is §8.3's "numbers that move" instruction applied within a
  single document instead of across editions.
- **Checking two published tables' arithmetic.** Köbbing's own summary table says a
  square metre of thatch needs 1–1.2 tonnes of reed; his body text and bundle weights
  give 90–120 kg. The Egyptian paper's table gives a bending strength of 1.3 MPa for
  a grass culm. Both are now warnings on the page instead of figures in it.
  **Multiply the units out. Twice in one run it changed what got published.**
- **Doing the scale arithmetic the sources avoid.** Nobody in this literature
  multiplies the per-hectare removal by the available hectares and sets it against
  HELCOM's input figures. Doing so turns "removes nutrients from the Baltic" into
  ~10% for an impossible total harvest and ~0.1% for the real one. Flag it as the
  wiki's own arithmetic and show the working.
- **Spending one search against the best claim.** The nitrogen-deposition /
  thatching-quality story is the most elegant thing in the cluster. One search found
  that one of the authors it rests on concluded the opposite about a neighbouring
  question. It is on the page as unconfirmed rather than as the headline. §4's
  disconfirmation rule costs one search and keeps being worth it.
- **Re-extracting a two-column PDF without `-layout`** when the interleaved columns
  became unreadable. Small trick, repeatedly useful.

### 9.5 What this run could not reach

**HTTP 403, not worked around** (per §8.7): ResearchGate — Zámolyi & Herbig *(a
supplied source)* and Valkama *et al.* 2008; MDPI — Becker/Wichmann/Beckmann 2020 and
Malheiro *et al.* 2021, **and the CORE mirror of the latter**; DOAJ; ScienceDirect —
Wichmann & Köbbing 2015.

Four load-bearing citations are therefore second-hand, and each page says so at the
point of use. Where a paper was closed, **the authors' own conference presentation
was open** — the German thatching-market figures came from a `moorwissen.de` slide
deck after the journal refused. Checking for a talk, a preprint or a repository copy
is cheaper than giving up and better than citing an abstract.

### 9.6 Additions to the checklist in §6

0. Ask whether there is a corpus at all. Two to five sources → this section, not §2.
1. **Read the bibliographies of the sources you were handed, first.** They outrank
   open-web search, and here they outranked the supplied sources themselves.
2. Download and `pdftotext`; read the important documents **in full**, in order.
3. Multiply out every published table you intend to cite.
4. Do the scale arithmetic the sources skip, and label it as yours.
5. One search against your best claim, before you make it the headline.
6. When a publisher refuses, look for the same authors' talk or preprint before
   settling for an abstract. Never spoof a user agent.
7. Record the plan-limit percentage before and after, so the next small run has a
   cost figure that means something.

---

## 10. Fourth run: two supplied sources and an open-web fan-out (phytoremediation, 2026-11-27)

**Corpus:** none. The request supplied one PDF (the GREENLAND best-practice guidance,
18 pages) and one URL (an FAO chapter on Swedish willow), and asked for a *wide*
search on phytoremediation with a useful yield. **Result:** 12 new pages, 4
corrections to existing pages, 5 dossiers, 1 new agent contract, and two premises in
the brief disproved.

This run sits between §8 (a corpus) and §9 (a handful of sources). There was nothing
to harvest and nothing to triage, but the question was far too broad for one
orchestrator to read. **The shape that worked: no Phase 0, no Phase 1, straight to a
five-way Phase 3 fan-out over the open web, with the orchestrator doing Phase 2 —
the clustering — from two sources alone, before any evidence existed.**

### 10.1 Cluster the question, not the corpus

§2 Phase 2 clusters by *target page* after triage tells you what the corpus holds.
Here there was no corpus, so the clustering had to come from the request itself.
The five clusters were:

| Cluster | Why it was a cluster |
| --- | --- |
| Agromining | the only place the yield is a metal |
| Swedish willow | the user named it; the only place the yield is at scale |
| Fibre crops | the only place the yield could be a material |
| Biomass end-of-life | the question every other cluster ends on |
| The evidence base | what the field actually is, so the other four have a spine |

That division held: **no two dossiers duplicated a source, and all five converged on
the same finding** — that nothing is sold anywhere — from different directions. That
is much stronger evidence than one agent asserting it five times.

The failure mode to avoid is clustering by *topic* — "hemp", "nickel", "willow" —
which produces overlapping searches. Cluster by **where in the chain the question
bites**: who grows it, who cuts it, who buys it, who permits it.

### 10.2 `prompts/OPENWEB.md` — the third agent contract

`DEEPDIVE.md` assumes a transcript; `SWEEP.md` assumes a harvested website. Neither
fits "go and find out". `OPENWEB.md` is `DEEPDIVE.md` adapted, and the additions are
what made the dossiers usable:

- **Four standing questions per case** — was anything harvested, at what scale and
  over what period; where did the harvest go; could a designer specify it today; is
  the site still running, *with a date*. These became §3 of every dossier and are the
  reason the five can be read side by side.
- **"Mine bibliographies before the open web"**, carried from §9.2. It paid again:
  the best German field data came out of a Saxon state publication cited in the
  GREENLAND appendix, not from any search.
- **"Multiply out every published table"**, carried from §9.4. It fired four times in
  one run — see §10.4.
- **A `## 10. Could not reach` section, mandatory.** §8.7 made this a habit; making it
  a numbered heading in the contract made the agents fill it honestly. Between them
  they named about forty closed sources, which is how the orchestrator knows which
  claims are second-hand.

### 10.3 Costs

| Phase | Model | Tokens |
| --- | --- | --- |
| PDF to disk, `pdftotext`, page map | none (shell) | **0** |
| Reading the supplied PDF; one fetch of the FAO chapter | Opus + one web-fetch agent | 18,257 (the fetch) |
| **Five parallel deep dives** | Sonnet | **1,382,565** |
| Verifying the two load-bearing numbers myself | Opus (shell, one download) | ~0 |
| Reading 5 dossiers (37,173 words), writing 12 pages | Opus (orchestrator) | — |
| **Session context at the end of the writing turn** | | **361,728** |
| **Plan limit, 5-hour window** | | **6% → 68%** |
| **Plan limit, weekly** | | **8% → 18%** |

Per-agent consumption: 203k, 236k, 258k, 276k, 409k. The spread is informative. The
most expensive agent (biomass end-of-life, 160 tool calls) produced the decisive
arithmetic; the cheapest (agromining, 72 calls) produced the single strongest
finding. **Tool-call count did not predict value.**

Against §8's 1.85M and §2's 2.9M this is comparable, for a question with no corpus at
all. §9's claim that "small runs are cheap" does not extend to small *source lists*:
**a wide question costs what a wide question costs, and the supplied sources only
change where you start.**

### 10.4 What produced the value

- **Five agents converging on one negative.** Every cluster was asked independently
  whether anyone sells anything made this way. All five came back no. One agent
  reporting that would be weak; five reaching it from nickel, willow, hemp, biochar
  and the field record is the finding of the run.
- **Verifying the two load-bearing numbers in the orchestrator.** The EBC cadmium
  limit (1.5 g/t) and the Swedish area series were re-fetched and re-queried directly
  before writing — the EBC PDF read with `pdftotext`, the Jordbruksverket series
  pulled from the PxWeb API by hand. **Both checked out.** It cost two shell commands,
  and it means the two numbers the pages are built on are not agent-reported. Make it
  a rule: *whatever the pages' headline arithmetic rests on, fetch it yourself.*
- **Multiplying out published tables, four times.** The FAO chapter's nitrogen figure
  (200,000 m³ at 800 mg N/L is 160 t, not the stated 11 t) and its Heby irrigation
  rate (6,000 mm, not the stated 4,000–4,500) both fail. The EBC limit against
  phytoextraction wood fails by 11–99×. The Freiberg site's own 119/306-year figures
  *pass* — worth recording too. **Saying which tables survive is as useful as catching
  the ones that don't.**
- **Agents correcting the brief.** The brief asserted a flax project at Metaleurop, a
  Bordeaux location for a GREENLAND case study, and Harper Adams as a MISCOMAR
  partner. All three were wrong; all three came back marked wrong. §9.2 said to say so
  in writing when the supplied sources do not carry the claim. This run adds the
  mirror: **write the contract so agents can contradict the brief, and they will.**
  The `[UNSUPPORTED]` grade and the "say so explicitly" instruction are what did it.
- **Chasing the date, not the claim.** "Is it still running?" as a standing question
  turned a 2004 FAO chapter into a 2026 answer: Swedish energy-forest area 16,236 ha
  (1996) → 6,664 (2025), and `greenland-project.eu` now redirecting to an unrelated
  lifestyle blog. **A dead project website is a finding; record the redirect target.**
- **One agent solved a problem the orchestrator had given up on.** Pages 9–14 of the
  supplied PDF are images, and this machine has `pdftotext` but no `pdftoppm`. The
  orchestrator noted the gap and moved on; the biomass agent extracted the embedded
  JPEGs and read them, which is where the three GREENLAND case studies came from.
  **Put a blocked task in an agent's brief rather than dropping it.**

### 10.5 What this run could not reach

**HTTP 403, bot-gates or paywalls, not worked around:** MDPI (repeatedly); HAL and
hal.inrae.fr (Anubis); ResearchGate; ScienceDirect; Springer cookie handshakes;
core.ac.uk; `itrcweb.org` and DTIC; Cundy *et al.* 2016 full text at both Southampton
and Hasselt; Ernst 2005; Delplanque 2013; the LIFE-AGROMINE final report.

Four consequences sit on the pages at the point of use: the phytomanagement refocus
is cited from an abstract; the "48 full-scale sites (ITRC, 2007)" figure is recorded
as **untraced and not to be repeated**; one lab result contradicting the rest on where
cadmium goes during pyrolysis is unresolved; and the Enköping scheme's 2026 status is
**unconfirmed**.

That last one names a gap in this whole method. **There is no step for asking a human
being.** Three open questions in this run — whether Enköping still irrigates willow,
whether Högbytorp's leachate field survived, and whether Taranto ever published a
measurement — are single-email questions that no amount of searching will answer.
§6 now says so.

### 10.6 Additions to the checklist in §6

0. **A broad question with two supplied sources is not §9.** If the request is wide,
   go to §10: cluster the *question* and fan out, even with no corpus.
1. Cluster by where in the chain the question bites, not by topic.
2. Use `prompts/OPENWEB.md`. Keep the four standing questions; they are what make
   parallel dossiers comparable.
3. **Re-fetch the two or three numbers the pages will be built on, yourself, before
   writing.** Agent-reported arithmetic is fine for a dossier and not for a headline.
4. Ask every cluster the same negative question. Convergence from five directions is
   the strongest evidence a run of this shape can produce.
5. Put the blocked task in a brief rather than dropping it.
6. **Write down which single emails would close the open questions**, and say in the
   PR that nobody sent them.

---

## 11. Fifth run: a small advocacy website with a large PDF trail (Great Green Wall, 2026-11-27)

**Corpus:** thegreatgreenwall.org — 61 pages (about half of them French duplicates),
36 linked PDFs, 163 external links. **Result:** 6 new pages, a sixth row in the
README's verification table, 3 dossiers, and 6 proposed pages the agents talked me
out of. **Total cost about 0.8M tokens**, the cheapest run in this file.

This is the §8 case at one tenth the size, and it changes one thing about §8 and
confirms another. The change is that **below roughly a hundred pages, a website
needs no triage step of any kind** — not agents, not even an index pass. The
confirmation is that **the value was not in the website.** It was in the PDFs the
website links to, and in one document the site does not link to at all.

### 11.1 The site was 61 pages and almost none of it was evidence

Squarespace, so Phase 0 was the §2 route: `sitemap.xml` for the census, then one
fetch per URL. `scripts/harvest-site.js` (added this run) does it generically from a
sitemap — fetch, prefer `<main>`, strip to text, emit a per-page index plus
`links.tsv`, `external.tsv` and `pdfs.tsv`. 61 pages in about four minutes, zero
model tokens, no thin-page failures.

Then the boilerplate pass from §8.1 — lines appearing in more than ~15% of items —
removed 40 nav lines and left files small enough to read whole. I read the eleven
substantive English pages directly. **Phase 1 cost nothing at all**, not even the
~60k an index pass cost on fibershed.org's 564 items.

And the pages were worth very little. This is an advocacy site built around a
feature documentary: film, virtual reality, press kit, "make it famous", a pledge
form. Of the quantitative claims on the whole site, three mattered, and each was a
restatement of a figure from a PDF.

> **Rule.** Harvest an advocacy site for its link index and its restatements, not
> for its content. The campaign copy's only evidential value is as the *latest*
> version of a number whose earlier versions are in the documents.

### 11.2 `pdfs.tsv` was the corpus. Again.

§8 already says to mine the link index before searching the web. This run is the
clean demonstration: 36 linked PDFs, of which 15 English ones carried everything —
the UNCCD/GIZ 2020 status report (24,589 words), four Accelerator technical briefs
spanning 2021 to 2025, the HRMF Indicator Definition Guide, the Observatory brief
and the factsheet. `pdftotext -layout`, 15 files, about 80k words, zero model tokens.

The shape check matters here too and must be run **per file, not per corpus**: two
of the 15 came back with 0 and 50 words. Both are image-only. One is the site's own
"HRMF Indicators by pillar" document — the indicator list, published as an
unsearchable scan of workshop slides. No OCR tool was available on this machine, so
one table in the 2020 report (per-country revenue, published as a graphic) could not
be read at all. **Check for `tesseract` at the start of a run, not at the end.**

### 11.3 What produced the value: reading one organisation against itself

Every finding this run is built on came from UNCCD documents contradicting other
UNCCD documents. The SWEEP instruction "watch for numbers that move" earned its
place again, more than on fibershed.org:

- The headline restoration figure, in published order: **4 Mha → 17.8 Mha → "nearly
  20 million" → no figure at all → 1.66 Mha.** The 2025 brief dropping the
  programme-wide number entirely is as informative as any of the figures.
- An **arithmetic error inside one report**, found by making the components sum:
  17.8 Mha is used once as "another 17.8 on top of the 4" and once as the total
  including it. Only 4 + 1.8 + 12 = 17.8 balances.
- A **unit substitution**: the target is 250 million tonnes of *carbon*; the
  Observatory restates it as "250M tCO2e", a factor of 3.667. The 2020 report flags
  the mismatch itself and no later document carries the flag.
- A **headline that contradicts its own table three pages later**: "about a third of
  its 2030 targets" against 1.66%, 46% and 9.6%.
- A 2020 report **relabelled "the 2022 progress report"** while its figures stayed
  identical.

> **Rule, sharpened.** "Numbers that move" is not only about drift between editions.
> Also check **within** a single document: make every stated component sum to its
> stated total, and convert every unit. Two of the five findings above are internal
> to one report and would have survived any amount of cross-edition comparison.

### 11.4 Cost

| Phase | Model | Tokens |
| --- | --- | --- |
| Sitemap, harvest, boilerplate strip, 15 PDFs to text | none (scripts) | **0** |
| Triage of 61 pages | **none** — read the eleven that mattered | **0** |
| Orchestrator reading of the load-bearing PDFs | Opus | ~60k |
| Deep dives, 3 clusters | Sonnet ×3 | **~500k, estimated** (see below) |
| Verification, writing 6 pages, README, this section | Opus (orchestrator) | ~245k |
| **Total** | | **~0.8M** |

Against ~1.85M for fibershed.org and ~2.6M for the podcast run.

**Two of the three agents' token totals were lost, and that is a method failure
worth recording.** All three wrote complete dossiers; two were then killed by a
5-hour rate limit *at the hand-back*. Their work survived on disk — the dossiers
were complete, all eleven sections, and no agent needed resuming — but **a
subagent's measured token count arrives with its hand-back, so a failed hand-back
loses the measurement.** Only the one that returned cleanly is known: **188,214
tokens**. The ~500k above is that figure times three, and it is an estimate, flagged
as such, in a file whose whole point is that the numbers are measured.

Two things follow. First, **tell agents to write the dossier before doing anything
else they might not finish** — these three did, by luck of contract design, and it
saved the run. Second, if a run must be costed, check usage *before* the agents
return, not after.

Per-cluster cost held at the §3 rule of thumb (~200k) for the one that was measured.
The rule survives a third run.

### 11.5 Three agents, six pages refused

The agents argued against: gum arabic, shea, baobab, Sahelian firewood and charcoal,
TyCCAO as an organisation page, and Elementerre as an organisation page. Every
refusal was correct, and the reasoning was the same each time — *no quantity, or no
seller, or neither*. The FMNR agent also refused to let the wiki state "5 million
hectares" or "$20 per hectare" as fact, having traced the first to a 378-site visual
sample that counts any treed farmland as the practice, and the second to a figure
that means household labour rather than programme spend.

It also refused a person page for the practice's founder, correctly, against the
README's gate — and then said what would change that, which is the useful form of a
refusal.

**The strongest single instruction, again, was "contradict the brief in writing".**
It produced a correction within the hour: the Typha programme I had briefed as GIZ
is ADEME-coordinated and FFEM-funded. Had that gone unchecked it would have reached
a page.

### 11.6 The honest-answer problem, and how the wiki absorbed it

The user's question was "is there anything here that fits this wiki?" and the
materials answer was **almost nothing**: one unquantified board product, and a
USD 90 million revenue line that works out at USD 7 million a year across eleven
countries, from at most six of them.

A run that returns "no material" is not a failed run, but it needs somewhere to put
what it found. Two things made this one worth its cost:

1. **The accounting is the subject.** The wiki already had a spine page for soil
   claims (`Soil carbon verification`); it now has one for *area* claims.
2. **The verification table grew a row it could not have predicted.** Five rows all
   described someone checking something. The GGW has a dashboard, agreed definitions,
   partner sign-off and the word "validated", and no checking anywhere — so
   **report-based** had to be added. §8 found that one mark can occupy two rows;
   §10 found that a field can have no scheme at all; this run found that a programme
   can have the whole apparatus of a scheme and none of its function.

> **Rule.** Before concluding that a corpus has nothing for this wiki, ask whether
> it has something for the *verification* section. A programme with no material and
> bad accounting is still a page, and may be a better one.

### 11.7 Additions to the checklist in §6

0. **Count the corpus before choosing a pipeline.** Under ~100 pages, read the
   substantive ones yourself; spend nothing on triage, not even an index pass.
1. On any site, treat `pdfs.tsv` as the real corpus and the pages as a link index.
2. Run the thin-file check **per file**. Image-only PDFs report success and contain
   nothing. Check for an OCR tool at the start of the run.
3. Extend "numbers that move" **inside** each document: sum the stated components
   against the stated total, and convert every unit before quoting a figure.
4. Have agents write their dossier first. A hand-back can fail; the file survives.
5. Cost the run before the agents return.
6. If the answer is "no material", check the verification section before closing.
7. **If a dashboard, map or data portal is part of the subject, open it in a
   browser and read its DOM.** An empty fetch means script-rendered, not
   unreachable. See §11.10 — this was nearly the run's biggest miss.

### 11.8 What this run could not reach

- ~~**The GGW Observatory dashboard** (ggwobservatory.org) is script-rendered and came
  back empty to a plain fetch.~~ **Reached, same day, in a browser — see §11.10.**
  It produced the strongest evidence in the run, and it had been written off.
- **No OCR on this machine**, so Table 12 of the 2020 report — per-country
  income-generating revenue, the only breakdown of the USD 90M — stays unread.
- World Bank IEG pages, The New Humanitarian and several publishers returned 403.
  No user agent was spoofed. The IEG substance was recovered from the UNCCD's own
  2023 review, which quotes it at length — **a commissioned internal review can be a
  way round a paywalled external one.**
- Full texts of Zhu et al. (2025), Fassinou et al. (2024) and Turner et al. (2021):
  abstracts and press coverage only. The two Senegal studies are the only independent
  measurements of GGW sites that exist, so opening them is worth a dedicated attempt.
- Place and Binam (2013), the ICRAF report behind FMNR's "16–30% yield" claim: no
  retrievable copy, after two searches.
- The UNDP/GEF terminal evaluation of project 4055 (October 2018), which should say
  what the Senegalese Typha pilot actually produced.

### 11.9 Single-email questions (per §6 step 0a — nobody sent them)

- To the UNCCD Accelerator: *what was disbursed, in total, of the USD 19.6 billion
  pledged for 2021–2025?* The window closed and the only published figure is for 2021.
- To the UNCCD Accelerator: *is the 2030 carbon target 250 Mt of carbon or 250 Mt of
  CO2e?* The documents say both.
- To the PAGGW: *was the institutional audit requested in 2018 ever completed?*
- To Elementerre, Senegal: *how many square metres of Typha board have you made, and
  what does it cost?*

### 11.10 Script-rendered is not unreachable, and it cost fifteen minutes

**The single biggest mistake of this run, caught only because the user asked.**

Both the deep-dive agent and I recorded `ggwobservatory.org` as out of reach: a
plain fetch returns an empty body, because the site is a WordPress front end that
renders its content with JavaScript. It went into "could not reach" as the
highest-value unchased lead, and the pages were written from the PDFs alone.

The user then said to open it in the browser pane. Fifteen minutes later it had
produced the strongest evidence in the cluster — stronger than anything in 80,000
words of PDFs:

- The dashboard's three headline charts are **static SVGs uploaded in June 2024**,
  named `target-chart-*.svg`, with all text converted to vector outlines. They show
  the 2030 targets split between countries and **contain no achieved data at all**,
  under a heading that says "Targets and achieved results".
- The "Core Indicator Targets by 2030" panel defines indicator 2 as "**Tonnes of
  Co2EQ sequestered — 250M**", which turns §11.3's documentary inference about the
  carbon unit into a quotation from the official dashboard.
- Expanding the per-country accordions gives 392 base/target/actual rows, of which
  **33 fail an obvious sanity test**. One indicator — "Proportion (%) of women-led
  initiatives" — carries 107.298, 3,108.01, 13,692 and 60,581 in four different
  countries.
- Summing every land sub-indicator gives **483,222 ha**, against the 1.66 Mha the
  August 2026 report publishes from the same platform.
- The **Methodology page has never been written**: 424 characters in the future
  tense under two empty headings.

> **Rule.** "The fetch came back empty" means the page is script-rendered, not that
> it is unreachable. **When a dashboard, map or data portal is itself the subject of
> the question, open it in a browser.** Budget fifteen minutes; this run would have
> published a weaker set of pages without it.

Three technique notes worth keeping:

1. **Read the DOM, not the screenshots.** One `javascript_exec` over
   `document.querySelectorAll('tr')` pulled all 392 indicator rows in a single call.
   Screenshotting the same content would have taken dozens of images and far more
   tokens. Use screenshots only to *confirm* that what the DOM says is what a reader
   sees — which is how the unrounded `607.9069999999999` was verified.
2. **Check whether the charts are real.** Listing `document.querySelectorAll('img')`
   took one call and revealed that the headline charts are static files whose
   filenames say "target". A chart library would have exposed its data instead;
   either way, ask what the chart *is* before reading numbers off it.
3. **Attribute rows to their country by walking up the DOM**, not by document order.
   A first pass using nearest-preceding-text left three rows unattributed and could
   have mislabelled others; a second pass walking `parentElement.previousElementSibling`
   gave clean attribution, and the two agreed. **Two independent extractions of the
   same table is cheap insurance when the numbers are going on a page.**

---

## 12. Sixth run: a brand's list of materials (Stella McCartney, 2026-11-29)

**Corpus:** one URL — a fashion brand's sustainability page listing about thirty
"materials and innovation" — plus the 38 pages it links, two annual reports, and, from
the user, one worked example (Ponda BioPuff) with a question attached. **Result:** 6
new material pages, 1 brand page, 1 scheme page, 7 edits to existing pages, 6
dossiers, a new agent contract, and one premise in the request corrected (the
material is not reed). The user's example was the method: *the brand and the maker did
not give the composition; a trade catalogue did, and it changed the story without
ending it.*

This is a §10 shape (broad question, fan-out by family) fed by a §11 harvest (a small
site, mined for its link index and its PDFs). What is new is what the unit of work is:
**not a topic, a programme or a corpus, but a list of claims made by a buyer, each of
which has a maker, a certifier and a status that the buyer's page does not carry.**

### 12.1 Harvest the list, then the annual report — both for nothing

`scripts/harvest-site.js` takes a sitemap. There was none for a hand-picked set of 39
URLs, so a throwaway `<urlset>` of `<loc>` lines was built from the page's own links
(extracted from the live DOM in the browser pane, because the page is script-rendered)
and fed to the same script. 39 pages, 4,496 links, 5 PDFs, zero model tokens. Plain
`curl` with **no custom user agent** returned HTTP 200 on the brand site and on every
maker and charity page used; no site that returned 200 needed anything else.

**Shape check, per file:** every page came back at about 2,300 words, because the
site has no `<main>` element and the whole navigation was captured. After the §8.1
boilerplate pass (`scripts/strip-boilerplate.js`, new, lines repeated across >15% of
files) the pages fell to 240–900 words each. Without the pass an agent would have read
the same 2,000 words of menu 38 times.

### 12.2 The brand's own annual report is the audit instrument

The 57,000-word *Sustainability Statement 2025* was `pdftotext`-ed **twice**: with
`-layout` (multi-column, jumbled) and without (readable). A dozen greps — for the
material names, for "regenerative", for "target" — produced the facts that the pages
on the brand's own site contradict:

- the SÖKTAŞ regenerative-cotton project **"has now been completed"** (the brand page
  still reads as live);
- **23.8% of 2025 cotton was still conventional** (4,693 of 19,727 kg) against a
  pledge to have none;
- **polyurethane is the second most-used material by weight**;
- Mylo, discontinued in 2023, is **listed as a current mitigation action**;
- seaweed fibre is listed as a **negative actual impact** — two pages away from the
  brand page saying it "improves the health of our ecosystems".

None of this needed an agent. It is §11.3's rule again: **read one organisation
against itself.** A company's marketing page is the latest version of claims whose
earlier and later versions are in its own reports.

### 12.3 The standing question: composition by mass, three sources

`prompts/BRAND-MATERIALS.md` (adapted from `OPENWEB.md`) replaced the phytoremediation
yield questions with six, and the first did the work: *what is it made of, by mass,
according to (a) the brand, (b) the maker and (c) an independent catalogue, patent,
certifier or LCA — and report every disagreement.* The answer, across five clusters,
was **that nobody publishes it.** Where it surfaced it came from a patent
(apple: "at least 35% polymer"), a university LCA (apple: 39/24/26% fruit, over half
fossil polymer), a retailer (grape: 78/22), a trade catalogue (BioPuff: 60/40) or a
patent example worked through (MIRUM: ~50% rubber, ~35% cork). **The pattern — a
bio-based fraction in a fossil matrix — was visible only because the same question
was put to every material.**

Corollary: a catalogue listing with a "request a sample" button routed to the maker is
**first-party content in an independent venue**. The page says so.

### 12.4 Costs (measured)

| Phase | Model | Tokens |
| --- | --- | --- |
| Harvest, boilerplate strip, 2 PDFs to text | none (scripts) | **0** |
| Ponda BioPuff research (about 15 fetches, 9 searches), Statement 2025 audit | Opus (orchestrator) | — |
| **Five parallel deep dives** | Sonnet ×5 | **1,068,553** (176,612 · 191,844 · 213,633 · 237,744 · 248,720) |
| Verifying load-bearing sources myself | Opus (shell, 4 fetches) | ~0 |
| Reading 5 dossiers selectively (32,690 words on disk), writing 8 pages and 7 edits | Opus (orchestrator) | — |
| **Session context at the end** | | **388,181** |
| **Plan limit, 5-hour window** | | **3% → 43%** |
| **Plan limit, weekly** | | **0% → 8%** |

Per-agent tool calls: 61, 67, 68, 91, 107 — and again **call count did not predict
value** (the cheapest agent, plant fibres, found the Catanduanes/Tboli correction; the
dearest, fungal leathers, found the Mylo S-1 quotation). The §3 rule of thumb of about
200k tokens per cluster held for a **fourth** run (mean 214k).

**The 25-fetch cap in the contract was not obeyed**: two agents reported about 40
external calls each, mostly 403s and retries. A cap stated in a brief is a wish.
Next time, say *"stop after two failed fetches to the same host; do not retry with a
different tool"* — that is what the overrun actually was.

### 12.5 What produced the value

- **The user's example, taken seriously.** The request was a single case — BioPuff —
  and a method for judging it. Doing that one by hand first (three sources for
  composition; the maker's partners for the harvest) is what produced the contract
  every agent then used. **Do the worked example yourself before briefing anyone.**
- **Correcting the premise in writing, from the first source.** "Reed" was
  *Typha latifolia*; the fibre was the seed head, not the stem; so the nitrogen-timing
  finding from the reed work did not transfer, and the page says why instead of
  answering "yes, probably". Five agents corrected **at least six more premises in my own
  brief** — a wrong region (Bananatex is Catanduanes, not Tboli Mindanao), a wrong
  fibre ("cellulose" seaweed; it is alginate), a wrong product (no PHA eyewear is
  documented), a wrong developer (Frumat, not Mabel), a wrong maker (YATAY is a
  polyurethane company's trademark, not a mycelium start-up), a wrong cause (the
  polyester/PU history belongs to Piñatex, not Piñayarn). **Briefs written from memory
  about a field full of start-ups are wrong about a third of the time. Mark them
  "from memory, verify" and let agents contradict.**
- **Re-opening an agent's headline source.** The SÖKTAŞ paper's open-access abstract
  took one call and corrected the dossier: the 15–30 cm layer's loss is
  **non-significant**, not "lost carbon", and there were four sampling dates, not
  three. The agent's summary was right on direction and wrong on strength, in the
  direction of the finding it liked. Same lesson as §4: a reported finding is a lead.
- **Letting the verdicts be mostly "no".** The agents recommended a page for six of
  about 38 materials (SÖKTAŞ, regenagri, Bananatex, Raffia, Mylo, Kelsun) and one
  comparative page for a seventh group (plant-waste leathers); I wrote all but Raffia,
  which stayed a table row because every claim on it was unsupported. Refusals were
  correct again and are recorded in the brand page's table, which is where a "no"
  belongs.
- **One question asked of every material: is it still on sale, with a dated source?**
  It surfaced Mylo (discontinued 2023, "no longer operating" 2026), Kelsun (maker in
  Chapter 11, June 2026), SÖKTAŞ (project completed), the BioPuff Cradle to Cradle
  listing (404; snippet says valid to November 2024). The brand page carries none of it.

### 12.6 What to do differently

- **Brief for the arithmetic, not only the sources.** The best findings were
  arithmetic: 21.4 vs 22.5 t CO2e/ha (BioPuff's headline is the rewetting credit);
  more than half fossil polymer in all three apple grades; a −4.16 kg CO2e/kg figure
  larger than carbon can hold; 13× not "24×"; 85% + 15% already summing to 100% before
  a polyurethane finish. Each took one line. The contract's "multiply out" rule
  produced them; the brief should name the units to convert.
- **Do not let agents paraphrase PDFs.** Two agents had to reassemble the
  multi-column Statement by hand and both flagged that their quotations need
  re-checking. Give agents the `-layout`-free extraction as well.
- **Ask a question about 'the brand's current documents' early.** The Mylo finding
  (still listed in 2025–26) came from one grep that a brief should have asked for.
- **Do not spend an agent on a recycled-materials row.** Recycled nylon, cashmere and
  metals were not researched, correctly: the wiki's test is whether it gives
  something back.

### 12.7 What this run could not reach

HTTP 403, not worked round: **PeerJ** (the SÖKTAŞ paper's own page and review
history — Europe PMC's open-access copy was used instead); **SEC EDGAR** for Bolt
Threads' S-1 (the quotation about Mylo is from an agent's reading); the Keel Labs
bankruptcy docket; the Soils for Life case study of the NATIVA farm (the likeliest
source of real soil data on a wool farm in the cluster); Textile Exchange, UNECE,
Farm Weekly and several trade publications; the Cradle to Cradle registry (404).
Several corporate-status facts (Bolt's delisting, Spiber's restructuring) rest on
search-result summaries and are marked so on the pages. **Not researched**: recycled
fibres, metals, paper and packaging, organic cotton and wool beyond NATIVA.

### 12.8 Single-email questions (per §6 step 0a — nobody sent them)

- **Ponda:** the blend; yield per hectare of fibre; target harvest window; whether the
  Cradle to Cradle certificate is current.
- **SÖKTAŞ:** whether regenerative farming continues, and on how many hectares.
- **Keel Labs' trustee:** which kelp, from where.
- **Stella McCartney:** how many kilograms or metres of each innovative material were
  bought in 2025.

### 12.9 Additions to the checklist in §6

0. A brand's list of materials → this section. Do the worked example by hand first.
1. Build a URL-list "sitemap" and reuse `harvest-site.js`; strip boilerplate; check
   words per file.
2. Extract the brand's annual report twice (with and without `-layout`) and **grep it
   against its own marketing page**: completed projects, targets missed, discontinued
   products still listed.
3. Ask every material: composition by mass from three sources; still on sale, dated.
4. Re-open each dossier's headline source yourself (abstract is enough) before the
   page leans on it.
5. Write a brand page whose table is the audit; refusals belong there, not in pages.

---

## 13. Seventh run: a trade catalogue of 3,000 materials (MaterialDistrict, 2026-11-29)

**Corpus:** materialdistrict.com, a maker-supplied catalogue of about 3,018 materials. The request:
*products actually on the market, best case with published numbers; skip thesis projects and one-offs.*
Scope agreed: the Regenerative channel plus adjacent channels. **Result:** 3 new material pages
(Hempcrete, Cork, Bamboo — two of them filling README wanted links), 1 README verification
paragraph, 4 dossiers, a harvester, a new agent contract, and a triage record for 840 entries. **A second
round on the same branch, after the plan window reset, ran the two held deep dives:** 4 further pages
(Nabasco facade panels, Lupine fibreboard, Enhanced weathering, BESE elements — the third filling a README wanted
link), a dated correction to *Biochar concrete*, a note on *Reed - Phragmites*, and 2 more dossiers.

This is a §8 corpus (a website) with a §12 question (a list of claims whose evidence is with the makers),
and what it adds is the case where **the list is too big to read and its own tags do not measure the thing
you want.** Both halves of that sentence cost something to find out.

### 13.1 Census before scope — the plan's estimate was off by 3×

The plan estimated 150–300 entries for "Regenerative plus a few adjacent channels". The union was **840**:

| Channel (slug) | Entries |
| --- | --- |
| `regenerative` | 21 |
| `living-materials` | 45 |
| `net-zero-carbon` | 49 |
| `bio-based-living-materials` (the tab labelled "Bio-based materials") | **791** |

The first three are curated by the catalogue; the fourth is a bulk class (26% of the whole database). I had
offered "Bio-based" to the user as an adjacent channel without knowing its size. **Run the census — page
counts only, about 80 requests — before proposing scope, and put the counts in front of the user.** The
plan's own gate ("if the union exceeds ~300, narrow") fired, and was overridden because harvest costs no
tokens and a ranked read was cheap; that was right this time, and should have been said to the user
rather than discovered afterwards.

### 13.2 Phase 0 — what the site does

- **Server-rendered Next.js**, plain `curl` with no custom user agent returns 200. Pagination is
  `?channel=<slug>&page=N` and **ends in HTTP 404**, not an empty page. `/wp-json` returns 403; the sitemap
  (`/sitemap-materials.xml`, 3,018 URLs) is open.
- **Channel slugs are not the tab labels.** Click the tabs and read `location.search`.
- **Every detail page has schema.org JSON-LD** (name, brand, SKU, description, ~15 properties) plus a byline
  `by <maker> · <country> · <SKU> · Published <date>`. About 5,000 characters of text each.
- **The catalogue's structured properties are qualitative** (Light, Good, Moderate); only "Recycled content"
  carries a range. "Published numbers" has to come from the prose and the maker.
- **No link to the maker anywhere, and "Get in touch" is login-gated**, on material and brand pages. "On the
  market" cannot be read from the catalogue. It needs a search per candidate.
- **The "Published" date is when the page was created, not when the product launched.** 428 of 840 entries
  are dated 2019 or earlier.
- **Rate limit.** At ~0.8 requests a second the site began returning HTTP 429 after about 500 requests. The
  harvester (`scripts/harvest-materialdistrict.js`) now sleeps 1.8 s, honours `Retry-After`, **aborts after four
  consecutive 429s** rather than retrying, and resumes from the pages already on disk. The second run made 573
  further requests without a 429. A resume path is not optional on a 25-minute harvest.

### 13.3 Phase 1 — two filters, because "is it a product" and "does it fit" are different questions

No triage agents (§8.2). The harvester scored each page by script: unit tokens, certificate tokens, a legal
suffix on the maker's name, commercial words, minus one-off words. **That score ranks "is this a product"
and says nothing about the wiki's test.** Moso bamboo, Forbo linoleum and a chipboard topped it; the bulk of
the top 134 were renewable, not regenerative. The filter that surfaced the wiki's candidates was a second,
separate one — **regenerative-claim language in the page text**:

```
regenerat | restor(e|ing|ation) | rewet | paludicult | wetland | \bpeat | biodivers | habitat | carbon[- ]negative |
carbon[- ]storing | carbon[- ]positive | sequester | agroforest | reforest | \bsoil | ecosystem | nature[- ]positive |
climate[- ]positive | net[- ]positive | rainforest | invasive | marsh | \breef | nutrient | pollinator |
living material | compost
```

Rows in a curated channel, or with two or more of those terms, were read in full (127 further); rows with
exactly one term were read at 60–90 characters (77). Coverage: **338 of 840 read; 502 not read — every one with
no such term, a score of 7 or below, and in no curated channel.** If a regenerative product uses unusual
vocabulary, this pass missed it. That is recorded in `dossiers/md-triage.md` and is the honest cost of reading
about 48 KB of index (roughly 12k tokens, estimated from characters) instead of about 840 × 1.2k.

**Scripted flags annotate and sort; they never drop a row.** The pilot showed why: "thesis/prototype/concept"
fired on 4 of 21 entries, and "brand profile exists" fired on all of them because every maker, including
individuals, has one. The signals that separated one-offs were read, not counted: a maker that is a person,
studio or project; description tense ("explores", "is investigating" against "is manufactured").

### 13.4 Phase 2 — market and numbers cards, from search summaries

Sixteen standard searches, one per uncertain maker (the established ones — Amorim, Moso — were left to the
agents). Each gave a Market grade (SOLD / PILOT / UNKNOWN / GONE) and a Numbers grade (THIRD-PARTY /
FIRST-PARTY / PROSE-ONLY / NONE) from search-result summaries. **These were leads, not facts, and every agent
contradicted some of them.** One company could not be found at all (FC-i); one chestnut supplier was not
confirmed. Habitat products (Urban Reef, Respyre, BESE) were PILOT or unevidenced and were not sent for deep
dives.

### 13.5 Phase 3 — two agents, and why only two

| Agent | Materials | Tokens | Tool calls | Wall time |
| --- | --- | --- | --- | --- |
| Hemp, straw and flax (8 materials; ISOHEMP the anchor) | 8 | **316,227** | 90 | 13.0 min |
| Cork and bamboo (two crops, 7 materials researched) | 7 | **306,377** | 79 | 13.4 min |
| **Total** | | **622,604** | | |

Both exceed the §3 rule of **~200k per cluster** by half. Each had **seven or eight materials and several PDFs**; the
rule was set on clusters of four or five. **Cap a catalogue agent at about five materials, or accept ~300k.**

**Only two of four planned agents were launched.** The 5-hour plan window stood at 56% when they were ready.
Earlier runs (§12.4) spent about 40 points of it on five agents, and a rate-limit kill at hand-back loses the
measurement (§11.4). The two held briefs — habitat and mineral claims (BESE reef elements, GreenSand olivine,
EcoLocked biochar admixture) and managed-land boards (reed, willow, lupine, seagrass, verge grass) — have
cards in `dossiers/md-cards.md` and are ready to run. **Check the plan window before launching, and size the
fan-out to it.**

**The two held agents were run later the same day**, after the window reset. Waiting was a background
`sleep 3900` (`run_in_background`), which re-woke the session; usage read 1% on return. Briefs were written to the
scratchpad before waiting (`assign-mineral.md`, `assign-managed-land.md`: materials in priority order, the first
few as the real budget, the rest capped at a few fetches) and are folded into the dossiers.

| Agent | Materials | Tokens | Tool calls | Wall time |
| --- | --- | --- | --- | --- |
| Managed-land boards (Nabasco, lupine, SeaWood, Reduco, voorBIJ, PHEE, chestnut) | 7 | **239,451** | 69 | 10.1 min |
| Mineral and habitat (GreenSand/Xiriton, BESE, EcoLocked/OurCarbon) | 6 | **317,238** | 89 | 13.0 min |
| **Total, second round** | | **556,689** | | |
| **Total, all four agents** | | **1,179,293** | | |

The narrower briefs did not cut the cost: the mineral agent had three families and spent more than either first-round
agent, because the primary documents were large (a 22,600-word Deltares report, two EPDs, a protocol). Both agents
**overran the stated fetch cap** (45 and 50): most of the overrun was PDFs pulled from the maker's own CDN, which is
where the evidence was. §12.4's finding recurs: a numeric cap is not obeyed when the next fetch is a primary
document. **Budget by materials per agent and by tokens at hand-back, not by fetches.**

### 13.6 Costs (measured)

| Phase | Model | Tokens |
| --- | --- | --- |
| Census, 840 detail pages, annotate, shape check, two runs | scripts | **0** (~25 min wall clock) |
| Reading ~48 KB of index; 16 searches; verification; writing 3 pages, README, dossiers | Opus (orchestrator) | not separable — see context |
| **Two deep dives** | Sonnet ×2 | **622,604** |
| **Session context** when the agents launched | | 267,944 |
| after both dossiers and the first verification | | 323,610 |
| after writing the pages | | 380,051 |
| **Plan limit, 5-hour window** | | 56% when the agents were launched → 76% when they returned → **79% after writing** |
| **Plan limit, weekly** | | 10% → 13% |
| **Second round: two held deep dives** | Sonnet ×2 | **556,689** |
| Session context at relaunch / after the pages and README edits | | 117,996 → 212,796 |
| **Plan limit, 5-hour window, second round** | | 82% before the reset; **1%** when the agents launched; **20%** after both returned, four pages were verified and written (the reading when they returned was not taken) |
| **Plan limit, weekly, second round** | | 14% → 17% |

The session's starting plan-limit reading was not taken; the figures above begin at the point the agents
launched. **Record `get_usage` at the very start of a run** (§9.6) — this run missed it, as §11.4 did.

### 13.7 What produced the value

- **Reading the product's own audit instrument, as §12.2 read the brand's report.** For a building product that
  is the **EPD**. The run's three strongest findings came from the module tables:
  - ISOHEMP's block: A1–A3 −17.38, standing in the building −11.45, cradle to grave **+64.42** kg CO₂e per m²
    (modules sum; checked against the text).
  - Moso X-treme cladding: A1–A3 −5.50, all modules **+17.9**.
  - Amorim's insulation board: **4,554 kg of carbon in 115 kg of product** — 40 kg of carbon per kg of cork,
    and a verified declaration. Pure carbon holds 3.67 kg CO₂ per kg.
  Method: sum the modules; check biogenic carbon against the mass ceiling; check which modules carry the
  credit. **A verifier confirms compliance with the standard, not that the number is physically possible.**
- **Making the same distinction twice.** In every case the verified artefact was the product or the
  calculation, and the land had no mark — another confirmation of the README's "certificate on the material,
  not on the land", this time with the maker's approval body saying so in writing.
- **"Contradict the brief" paid again.** The hemp agent returned nine corrections, the cork and bamboo agent
  seven. Among them: the catalogue gives ISOHEMP's country wrongly; one of the two EPDs I had briefed as a
  pair **had expired in September**; a datasheet URL from my own cards was a 404; a headline
  carbon figure attributed to a start-up (118.8 kg CO₂e per m³) was in none of its documents.
- **Re-checking the headline numbers myself** (§10.6): the three EPD figures above and the cork board's
  4,554 kg C were each located in the PDFs' text; Bugalho 2011's title and abstract re-opened. One check
  **did not reproduce**: summing the X-treme EPD's single-line values gives 11.0, not the printed 17.9,
  because the table prints two rows of values in its layout. The printed total, the agent's sum and the
  fossil + biogenic + land-use split (15.8 + 2.08 + 0.003) agree; the page says "as printed".
- **Second round, same method.** The headline numbers behind the four new pages were each located in the primary
  document by the orchestrator before any page leaned on them:
  - Nabasco 8012 Reed EPD: composition 11.5 / 48.1 / 31.4 / 8.9, biobased 24.3%, A1–A3 +10.5, A–C +17.4, A–D +15.9,
    and a biogenic row that nets to 0.00 (−4.60 + 0.751 + 3.08 + 0.77). The Efectis report: B-s1,d0 for **one 8 mm
    8012 Fire tile**, "not type approval". The EPD and the fire report are for 8012; **the catalogue entry is for
    8040, which has no published data** (the maker's own deck lists certifying it as a post-2026 target).
  - GreenSand: EPD total −205 kg CO₂e/t with the module values summing; the Deltares trial's 6.0–8.5% dissolved in two
    years and its statement that the alkalinity and inorganic-carbon measurements "were not used"; 8,659 t and 91,930 t
    on the maker's own page. **The maker's documents give 94, 269, 532 and about 937 kg CO₂ per tonne for the same
    rock** — a spread bigger than any error, and the finding. The EIT page's "853,000 t captured" is a 50-year model
    for a hypothetical city-wide roll-out (reconciled by the agent; I found five of its six inputs in the report).
  - Lupine: the Icelandic state mapping gives 299 km² (314 on the earlier map, the difference one 68 km² reclamation
    area re-mapped at about 26); the "30,000 t a year" abstract is therefore about 1 t/ha. BESE: the Florida half-life
    (4.4–6.7 years) and the cost ratio (USD 9.18 against 2.43) located in the paper.
  - **Not re-checked:** the ONCRA protocol (read by the agent), the Witte 2024 Wadden Sea paper, the BACI design
    details of Nitsch 2021, the EIT news item itself, and every maker-page fact marked "as read by a research agent".
- **Contradicting the brief again:** the managed-land agent returned eight corrections (Nabasco 8040 is not the product
  with the numbers; the Matís lupine paper is about food packaging; Reduco's later feedstock is aubergine stalks and its
  production is on hold; the catalogue's "biological resins" in PHEE is 62% resin by mass), the mineral agent seven
  (the catalogue's "Xiriton with olivine" is a claim the maker no longer makes; "1.25 kg per kg" is the pure-forsterite
  ceiling; BESE's "50+ projects a year" is about 66 by the maker's count). Two existing pages were corrected from
  these (*Biochar concrete*: a commercial biochar admixture supplier does exist; *Reed - Phragmites*: the summer-cut
  argument may not apply to chopped filler).
- **Refusals.** Of the 15 entries sent to agents, three families became pages and the rest table rows. Mycelium
  products (Ecovative, MOGU, Mykor and more) were deliberately not researched: the wiki already has the
  finding, and a catalogue pass adds vendors, not evidence.

### 13.8 What to do differently

1. **Census first, scope second, and show the user the numbers** (§13.1).
2. **Two axes, not one.** Rank on "is it a product"; select on "does its own page claim something the wiki
   tests". Put both term lists in the harvester, not in the session.
3. **Plan the fan-out against the plan window**, and cap materials per agent at about five.
4. **The cards were leads.** Give agents the cards but tell them in the brief, as this run did, that they are
   unopened search summaries. It worked; keep it.
5. **Do not read table rows from a two-column `-layout` extraction by eye.** The X-treme table prints two rows
   per indicator; the unflowed extraction and an internal sum (fossil + biogenic + land-use = total) settled it.
6. **Take the plan-limit reading before the first request.**

### 13.9 What this run could not reach

- Paper hosts that refused automated fetches (HTTP 403, not worked around): MDPI, DOAJ, Springer, PMC,
  Dezeen, a university repository. The hempcrete-carbon literature (Arehart 2020 and three more) is therefore
  summaries only, and the Cork page's three tree-physiology papers are abstract-level.
- The EPD Hub and FSC registries (JavaScript front ends; not tried); the b-epd.be record for the expired EPD.
- One Moso EPD (side-pressed boards) is an image-only PDF; no OCR tool on this machine, again (§11.2).
- `hempstatic.com` redirects to another domain (not followed); an istraw handbook URL is a 404.
- **Not researched, by choice or budget:** Urban Reef, Respyre and Leafy (pilots), mycelium products, Forbo's "CO₂
  neutral" linoleum, Troldtekt. *(Habitat and mineral claims and the managed-land boards were run in the second round.)*
- **Second round, not reached:** the ONCRA registry entries (JavaScript-rendered; number of credits issued and
  sold unknown); the full GreenSand EPD (only the short report); MDPI (403), milieudatabase.nl (404 twice), the
  Temmink and Nauta BESE papers (not found or not read); vanvlietkastanjehout.nl (TLS certificate for another host,
  so the company is unconfirmed); Rabobank (403); Zenodo full text (restricted); the Posidonia guidelines
  (POSBEMED), opened by neither agent.

### 13.10 Single-email questions (per §6 step 0a — nobody sent them)

- **Amorim Cork Insulation:** ~~does HUB-0281 really declare 4,554 kg of carbon in 115 kg of board?~~
  Answered from the document itself (§14): corrected to 51.29 kg C in December 2023. The question is now why
  the −2,040 kg CO₂e credit survived that correction.
- **IsoHemp:** hectares and farm count behind 1.25 million blocks; any farm-side certificate; the basis (mass
  or volume) of the datasheet's 80/9/11.
- **Moso:** which provinces and which forest owners supply X-treme; whether any is under a forest-management
  certificate.
- **GreenSand / ONCRA:** for the tram-line project, how many credits were issued, how many sold, and what weathering
  fraction and horizon sit behind the 843 t figure?
- **BESE:** composition by mass of types 1, 2 and 3, and which marine biodegradation test each passed.
- **Nabasco:** composition, binder and EPD status of 8040; reed season, site and tonnage.
- **Efnasmiðjan / Matís:** is the 30,000 t fresh or dry, over which area; any board property data.
- **BlueBlocks (SeaWood), Reduco, Waardewenders, PHEE:** the remaining questions in `dossiers/md-managed-land.md` §11.

### 13.11 Additions to the checklist in §6

0. A catalogue or marketplace too large to read → this section. **Run the census and report counts before
   choosing scope.**
1. Harvest with a resume path, a polite delay, and an abort on repeated 429s. Check channel slugs against
   `location.search`, not the tab labels.
2. Triage with two separate filters: product-ness (scripted score) and fit (the wiki's own test, as claim
   language in the page). Write down what was not read and why.
3. For building products, **the EPD is the audit instrument**: sum the modules, compare biogenic carbon to
   mass (ceiling 3.67 kg CO₂ per kg of carbon), and say which modules carry the credit.
4. Size the fan-out to the plan window; about five materials per agent.
5. Record `get_usage` before the first request.
6. **Waiting out a plan window costs nothing:** write the agent briefs to disk, run a background `sleep` to just past
   the reset, and re-take `get_usage` before launching. Budget agents by materials, not by a fetch cap (§13.5).
7. **Say what a catalogue entry is of.** Check that the primary documents cover the very grade or variant the
   catalogue lists (Nabasco 8012 against 8040; Xiriton with and without olivine) before writing a page from them.

---

## 14. Eighth run: a reader's correction, two supplied PDFs (cork EPD, 2026-11-29)

**Corpus and shape.** No corpus. The user challenged one number on `Materials/Cork.md` — "4,554 kg C" in Amorim's
insulation-board EPD — and supplied two PDFs: the EPD as they had downloaded it, and the iTeh preview of
EN 16449:2014. They also linked a One Click LCA help article. Same shape as §9: few sources, no subagent
fan-out, the orchestrator reads everything itself.

### 14.1 What happened

- The user's copy says "last updated 20 December 2023" and prints **51.29 kg C**. The copy §13 read (CLF
  British Columbia's mirror) says "last updated date 13 February 2023" and prints **4554**. Both were
  re-extracted with `pdftotext -layout` and grepped; every GWP row is identical between them.
- So §13 read its copy correctly and still got it wrong: it called a superseded figure "physically
  impossible" and a "data error until Amorim says otherwise", and the page carried that for a day. The
  re-check in §13.7 located the number in the PDF's text, which proved it was printed, not that it was current.
- 51.29 is EN 16449 §5 formula 1 with its defaults: 0.5 × 115 kg ÷ (1 + 12/100) = 51.3 kg C ≈ 188 kg CO₂. The
  standard counts the product's own volume, density and moisture; there is no term for the standing tree.
- The real problem survived the correction: A1–A3 GWP-total is still −2,040, about 11 times the 188 kg CO₂ the
  board holds. A1 biogenic −4,720, A3 +2,590, C3/C4 near zero, A1–C4 biogenic sum ≈ −2,160 instead of ~0. The
  likely route — all incoming biomass credited in A1, part burned for steam in A3, 2,080 kg "components for
  re-use" leaving A3 without its carbon booked out — is an inference, labelled so on the page.

### 14.2 Costs (measured)

| Item | Tokens |
| --- | --- |
| Web-fetch agent: One Click LCA article + iTeh catalogue page | 14,578 |
| Web-fetch agent: CLF PDF (returned compressed streams, unreadable; the harness kept the bytes, `pdftotext` read them) | 36,946 |
| Session context after the answer, the page rewrite, the dossier and methodology edits | ~142,000 |
| Plan limit, 5-hour window, at the point of writing this section | 6% (start not taken — again) |

The two supplied PDFs cost nothing beyond reading their text (~700 lines). The iTeh catalogue page had no
standard text; the downloaded preview held all of §4–5 and Annex A, which was enough.

### 14.3 What produced the value

- **The user's own copy of the document.** It was the only source that carried the update date. Neither the
  research agent nor the orchestrator in §13 looked for a later version, and the EPD Hub registry was never opened.
- **The supplied standard.** Two pages of EN 16449 settled the "is it the tree?" question outright.
- **Not the vendor article.** One Click LCA's help page explains the formula for wood and says "manufacturing
  waste is excluded", but says nothing about cork, the −1/+1 balance, or co-products.

### 14.4 What to do differently

1. **Read the cover date before calling a number wrong**, and on a third-party mirror assume a later version may
   exist. Now §6 step 7a.
2. **Run both EPD checks, not one**: biogenic content against EN 16449 *and* the biogenic modules against a zero
   balance. §13 ran only the first, so when the content was fixed, the remaining inconsistency had not been written down.
3. **When the web-fetch agent returns compressed PDF streams, read the harness-saved file with `pdftotext`**
   rather than re-fetching. It took one command.

### 14.5 What this run could not reach

- EN 15804+A2 itself (not opened). The page says the balancing rule is the author's reading of it.
- The EPD Hub registry record for HUB-0281 (not tried), so it is unknown whether a third version exists, or
  what the December 2023 update's change log says.
- Why −2,040 survived the correction. A single email to Amorim (§13.10, reworded).

---

## 15. Ninth run: one supplied paper the wiki already cited (cork oak savanna, 2026-12-10)

**Corpus and shape.** No corpus. The user supplied one PDF from their own library: Bugalho *et al.* 2011,
"Mediterranean cork oak savannas require human use to sustain biodiversity and ecosystem services" (9 pages),
and asked whether anything in it should be added. §9 shape: the orchestrator reads it; one web-fetch agent for
one cited paper. **Result:** 0 new pages, 2 pages extended (Cork, Woody plant encroachment), 1 correction on
Cork, 1 stale README line fixed, 1 dossier (`cork-savanna.md`), 1 addendum (`md-cork-bamboo.md`).

### 15.1 What happened

- **The paper was already source 1 on `Materials/Cork.md`.** The MaterialDistrict run (§13) had used it through
  a research agent, with only the title and abstract re-opened by the orchestrator. A grep of the wiki for the
  title found this in one command, and it changed the job from "what is new here" to "what did the agent's
  summary miss".
- **The agent's summary had been accurate and thin.** It carried the headline claims and the figures. It dropped
  three things that matter for this wiki: the five-site table is sourced to "personal knowledge of the authors";
  the review's own Figure 5 says abandoned savanna holds *more* carbon (the case for use is biodiversity and fire,
  not carbon stock); and the review's argument is about use *intensity* (overuse in North Africa and under per-head
  livestock subsidies in Europe), not use as such.
- **Tracing one citation found a drift.** Bugalho cites Pereira *et al.* 2007 for "a cork oak savanna with an
  average tree cover of 30% may sequester up to 140 g C m⁻² yr⁻¹", which it puts close to old-growth forest. The
  cited site is mixed holm oak and cork oak, 35 trees/ha, 21% crown cover; 140 is the best of four years (range
  −28 to −140), and the authors call it *less* productive than comparable savannas. The same paper also
  contradicted the page's "one eddy-covariance record": it is a second, peer-reviewed one.

### 15.2 Costs (measured)

| Item | Tokens |
| --- | --- |
| Supplied PDF → `pdftotext -layout` (782 lines) | 0 model tokens to extract; read in full in context |
| Web-fetch agent: Pereira 2007 abstract page + PDF (PDF came back as compressed streams; abstract only) | 62,194 |
| Harness-saved PDF of Pereira 2007 → `pdftotext` and grep | 0 model tokens to extract; ~90 lines read |
| Session context at the time of writing this section (all reading, page edits, dossier) | 167,660 |
| Plan limit, 5-hour window, at the time of writing | 5% (the window opened during this session) |

### 15.3 What produced the value

- **Opening the cited paper behind the review's one load-bearing number.** It cost one agent call and one
  `pdftotext` and produced the run's only correction and its most useful sentence on the page.
- **Reading a review in full rather than its abstract.** The evidence grade of a review lives in its table
  footnotes and figure captions ("personal knowledge of the authors", "Pereira unpublished"), which no abstract
  and no summarising agent carried forward.
- **Not the supplied paper's novelty.** Nearly every figure in it was already on the page.

### 15.4 What to do differently

1. **Grep the wiki for a supplied source's title before reading it.** If it is already cited, read the page's
   source line first: "as read by a research agent" means the job is to find what the summary dropped. Now §6 step 0.
2. **Trace a review's load-bearing numbers one level down.** A number in a review is a citation, and paraphrase
   drifts — here in species mix, tree cover, and "up to" doing the work of "the best of four years". Now §6 step 7c.
3. **For an open-access PDF, skip the web-fetch agent.** It spent 62,000 tokens to return an abstract, because
   Copernicus PDFs came back as compressed streams; the harness-saved bytes plus `pdftotext` read it fully for
   nothing (the same fix as §14.4.3). Where downloading is allowed, `curl` + `pdftotext` is cheaper still.
4. `pdftotext` on the supplied PDF wrote Latin-1 (mojibake on "João", "–"). Pass `-enc UTF-8`.

### 15.5 What this run could not reach

- Where Bugalho's "30% tree cover" comes from, if not Pereira 2007. Not traced.
- The primary biodiversity sources (Diaz *et al.* 1997; Díaz-Villa *et al.* 2003). The page says the figures are cited.
- Any measurement following a montado plot through abandonment: still the missing counterfactual on the Cork page.
- The current FSC-certified cork area. The page still carries 2011's 71,000 ha.
