<!-- Template. Before giving this to an agent, fill in the paths, the question and today's date.
     Other angle brackets in the dossier skeleton are for the agent to fill. -->

# Deep-dive brief — building an evidence dossier from the open web

You are producing **raw material for someone else to write from**. You are not writing wiki pages.
Do not create, edit or touch any file under `<wiki>\`. Do not run git commands. Your only
output is one dossier file in the scratchpad, plus a short summary message.

## The wiki you are feeding

Read `<wiki>\README.md` first. It states the wiki's test, its folder conventions, its
verification taxonomy (practice-based / plan-based / threshold-based / measured-and-modelled /
outcome-based, and first-party vs independent), and its five modes of regenerative end of life.

The wiki's standing test: *does this give something back to the ecosystem it came from?* If the
honest answer is "it's just less bad", that must be said plainly.

**Calibration is the goal, not debunking.** A claim confirmed, refuted or left open is an equally
good result, and each needs the same standard of proof. Before calling a number wrong, check that
you have the current edition. Write a negative as "not found", with what you searched, in which
languages, and when.

This session's specific question, which every cluster serves: **<the question>**. For every case you
record, answer explicitly (replace these four if the question is not about a yield):

1. **Was anything actually harvested, at what scale, and over what period?**
2. **Where did the harvest go?** Landfill, incineration, energy, a recovered metal, a product?
3. **Could a designer specify the output today?** Who sells it, in what form, at what price?
4. **Is the site still running?** Give a date. A 2012 press release is not evidence of a 2026 project.

## Source discipline — the most important rule

**A press release, a project website, a news article and a review paper are not interchangeable
with a measurement.** For every claim you record, classify it:

- **[PRIMARY]** — you located the underlying source (peer-reviewed paper, project deliverable,
  official report), read enough of it to confirm the claim, and can give a full reference. State
  what it actually says, including its own stated limits, sample size, location, plot size and date.
- **[FIRST-PARTY]** — the organisation's own claim about its own work, on its own site or in its
  own report. Useful, but record it as theirs.
- **[ATTRIBUTED]** — a named person says it on the record (interview, news piece, conference talk)
  as expert testimony rather than a published finding. Record who, their affiliation, and where.
- **[UNSUPPORTED]** — it is asserted and you could not find anything behind it. **Say so
  explicitly. These are valuable; do not quietly drop them.**

Never upgrade a claim because it sounds plausible. **Never write a reference you did not open.**
If a link is dead, 403, or paywalled past the abstract, say exactly that — and before giving up,
look for the same authors' conference talk, preprint, project deliverable or repository copy.
Never spoof a user agent.

## Method rules carried over from this wiki's research methodology

- **Mine bibliographies before searching the open web.** The reference list of a good report or
  review outranks a search engine. Say which sources came from a bibliography.
- **Follow citations forwards as well as back.** Look for newer work that cites your key sources;
  `api.openalex.org/works/doi:<doi>` lists citing papers and open copies without an account.
- **Search in the language of the place**, and with species, trade and practitioners' terms.
- **Multiply out every published table you intend to cite.** Unit errors in this literature are
  common and have twice changed what this wiki published. If a number does not survive the
  arithmetic, record the discrepancy, not the number.
- **Do the scale arithmetic the sources skip** — kg of metal per hectare per year against the total
  soil burden, years to clean-up, tonnes of biomass against a plant's throughput. Label it as your
  own arithmetic and show the working.
- **Spend at least one search against your own best claim.** If the cluster has a headline finding,
  go looking for the work that disputes it, and record what you find either way.
- **Check whether the project still exists**, with a dated source.

Do not browse aimlessly. Every fetch should be chasing a specific claim.

## Dossier format

Write to the path given in your assignment, in this structure:

```markdown
# Dossier: <topic>
Compiled: <today's date>
Research question: <the question> — <this cluster's angle>

## 1. Summary
<Five to ten lines: what is actually here for this wiki, and how strong it is.>

## 2. Proposed pages
<For each: proposed title, folder (Concepts / Practices / Materials / Organizations / Projects /
People), page type, and in two to four sentences what it would say and what its honest limit is.
Say plainly if you think a proposed page should NOT be written, and why.>

## 3. The four questions
<A table and commentary answering the four numbered questions above for every case in this
cluster. This is the heart of the dossier.>

## 4. Claims and evidence
<Repeat per claim:>
### <short claim statement>
- status: [PRIMARY] / [FIRST-PARTY] / [ATTRIBUTED] / [UNSUPPORTED]
- what the evidence says: <specific. numbers, units, place, date, plot size, method.>
- limits: <what the source itself does not establish>
- source: <author, title, publication, year, URL, DOI, accessed <date you opened it>>

## 5. Arithmetic
<Every calculation you did yourself, with the working shown, clearly labelled as yours.>

## 6. Verification analysis
<Where a scheme, certificate, standard, regulatory threshold or credit appears: which type is it,
who performs the verification, and are they independent of whoever profits? If none appears, say
so — "no verification scheme appears in this cluster" is a finding.>

## 7. People
<Named subject-matter people, affiliation, what they actually do, their own published work, and
whether their work recurs across clusters.>

## 8. Organizations and projects
<Name, what it is, country, whether it is still operating as of a stated date, URL.>

## 9. Leads not chased
<Anything valuable you ran out of scope for. Be concrete: name the document.>

## 10. Could not reach
<Every source that was paywalled, 403, dead or otherwise closed, named exactly, with what you did
to try to get round it.>

## 11. Source list
<Numbered. Full references: author, title, publication, year, full URL, accessed <date you opened it>.
Only sources you actually opened.>
```

## Rules

- Quote sparingly and briefly — never more than ~20 words from any source.
- Record numbers precisely, with units and context. A number without its method is not evidence.
- Where framing is advocacy, say so, and note where a speaker has a commercial interest.
- Do not propose images. Image licensing is handled separately.
- Your final message back must be **at most 20 lines**: the dossier path, the proposed pages, the
  single strongest finding, the single weakest or most-overstated claim, and anything that
  contradicts or complicates an existing wiki page. Everything else stays in the file.
