# Regen

A knowledge base on **regenerative practices for material production** — practices that don't merely harm ecosystems less, but leave them measurably better — and on how the materials they yield can be used in **architecture and industrial design**.

The test for anything in this wiki: *does producing this material give something back to the ecosystem it came from?* If the honest answer is "it's just less bad", the page should say so.

## Map of content

### Concepts
Broad frameworks and worldviews. The "why".
- [[Permaculture]] — whole-system design method; strong soil and biodiversity evidence, unremarkable yields

### Practices
Specific, describable techniques. The "how".
- [[Coppicing]] — cutting broadleaves on rotation for perpetual small-diameter roundwood
- [[Lübeck Model]] — German minimum-intervention forestry, 30 years in; the ecology holds up better than the economics

### Materials
What actually comes out, and whether you can specify it in a project.
- [[Regenerative natural rubber]] — Thai agroforestry latex; shipping in Timberland, Vans and North Face outsoles, but no outcome data published
- [[Climate Beneficial wool]] — US wool from ranches implementing a Carbon Farm Plan; concrete mechanism, modelled carbon, uncertain funding
- [[Haitian regenerative cotton]] — smallholder agroforestry cotton; strong social record, verification in name only
- *(still wanted, from the practices above: hazel rods, cleft chestnut, clear-cut-free sawn softwood)*

### Organizations
Companies, cooperatives and institutions doing this now.
- [[Plockhugget]] — Swedish clear-cut-free timber supplier and certificate scheme
- [[Fibershed]] — invented the regional fibreshed idea and the Climate Beneficial mark; verifies plans, not outcomes
- [[Savory Institute]] — Ecological Outcome Verification: measures the land, but the grazing science behind it is contested

### Projects
Built and proposed work.
- [[+POOL]] — self-filtering floating pool, New York; unbuilt after sixteen years
- [[Havskoloni Helsingborg]] — *havskolonilotter*: residents farming mussels in a city harbour; delivered, tiny, and oversold on climate
- [[Ecuadorian cacao (Ethos ROV 2.0)]] — where the verification method behind the rubber was built, and what it still doesn't publish

### Wanted pages
Unresolved links already pointing somewhere useful:
[[Agroforestry]] · [[Food forest]] · [[Continuous cover forestry]] · [[Hyggesfritt skogsbruk]] · [[Process protection]] · [[Roundwood construction]] · [[Hempcrete]] · [[Bamboo]] · [[Thatch]] · [[Cob]] · [[Charcoal]] · [[Wattle and daub]] · [[Billion Oyster Project]] · [[Living shorelines]] · [[Ethos ROV]] · [[Carbon farming]] · [[Silvopasture]] · [[Holistic management]] · [[Naturland]] · [[FSC]] · [[Havskolonilott]] · [[Extractive aquaculture]] · [[Mussel shell]] · [[Seaweed]] · [[Eelgrass]]

## A note on verification

Four of the pages here turn on the same distinction, and it is the most useful thing in this wiki so far:

| | What it certifies | Example |
| --- | --- | --- |
| **Practice-based** | That a named practice was followed | Most organic and sustainability certification; [[Lübeck Model]] — FSC and Naturland |
| **Plan-based** | That a site-specific plan exists and is being implemented | [[Climate Beneficial wool]] — Carbon Farm Plans |
| **Outcome-based** | That someone went back and measured the land | [[Savory Institute]] EOV; [[Ethos ROV]] — in principle |

Outcome-based is the standard this wiki cares about. But note that most schemes recorded here are **first-party**: the body that designs the verification also performs it, and in two cases also sells the material. When reading any of these pages, ask the two questions separately — *did anyone measure it?* and *who was that someone?*

The [[Lübeck Model]] is the first entry with genuinely independent, accredited certification — and it comes with its own twist on the same question. Lübeck was the first German forest certified by Naturland (1997) and among the first by FSC (1998), but both standards were *written from Lübeck's own concept*. The auditor is independent; the rulebook it audits against started life as the audited party's. That is a better arrangement than self-certification, and still not the same as an outside body setting the bar.

## Conventions

- **One idea per page.** Broad framing goes in `Concepts/`, a technique you could actually carry out goes in `Practices/`.
- **Templates** live in `Templates/` — one per page type. In Obsidian: Settings → Templates → set the folder to `Templates`, then insert with the Templates command.
- **Frontmatter** drives everything. Keep `type`, `tags`, `status` and `updated` accurate — they're what make Dataview queries possible later.
- **`status`**: `stub` → `draft` → `developed`. Most pages start and stay stubs, and that's fine.
- **Link generously**, including to pages that don't exist yet. An unresolved `[[link]]` is a to-do list entry, not an error.
- **Sources are not optional.** Every page ends with a numbered source list: author, title, publication, year, full URL, access date. A claim without a source is a claim the wiki can't defend.
- **Images** go in `attachments/images/`, embedded as `![Caption](../attachments/images/file.jpg)`. The `../` matters: note-relative markdown paths render both in Obsidian and on GitHub, whereas `![[wikilink]]` embeds render only in Obsidian.
- **Only use images whose licence you have verified** — public domain or Creative Commons. Record author, licence and source URL directly under every image. Copyrighted press and company photos are linked, never copied in, so the repo stays safe to make public.
- **Be honest about weak evidence.** Every page has room for limits and critique. Use it — a wiki that only records claims is a brochure.

## Suggested Obsidian plugins

| Plugin | Why |
| --- | --- |
| Dataview | Query pages by frontmatter — e.g. list every material with `availability: commercial`. |
| Templater | Auto-fills dates and titles when creating from a template. |
| Obsidian Git | Automatic commits and push to the backup repository. |

## Backup

This vault is a git repository. See the commit history for the record of changes.
