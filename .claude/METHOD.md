# Search method

The current rules, short enough to read before a search. `RESEARCH-METHODOLOGY.md` is
the log of the runs behind them; the § numbers here point into it. Open a section when
you need its detail, not by default.

These are defaults drawn from nine runs, several of them from one run only. When a rule
does not suit the question, depart from it and say so.

## 1. Start

1. **Grep the wiki and `.claude/dossiers/`** for the topic and for the title of any
   supplied source. If a page already cites it, the job is to find what the page missed.
2. **Treat a dossier as a record of what was read on a date, not as fact.** Reuse its
   sources and leads. Re-check anything that can change (on sale, still running, current
   edition) and anything marked abstract-only, `[UNSUPPORTED]` or not opened.
3. **Pick the smallest route that answers the question:**

| The request | What to do | Detail |
| --- | --- | --- |
| A few supplied sources, or a narrow question | Read them yourself, in full. No agents. | §9, §14, §15 |
| A wide question, no corpus | Split the question by where in the chain it bites (who grows, cuts, buys, permits), not by topic. One agent per part, `prompts/OPENWEB.md`. | §10 |
| A website under about 100 pages | Harvest it, strip boilerplate, read the substantive pages yourself, then its linked PDFs. | §11 |
| A larger website | Harvest it, read the generated index yourself, then one agent per cluster, `prompts/SWEEP.md`. | §8 |
| Transcripts or prose with no useful metadata | Harvest, triage with a cheap model (`prompts/RUBRIC.md`), then `prompts/DEEPDIVE.md`. | §2 |
| A brand's list of materials | Work one example by hand first, then `prompts/BRAND-MATERIALS.md`. | §12 |
| A catalogue too big to read | Count the entries and show the user the counts before choosing scope. Then `prompts/CATALOGUE-MATERIALS.md`. | §13 |

## 2. Find

- **Follow citations both ways.** Read the bibliographies of good sources before searching
  the open web. Then look for newer work that cites them: a bibliography only looks
  backwards, and will never show you the paper that overturned it.
- **Search in the language of the place.** Some of the best evidence so far came from
  Swedish statistics and a Saxon state report (§10).
- **Vary the terms.** Use the species name, the trade name and the practitioner's word, not
  only "regenerative". Filtering on claim language finds things that advertise, and misses
  things that quietly work.
- **Do not prejudge supplied sources.** They were the weakest evidence in one run (§9) and
  the best in another (§14).
- **For a PDF, use `curl` and `pdftotext -enc UTF-8`**, not a model-mediated fetch, which has
  returned unreadable streams at 37,000–62,000 tokens each. Extract with and without
  `-layout` if there are columns. A near-zero word count means it is image-only.
- **An empty page is script-rendered, not unreachable.** Open it in a browser and read the
  DOM (§11.10).
- **When a publisher refuses (403), stop after two failures on that host.** Never spoof a
  user agent. Look for a repository copy, preprint or talk. The DOI often gives something
  too: `api.openalex.org/works/doi:<doi>` lists open copies and citing papers,
  `api.crossref.org/works/<doi>` often has the abstract, and Europe PMC has some full
  texts. Use them without an account; never register with the user's email.
- **If you select from a long list, read a random twenty of the rejects.** That is the only
  way to know what the filter misses. No run has done it yet.

## 3. Judge

The aim is calibration, not debunking. A confirmed claim, a refuted one and an open one
are equally good results, and each needs the same standard of proof.

- **Check the edition before calling a number wrong.** Read the cover date and ask whether a
  later version exists. This wiki once published "physically impossible" about a figure
  that had already been corrected (§14).
- **Go one citation down on any number a page will lean on**, and open that source
  yourself. Reviews drift from the papers they cite (§15), and agents drift from both.
- **Make the numbers sum and convert the units**, within one document as well as between
  editions. For an EPD, check biogenic carbon against dry mass *and* that the biogenic
  modules balance to about zero over A1–C4 (§13, §14).
- **Spend a search against your own headline**, whichever way it points. A debunking needs
  this as much as a claim does.
- **Write a negative as a search result, not a fact:** "not found", with what was searched,
  in which languages, and when. Several agents failing to find something is weak
  corroboration, because they share a search engine, a brief and a question. Carry the
  same hedge into the page summary and the README line, and before writing "never" or
  "the only", search once in the other field's words: the 1997 study of Louisiana's
  Christmas-tree cribs is about "intertidal sediment fences".
- **A reported contradiction is a lead.** Both figures may be right (§8.4).
- **Note what one email would settle**, and say in the PR that nobody sent it.

## 4. Delegate

- Use agents when there are several independent parts, each too large to read yourself.
  Measured cost is typically 200,000–300,000 tokens per agent (range 160,000–410,000);
  check the usage window first.
- Fill in the paths, question and date in the contract. Give local paths, the wiki pages to test
  against, at most about five materials, and mark anything you wrote from memory as such.
- Agents write the dossier to disk as they go and return at most 20 lines. They may, and
  should, contradict the brief.
- Agents do not write wiki pages.

## 5. Write

- One cluster at a time. Where a source was only read in part or second-hand, the page says
  so at the point of use.
- If a page has to say "figures below are X unless marked", it is two pages.
- "No page" is a valid outcome. Before settling on it, check whether the finding belongs in
  the README's verification section.
- Check links, frontmatter and conflict markers before committing.

## 6. Keeping this file useful

Change it when a run shows a rule to be wrong, missing or unused. **Replace or delete before
adding**, and keep it to about this length. A rule from a single run should say so.

Add a log section only when a run changed a rule here or hit an obstacle the next session
would otherwise pay to rediscover: at most about 20 lines, covering what changed, why, and
what could not be reached. Agent token totals are worth recording; session context and
plan-limit readings are not. If nothing changed, write nothing.
