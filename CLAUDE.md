# CLAUDE.md

Page conventions are in `README.md`; what each file under `.claude/` holds is in
`.claude/README.md`. The repository is public.

If you are a subagent, follow your brief. The rest of this file is for the session that
sent you.

## Research

This applies when a task needs evidence the wiki does not have. Skip it for editing,
formatting, site work, and questions the wiki already answers.

1. Grep the wiki and `.claude/dossiers/` for the topic, so nothing is harvested twice. A
   dossier says what was read on a date. It can be thin or out of date, so re-check what a
   page will rest on.
2. Read `.claude/METHOD.md` and take the smallest route that answers the question. Its rules
   are defaults; depart from them when the question calls for it, and say so.
   `.claude/RESEARCH-METHODOLOGY.md` is a 90 KB log. Open only the section you need.
3. Aim for calibration. Confirming a claim is as useful as refuting it, and "not found" is
   not "does not exist".

Before the session ends:

- **Save the evidence.** If you read sources a page now rests on, put the dossier in
  `.claude/dossiers/`. The scratchpad does not survive.
- **Change the method only if the run taught you something.** Correct or replace a rule in
  `METHOD.md` rather than adding beside it. Most sessions should change nothing there.

## Git: one active branch

One session, one branch, one PR. The user merges on GitHub and deletes the branch there.
Nothing is merged into `main` locally.

1. **Start.** `git checkout main`, `git pull`, `git fetch --prune`, delete local branches
   whose PR has merged, then branch from `main`. Never stack work on another session's
   branch. Uncommitted Obsidian files (`.obsidian/`, empty notes, canvases) are the user's:
   leave them where they are and out of your commits. Ask about any other uncommitted work.
2. **During.** Commit on that branch only, naming the files you stage.
3. **End.** Push and open a PR with `gh`, summarising what changed, including pages,
   corrections and dossiers. Then stop: do not merge, delete the branch or enable
   auto-merge.

If new work appears before the current PR is merged, say so and ask rather than branching
off a branch.
