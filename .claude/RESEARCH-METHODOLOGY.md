# Large-scale source mining for this wiki — method, costs, and what to do differently

Written 2026-11-18 after mining all 94 episodes of the *Future Ecologies* podcast.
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
8. Write the pages yourself. One cluster at a time.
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
