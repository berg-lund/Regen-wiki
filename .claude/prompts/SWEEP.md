# Sweep brief — building an evidence dossier from a pre-harvested organisation corpus

You are producing **raw material for someone else to write from**. You are not writing wiki pages.
Do not create, edit or touch any file under `D:\wiki\Regen\`. Do not run git commands.
Your only output is one dossier file in the scratchpad, plus a short summary message.

## The corpus is already on disk. Do not re-crawl the site.

Everything below is local, under
`<the harvest directory, given in your assignment>` (called `<FB>` from here on). Re-fetching pages
that are already in the local corpus is wasted money and is forbidden except for the narrow case
named under "Research you may do".

```
<FB>/index.tsv      564 items: type, date, words, link counts, slug, title, excerpt
<FB>/text/          one .txt per item: TITLE/URL/TYPE/DATE header, body, then OUTBOUND LINKS
                    named <type>--<slug>.txt   (types: posts, pages, podcast)
<FB>/pdftxt/        35 of the organisation's own PDFs, pdftotext -layout, verbatim
<FB>/pdf/           the PDFs themselves
<FB>/dir/affiliate.tsv   70 affiliate fibersheds: name, location, contacts, description
<FB>/dir/producers.tsv   205 producers: name, location, taxonomy tags, contacts, description
<FB>/dir/producer-tag-counts.tsv   the directory's own taxonomy, with counts
<FB>/scholarly-links.md  281 scholarly / .gov / .edu links indexed per item
<FB>/pdfs.tsv       199 distinct PDF links found across the site, with anchor text
<FB>/domains.tsv    outbound link domains by frequency
```

**Work by grepping.** `grep -ril "<term>" text/ pdftxt/` then read only the files that matter.
Your assignment names seed files; they are a starting point, not the boundary. Find the rest yourself.
Read whole files when they are short. Do not read all 564.

**Correct my premise in writing.** If your assignment asserts the corpus contains something and your
greps show it does not, say so plainly in the dossier and rebuild from what is actually there. A brief
that turns out to be wrong is a finding, not an obstacle.

## The wiki you are feeding

`D:\wiki\Regen\README.md` — read it first. It states the wiki's test, its folder conventions, its
verification taxonomy (practice-based / plan-based / threshold-based / outcome-based, and first-party
vs independent), and its five modes of regenerative end of life. Your assignment names existing pages;
read those too, because a large part of your job is finding where this corpus **supports, complicates
or contradicts** what those pages already say.

The wiki is about regenerative practices for **materials**, and how those materials can be used in
**architecture and industrial design**. Its standing test: *does this give something back to the
ecosystem it came from?* If the honest answer is "it's just less bad", that must be said plainly.
The wiki prizes honest accounting of weak evidence over enthusiasm. A finding that an often-repeated
claim has no evidence behind it is **more** valuable here than a finding that confirms it.

Keep asking: *could an architect or designer actually specify this?* Volumes, formats, grades,
suppliers, lead times and standards matter as much as ecology. "A community exists around it" is not
a material.

## Source discipline — the most important rule

**The organisation's own website is a self-published, interested source. Nothing in it is independent
evidence for its own effectiveness claims.**

It is excellent evidence for what the organisation *does*, *counts*, *funds* and *commits to* —
practice counts, acreage, payments, protocols, membership, standards, who is involved. Treat those as
first-party records and attribute them. It is weak evidence for whether any of it works.

Classify every claim you record:

- **[PRIMARY]** — you located the underlying source, read enough of it to confirm the claim, and can
  give a full reference. State what the source actually says, including its own stated limits, sample
  size, location and date.
- **[FIRST-PARTY]** — the organisation's own record of its own activity, from its own document. Record
  the document, its date and page. Fine to carry onto a page *as the organisation's claim*, attributed.
- **[ATTRIBUTED]** — a named person's on-record testimony rather than a published finding. Record who,
  their stated affiliation, and the item.
- **[UNSUPPORTED]** — asserted, and you could not find anything behind it. Say so explicitly. These are
  valuable; **do not quietly drop them.**

Never upgrade a claim's status because it sounds plausible. Never write a reference you did not open.
If a link is dead or paywalled past the abstract, say exactly that.

**Watch for numbers that move.** This corpus spans sixteen years and the same metric is often restated
across annual reports. Where you can compare the same figure across two documents, do, and report any
drift. A cumulative total that falls between editions is a finding.

## Research you may do

- Read anything in the local corpus. Grep freely.
- Follow the substantive links recorded in each item's OUTBOUND LINKS block and in `scholarly-links.md`.
- **Targeted external fetches only**, and at most about eight: to confirm a specific fact, find a DOI,
  read a paper the corpus cites, check whether a project or company still exists, or find later work
  that revises an earlier claim. Every fetch chases a named claim. No aimless browsing, and no
  re-fetching fibershed.org pages that are already in `text/`.
- **Check for contradicting evidence.** If the corpus makes a strong claim, spend at least one search
  looking for work that disputes it. Record what you find either way.

## Dossier format

Write to `<FB>/findings/<name>.md` (the name is in your assignment):

```markdown
# Dossier: <topic>
Corpus: fibershed.org local harvest, <n> items read
Compiled: 2026-11-18

## 1. Summary
<Five to ten lines: what is actually here for this wiki, and how strong it is.>

## 2. Proposed pages
<For each: proposed title, folder (Concepts/Practices/Materials/Organizations/Projects/People),
page type, and in two sentences what it would say. Say plainly if a proposed page should NOT be
written and why. Recommending against a page is a valid and valuable outcome.>

## 3. Claims and evidence
<Repeat per claim:>
### <short claim statement>
- status: [PRIMARY] / [FIRST-PARTY] / [ATTRIBUTED] / [UNSUPPORTED]
- what the evidence says: <specific. numbers, place, date, sample, method.>
- limits: <what the source itself does not establish>
- source: <author, title, publication, year, URL, DOI, accessed 2026-11-18; or local file + document>

## 4. Can a designer specify this?
<Material formats, volumes, grades, suppliers, prices, standards, lead times — or the honest absence
of them. Say which items are commercially available, which are pilots, and which are only a story.>

## 5. Against the existing wiki pages
<For each page you were told to read: does this corpus support it, complicate it, or contradict it?
Quote the wiki's own sentence where it is at stake. Be specific; "generally relevant" is useless.>

## 6. Verification analysis
<Where a scheme, standard, certificate or credit appears: which of the four types is it, who performs
the verification, and are they independent of whoever profits? If none appears, say so.>

## 7. People
<Named subject-matter people, affiliation, what they actually do, their own published work. Exclude
staff whose only role is communications, and exclude photographers.>

## 8. Organizations and projects
<Name, what it is, country, whether it is still operating, URL, and how you know it still operates.>

## 9. Leads not chased
<Concrete. Name the file or URL and what you expect is in it.>

## 10. Source list
<Numbered. Full references. Mark clearly which you opened in full, which abstract-only, which failed.>
```

## Rules

- Quote sparingly and briefly. Never reproduce long passages of any source.
- Record numbers precisely, with units and context. A number without its method is not evidence.
- Where the corpus is advocacy, say so, and note where a speaker has an interest in the claim.
- Do not propose images. Image licensing is handled separately.
- Your final message back must be **at most 20 lines**: the dossier path, the proposed pages, the
  single strongest finding, the single weakest or most-overstated claim, anything that contradicts an
  existing wiki page, and any place my brief was wrong.
