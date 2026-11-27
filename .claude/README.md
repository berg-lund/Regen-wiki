# `.claude/` — working material, not wiki content

Tracked by git so it travels between devices; a dot-folder, so Obsidian does not
show it in the vault.

| | |
| --- | --- |
| `RESEARCH-METHODOLOGY.md` | **Start here.** How the large-scale source mining was done, what it cost, what worked, and the mistakes worth not repeating. **§8 covers mining an organisation's own website** and is where the token savings are — read it before §2 if the corpus is a site rather than transcripts. **§9 covers a handful of supplied sources with no subagents** — if there is no corpus and the question is narrow, read it and skip the rest. **§10 covers the wide question with no corpus** — cluster the question, fan out, and verify the load-bearing numbers yourself. |
| `prompts/RUBRIC.md` | The triage contract given to the cheap-model agents (scoring scale, output format, hard rules). Reusable as-is — but see §8.2: a website usually needs no triage agents at all. |
| `prompts/DEEPDIVE.md` | The dossier contract given to the mid-model agents (source discipline, claim grading, dossier skeleton). For a podcast or transcript corpus. |
| `prompts/OPENWEB.md` | The deep-dive contract adapted for **open-web research with no corpus** — the case where the answer has to be found rather than mined. Adds four standing questions asked of every case (harvested? where did it go? specifiable today? still running, with a date?), a mandatory "could not reach" section, and the instruction to multiply out published tables and contradict the brief. Used for the five-way phytoremediation fan-out; see §10. Reusable as-is. |
| `prompts/SWEEP.md` | The same contract adapted for **an organisation's own website**: adds the `[FIRST-PARTY]` claim grade, a "watch for numbers that move" instruction, a "can a designer specify this?" section, and a ban on re-crawling a corpus already on disk. Reusable as-is. |
| `scripts/harvest.ps1` | Paginates a Squarespace collection JSON endpoint and writes every item's body to disk. |
| `scripts/harvest-site.js` | **Generic sitemap harvester — start here for any site that is not WordPress.** Takes a `sitemap.xml`, fetches every URL, prefers `<main>`, strips to text, and emits a per-page index (`index.json`, `index.md`) plus `links.tsv`, `external.tsv` and `pdfs.tsv`. `node harvest-site.js <sitemap.xml> <out-dir> <base-url>`. Used for thegreatgreenwall.org; 61 pages, zero model tokens. |
| `scripts/convert.js` | HTML → text; splits notes from transcript, extracts links, emits the triage and deep-dive views. |
| `scripts/harvest-wordpress.js` | **Pulls an entire WordPress site to disk** — REST, sitemap census, HTML fallback for page-builder pages, boilerplate stripping, link and PDF indexes, and a per-type shape check. `node harvest-wordpress.js <base-url> <out-dir>`. |
| `dossiers/` | Evidence dossiers behind the pages: the eight from PR #2 (podcast mining); `climate-beneficial-agriculture.md` (single-organisation deep dive); seven from the fibershed.org site sweep, 2026-11-18 — `prescribed-grazing`, `bast-fibres`, `regional-manufacturing`, `end-of-life`, `affiliate-network`, `carbon-farm-timeseries`, `natural-dyes`; `reed.md` (2026-11-18, single-session research from three user-supplied sources, no subagents); the five `phyto-*.md` dossiers from the phytoremediation fan-out, 2026-11-27 — `phyto-general`, `phyto-agromining`, `phyto-sweden-salix`, `phyto-fibre-crops`, `phyto-biomass-end-use`; and the three `ggw-*.md` dossiers from the Great Green Wall run, 2026-11-27 — `ggw-accounting` (the hectare and carbon-unit audit, and the only two independent measurements that exist), `ggw-fmnr` (where each FMNR headline number actually comes from), `ggw-sahel-materials` (why almost nothing in the Sahel is specifiable). Every claim graded `[PRIMARY]` / `[FIRST-PARTY]` / `[ATTRIBUTED]` / `[UNSUPPORTED]`, with limits and full references. |
| `triage/` | Raw relevance scoring for all 94 items, plus the per-item index of 205 scholarly links. |

**The dossiers are the audit trail.** If a page's claim is ever challenged, the
dossier records what was actually read, what was only an abstract, what could not be
opened, and what was deliberately not claimed. They also list `leads not chased` —
the obvious next sources for anyone extending a cluster.

Nothing in here is wiki content. Do not link to it from pages.
