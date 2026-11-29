// Makes frontmatter searchable on the published site.
//
// Quartz's search indexes only a page's title, body and tags. This wiki keeps much of
// its substance in other frontmatter fields (scale, origin, feedstock, country, ...).
// This script runs on the CI copy of the vault (never on the files in the repo) and
// appends those fields to each page as a hidden block, so the search index sees them.
//
// Usage: node index-metadata.mjs <vault-dir> <quartz-dir>
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"

const [vault, quartz] = process.argv.slice(2)
if (!vault || !quartz) throw new Error("usage: node index-metadata.mjs <vault-dir> <quartz-dir>")
const yaml = createRequire(path.resolve(quartz, "package.json"))("js-yaml")

// Already indexed or rendered elsewhere: title/tags are indexed, the rest are links or dates.
const SKIP = new Set(["title", "tags", "related", "updated", "created", "aliases", "cssclasses"])
const IGNORED_DIRS = new Set([".claude", ".github", ".obsidian", ".git", "Templates", "node_modules"])

let touched = 0
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(file)
    else if (entry.name.endsWith(".md")) touched += addMetadata(file) ? 1 : 0
  }
}

function addMetadata(file) {
  const text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n")
  const m = text.match(/^---\n([\s\S]*?)\n---\n/)
  if (!m) return false
  const fm = yaml.load(m[1]) ?? {}
  const parts = []
  for (const [key, value] of Object.entries(fm)) {
    if (SKIP.has(key) || value == null || value === "") continue
    const v = Array.isArray(value) ? value.join(", ") : String(value)
    // wikilinks inside values would become links; keep only their text
    parts.push(`${key}: ${v.replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, "$2")}`)
  }
  if (parts.length === 0) return false
  const escaped = parts.join(" · ").replace(/&/g, "&amp;").replace(/</g, "&lt;")
  fs.writeFileSync(file, text.trimEnd() + `\n\n<div hidden>${escaped}</div>\n`)
  return true
}

walk(path.resolve(vault))
console.log(`index-metadata: appended searchable metadata to ${touched} pages`)
