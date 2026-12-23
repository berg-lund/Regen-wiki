<!-- Worked example from the 2026-11-18 podcast run, not a template. Before reuse, replace the episode
     wording, the page clusters and the known gaps (several are now pages) from the current README.md. -->

# Triage rubric — Future Ecologies episodes against the "Regen" wiki

## What the wiki is

A knowledge base on **regenerative practices for materials** — practices that don't merely harm
ecosystems less, but leave them measurably better — and on **how the materials they yield can be
used in architecture and industrial design**.

The wiki's test for any topic: **does this give something back to the ecosystem it came from?**
If the honest answer is "it's just less bad", the page must say so. The wiki values honest
accounting of weak evidence more than enthusiasm.

It covers both ends of the lifecycle:

- **Front end** — how the fibre was grown, how the forest was cut, how the land was managed.
- **Back end** — "regenerative end of life": the idea that an artefact's disposal is the moment it
  does its ecological work. Five modes: (1) return to soil, (2) become substrate for life,
  (3) become landform, (4) close a specific material loop the ecosystem is short of,
  (5) fund or trigger protection.

It also cares a great deal about **verification**: practice-based vs plan-based vs threshold-based
vs outcome-based claims, and who performs the verification (first-party or independent).

Existing page clusters: biochar/pyrolysis/terra preta; coppicing and deadwood retention;
artificial reefs and oyster reef restoration; human composting and green burial; regenerative
wool, cotton, rubber; mycelium composite; holistic grazing and Carbon Farm Plans.

Known gaps the wiki wants filled: agroforestry, food forests, continuous cover forestry,
roundwood construction, hempcrete, bamboo, thatch, cob, wattle and daub, charcoal, carbon farming,
silvopasture, holistic management, living shorelines, cradle to cradle, design for disassembly,
mycoremediation, fascines, veteranisation, soil organic carbon, kelp.

## Scoring

Score each episode **0–3**:

- **3 — Core.** A named material, a land/sea management practice that yields material, a
  disposal-as-restoration case, or a verification scheme. Something a designer or architect could
  conceivably act on, or that directly tests a claim an existing wiki page makes.
- **2 — Strong adjacent.** Substantive ecological-restoration or land-practice content that would
  support or complicate a wiki page, but isn't itself about a material or a specifiable practice.
- **1 — Weak.** One useful fact, name or source buried in an otherwise off-topic episode.
- **0 — Off-topic.** Media criticism, podcast business, music, pure natural history with no
  material or practice angle, or a cross-promotion of another show.

Be strict. A 3 should be rare. Scoring everything 2 is useless to me.

Items titled "Future Ecologies presents: …" are other podcasts' episodes. Give them one line and
score 0 unless the topic is squarely on-wiki, in which case score 1 and say why.

## What to produce

For **every** file in your assigned list, one block in this exact shape:

```
### <slug>
score: <0-3>
title: <episode title>
why: <one sentence. What is actually in it that the wiki could use, or why nothing.>
topics: <comma-separated wiki-relevant topics; "—" if none>
page-candidates: <proposed wiki page titles and folder, e.g. "Cultural burning (Practices)"; "—" if none>
people: <Name — role/affiliation — URL if given in the credits; semicolon-separated; "—" if none>
orgs: <named organizations, institutes, companies, trusts; "—" if none>
best-links: <up to 5 genuinely substantive source URLs from the LINKED SOURCES section, each as "label :: url">
```

## Rules

- Read **only** the files in your assigned list, from the `sweep/` directory. They are already
  plain text on disk.
- **Do not** read anything in `transcripts/`. **Do not** fetch anything from the web. **Do not**
  search. This pass is show-notes only, by design.
- The `LINKED SOURCES` list is noisy: it contains Patreon links, musicians' Bandcamp pages,
  Freesound contributors, the show's own pages and guest producers' personal sites. Under
  `best-links`, include only things that look like **evidence** — papers, reports, books, research
  institutes, project sites, government or NGO pages. If there are none, write "—".
- Under `people`, list named **subject-matter contributors** — researchers, practitioners,
  elders, scientists, people whose work the episode is about. Do **not** list musicians, sound
  recordists, artwork credits, or the show's own hosts (Adam Huggins, Mendel Skulski) unless the
  episode is substantively about their own fieldwork.
- The show notes may contain claims. Treat them as the podcast's claims, not as facts. You are
  cataloguing, not verifying.
- Write your complete output to `triage/batch-<N>.md` AND return the same text as your final
  message.
- Accuracy over speed. Do not skip a file. If a file is short or empty, say so and score it.
