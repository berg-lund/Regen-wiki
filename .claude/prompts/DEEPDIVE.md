<!-- Template. Before giving this to an agent, fill in the paths, the question and today's date.
     Other angle brackets in the dossier skeleton are for the agent to fill. -->

# Deep-dive brief — building an evidence dossier from a podcast episode

You are producing **raw material for someone else to write from**. You are not writing wiki pages.
Do not create, edit or touch any file under `<wiki>\`. Your only output is one dossier file
in the scratchpad, plus a short summary message.

## The wiki you are feeding

`<wiki>\README.md` — read it first. It states the wiki's test, its folder conventions, its
verification taxonomy (practice-based / plan-based / threshold-based / outcome-based, and
first-party vs independent), and its five modes of regenerative end of life. Your assignment names
specific existing pages; read those too, because a large part of your job is finding where this
episode **supports, complicates or contradicts** what those pages already say.

The wiki's standing test: *does this give something back to the ecosystem it came from?* If the
honest answer is "it's just less bad", that must be said plainly.

**Calibration is the goal, not debunking.** A claim confirmed, refuted or left open is an equally
good result, and each needs the same standard of proof. Before calling a number wrong, check that
you have the current edition. Write a negative as "not found", with what you searched, in which
languages, and when.

## Source discipline — the most important rule

**The podcast is a tertiary source. Nothing from a transcript may become a wiki citation.**

A transcript tells you *what to go and check*. The citation must be the underlying primary or
secondary work: the paper, the report, the book, the standard, the project page. For every claim
you record, classify it:

- **[PRIMARY]** — you located the underlying source, read enough of it to confirm the claim, and
  can give a full reference. State what the source actually says, including its own stated limits,
  sample size, location and date where relevant.
- **[ATTRIBUTED]** — a named person says it on the record in the episode, and it is their expert
  testimony rather than a published finding. Record who, their stated affiliation, and the
  timestamp. Useful, but the wiki page must attribute it, not assert it.
- **[UNSUPPORTED]** — the episode asserts it and you could not find anything behind it. Say so
  explicitly. These are valuable; do not quietly drop them.

Never upgrade a claim's status because it sounds plausible. Never write a reference you did not
open. If a link is dead or paywalled past the abstract, say exactly that.

## Research you may do

- Read the episode transcript and sweep file from the scratchpad (paths in your assignment).
- Follow the substantive links in the episode's `LINKED SOURCES`, and the per-episode list in
  `scholarly-links.md` if your episode appears there.
- Run targeted web searches to confirm specific facts, find a DOI, check whether a project still
  exists, find current figures, or find later work that revises an earlier claim.
- **Check for contradicting evidence.** If the episode makes a strong claim, spend at least one
  search looking for work that disputes it. Record what you find either way.

Do not browse aimlessly. Every fetch should be chasing a specific claim.

## Dossier format

Write to `findings/<name>.md` (the name is in your assignment), in this structure:

```markdown
# Dossier: <topic>
Episodes: <slug(s)> — <title(s)>
Compiled: <today's date>

## 1. Summary
<Five to ten lines: what is actually here for this wiki, and how strong it is.>

## 2. Proposed pages
<For each: proposed title, folder, page type, and in two sentences what it would say.
Say plainly if you think a proposed page should NOT be written and why.>

## 3. Claims and evidence
<Repeat per claim:>
### <short claim statement>
- status: [PRIMARY] / [ATTRIBUTED] / [UNSUPPORTED]
- what the evidence says: <specific. numbers, place, date, sample, method.>
- limits: <what the source itself does not establish>
- source: <author, title, publication, year, URL, DOI, accessed YYYY-MM-DD>
- episode anchor: <speaker + timestamp, if from the transcript>

## 4. Against the existing wiki pages
<For each page you were told to read: does this episode support it, complicate it, or contradict
it? Quote the wiki's own sentence where it is at stake. Be specific; "generally relevant" is useless.>

## 5. Verification analysis
<Where a scheme, certificate, standard or credit appears: which of the four types is it, who
performs the verification, and are they independent of whoever profits? If none appears, say so.>

## 6. People
<Named subject-matter people, with affiliation, what they actually do, their own published work,
and which episodes they appear in. Exclude musicians, sound recordists and the show's hosts.>

## 7. Organizations and projects
<Name, what it is, country, whether it is still operating, URL.>

## 8. Leads not chased
<Anything you saw that looks valuable but you ran out of scope for. Be concrete.>

## 9. Source list
<Numbered. Full references, in the wiki's style: author, title, publication, year, full URL,
accessed date. Only sources you actually opened.>
```

## Rules

- Quote sparingly and briefly. Never reproduce long passages of the transcript or of any source.
- Record numbers precisely, with their units and their context. A number without its method is
  not evidence.
- If the episode's framing is advocacy, say so. Note where a speaker has an interest in the claim.
- Do not propose images. Image licensing is handled separately.
- Do not write to `<wiki>\`. Do not run git commands.
- Your final message back must be **at most 20 lines**: the dossier path, the proposed pages, the
  single strongest finding, the single weakest or most-overstated claim, and anything that
  contradicts an existing wiki page. Everything else stays in the file.
