# `.claude/` — working material, not wiki content

Tracked by git so it travels between devices; a dot-folder, so Obsidian does not
show it in the vault.

| | |
| --- | --- |
| `RESEARCH-METHODOLOGY.md` | **Start here.** How the large-scale source mining was done, what it cost, what worked, and the mistakes worth not repeating. |
| `prompts/RUBRIC.md` | The triage contract given to the cheap-model agents (scoring scale, output format, hard rules). Reusable as-is. |
| `prompts/DEEPDIVE.md` | The dossier contract given to the mid-model agents (source discipline, claim grading, dossier skeleton). Reusable as-is. |
| `scripts/harvest.ps1` | Paginates a Squarespace collection JSON endpoint and writes every item's body to disk. |
| `scripts/convert.js` | HTML → text; splits notes from transcript, extracts links, emits the triage and deep-dive views. |
| `dossiers/` | Evidence dossiers behind the pages: the eight from PR #2 (podcast mining), plus `climate-beneficial-agriculture.md` (single-organisation deep dive, 2026-11-18). Every claim graded `[PRIMARY]` / `[ATTRIBUTED]` / `[UNSUPPORTED]`, with limits and full references. |
| `triage/` | Raw relevance scoring for all 94 items, plus the per-item index of 205 scholarly links. |

**The dossiers are the audit trail.** If a page's claim is ever challenged, the
dossier records what was actually read, what was only an abstract, what could not be
opened, and what was deliberately not claimed. They also list `leads not chased` —
the obvious next sources for anyone extending a cluster.

Nothing in here is wiki content. Do not link to it from pages.
