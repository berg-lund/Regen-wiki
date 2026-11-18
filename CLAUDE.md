# CLAUDE.md

How Claude works in this repository. Page conventions are in `README.md`; what each
file under `.claude/` holds is in `.claude/README.md`. Neither is repeated here.

## Start every session here

Read `.claude/RESEARCH-METHODOLOGY.md` before planning any research. It is the
accumulated search method, not background reading. Begin at the §6 checklist, whose
step 0 routes you: §9 when there is no corpus, §8 when the corpus is a website, §2
otherwise. Then check `.claude/dossiers/` for the topic — the evidence may already
be on disk, and re-crawling a corpus that has already been harvested is the most
expensive mistake available here.

## `.claude/` is where the search method gets better

The wiki is the output. `.claude/` is the record of how it was produced and how to
produce the next one more cheaply. Every research session leaves it improved:

- **Dossiers.** Work in the scratchpad, but copy the dossiers into
  `.claude/dossiers/` before the session ends — the scratchpad does not survive.
- **A numbered section in `RESEARCH-METHODOLOGY.md`, every time.** Corpus and its
  shape, the pipeline actually used, **token cost per phase, measured not
  estimated**, what produced the value, what to do differently, and what the run
  could not reach and why — so the next session does not pay to rediscover it.
  The file is only useful because §8 cost a third of §2 for the same coverage, and
  that is visible only because both were counted.
- **Amend §6 when a run changes the advice.** A method note nobody acts on is dead
  weight.
- **Prompts and scripts are assets.** An agent contract or harvester that worked
  belongs in `prompts/` or `scripts/`, with its one line in `.claude/README.md`.
  Adapt an existing contract before writing a new one.

Small sessions count. §9 is three supplied sources and no subagents, written up
because a run that small still has a method — and its finding, that the supplied
sources were the weakest ones used, could not have come from anywhere else.

## Git — one active branch

One session, one branch, one PR. The user merges on GitHub and deletes the branch
there. Nothing is merged into `main` locally.

1. **Start.** `git checkout main`, `git pull`, `git fetch --prune`, delete local
   branches whose PR has merged, then branch from `main`. If the tree is dirty or a
   merged branch is still checked out, resolve that before starting work — never
   stack a session's work on another session's merged branch.
2. **During.** Commit on that branch only.
3. **End.** Push and open a PR with `gh`, summarising pages added, corrections made
   and dossiers written. Then stop: do not merge, do not delete the branch, do not
   enable auto-merge.

Only one branch is active at a time. If new work appears before the current PR is
merged, say so and ask rather than branching off a branch.
