#!/usr/bin/env node
// Harvest a filtered slice of materialdistrict.com to disk. Zero model tokens.
//
//   node harvest-materialdistrict.js <out-dir> <channel-slugs,comma-separated> [wiki-dir]
//
// Stage 0  census   : ?channel=<slug>&page=N until a page adds no new cards  -> census.tsv
// Stage 1  harvest  : each material page + its brand page                     -> pages/<slug>.txt
// Stage 2  annotate : in_wiki, wanted_hit, score, sorted                       -> index.tsv, index.md
//          shape    : words per file, JSON-LD parsed, per file                 -> shape.txt
//
// Plain fetch, default User-Agent, ~1 request per 600 ms. Do not add a spoofed UA.
// Channel slugs are NOT the tab labels: "Bio-based materials" is bio-based-living-materials.
// Scripted flags annotate and sort; they never remove a row. Only a reader decides "one-off".
// Written 2026-11-29 for the Material District run (RESEARCH-METHODOLOGY §13).

const fs = require('fs');
const path = require('path');

const [outDir, channelArg, wikiDir = path.resolve(__dirname, '..', '..')] = process.argv.slice(2);
if (!outDir || !channelArg) {
  console.error('usage: node harvest-materialdistrict.js <out-dir> <channels> [wiki-dir]');
  process.exit(1);
}
const BASE = 'https://materialdistrict.com';
const channels = channelArg.split(',').map(s => s.trim()).filter(Boolean);
const sleep = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(path.join(outDir, 'pages'), { recursive: true });

// Terms from the README "Wanted pages" list that a material could fill.
const WANTED = ['hempcrete', 'hemp', 'straw', 'thatch', 'cob', 'bamboo', 'wattle', 'charcoal', 'agroforestry',
  'paludiculture', 'seaweed', 'kelp', 'willow', 'hazel', 'reed', 'typha', 'roundwood', 'biochar', 'mycelium',
  'oyster', 'shell', 'reef', 'eelgrass', 'clay plaster', 'low-carbon concrete', 'marine'];

const ONEOFF = /thesis|graduat|master'?s|student|prototype|proof of concept|research project|pilot|experiment|speculative|in development|under development|not yet|academy|university|TU Delft|Dutch Design Week|exhibition|explores|investigat/gi;
const COMMERCIAL = /available (in|as|from)|lead time|minimum order|product range|dealer|distribut|datasheet|data sheet|technical data|price|per m²|per m2|warranty|installed|projects? include|case stud|manufactured|production capacity/gi;
const CERTS = /EPD|Cradle to Cradle|C2C|FSC|ISO ?\d+|EN ?\d{3,}|CE mark|DIBt|BBA|\bETA\b|Declare|LEED|BREEAM|OEKO|GRS|PEFC|NaturePlus|Blue Angel/g;
const UNITS = /\d+(?:[.,]\d+)?\s?(?:%|kg|g\/m|W\/\(?m|MPa|N\/mm|mm|cm|m²|m2|kWh|CO2|CO₂|°C|dB|years?|tonnes?|t\b|ha\b)/gi;
const LEGAL = /\b(B\.?V\.?|GmbH|Ltd\.?|Limited|AB|Oy|A\/S|ApS|AS|AG|Inc\.?|LLC|S\.?A\.?S?|S\.?r\.?l\.?|SpA|NV|BVBA|Co\.)\b/;

function decode(s) {
  return s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'").replace(/&nbsp;/g, ' ');
}
function mainOf(html) {
  const m = html.match(/<main[\s\S]*?<\/main>/i);
  return (m ? m[0] : html).replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
}
const compact = html => decode(mainOf(html).replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const readable = html => decode(mainOf(html)
  .replace(/<(br|\/p|\/div|\/li|\/h\d|\/tr|\/section)[^>]*>/gi, '\n').replace(/<[^>]+>/g, ''))
  .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
function itemPage(html) {
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const j = JSON.parse(m[1]);
      const hit = (j['@graph'] || [j]).find(x => x['@type'] === 'ItemPage');
      if (hit) return hit;
    } catch { /* try next block */ }
  }
  return null;
}
// 429 means the site is asking us to slow down. Honour Retry-After, back off, and if it keeps saying
// so, ABORT the run (state on disk is resumable) rather than hammer it. First run, 2026-11-29: at
// ~0.8 req/s the site began returning 429 after ~500 requests; the abort rule is the lesson.
let consecutive429 = 0;
async function get(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url);
      if (r.status === 200) { consecutive429 = 0; return await r.text(); }
      if (r.status === 429) {
        consecutive429++;
        if (consecutive429 >= 4) { console.error(`ABORT: repeated 429 at ${url}. Re-run later; finished pages are kept.`); process.exit(2); }
        const wait = Math.max(30, +(r.headers.get('retry-after') || 0)) * 1000 * (i + 1);
        console.error(`  429 ${url} - waiting ${wait / 1000}s`);
        await sleep(wait);
        continue;
      }
      if (r.status === 403 || r.status === 404) { console.error(`  ${r.status} ${url}`); return null; }
      console.error(`  ${r.status} ${url}`);
    } catch (e) { console.error(`  ERR ${url} ${e.message}`); }
    await sleep(2000);
  }
  return null;
}
const DELAY = 1800; // ms between requests
// Rebuild what stage 2 needs from a page file written by an earlier run (resume without refetching).
function fromTxt(txt) {
  const g = k => ((txt.match(new RegExp('^' + k + ': (.*)$', 'm')) || [])[1] || '').trim();
  const desc = (txt.split('## Description (JSON-LD)\n')[1] || '').split('\n\n## Page text')[0];
  const props = g('properties') ? g('properties').split('; ') : [];
  return {
    title: (txt.match(/^# (.*)$/m) || [])[1] || '', maker: g('maker'), country: g('country'), sku: g('sku'),
    listed: g('listed'), props, desc, brandN: g('brand_materials'),
    txt: txt.split('## Page text\n')[1] || '', words: txt.split(/\s+/).filter(Boolean).length,
  };
}
const cardSlugs = html => [...html.matchAll(/class="card is-interactive" href="\/material\/([^"/]+)\/"/g)].map(m => m[1]);
const norm = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, ' ').trim();

(async () => {
  // ---- Stage 0: census
  const census = new Map(); // slug -> Set(channels)
  const perChannel = {};
  for (const ch of channels) {
    const seen = new Set();
    for (let p = 1; p <= 150; p++) {
      const html = await get(`${BASE}/material/?channel=${ch}&page=${p}`);
      await sleep(DELAY);
      const slugs = html ? cardSlugs(html) : [];
      const fresh = slugs.filter(s => !seen.has(s));
      if (!fresh.length) { perChannel[ch] = { pages: p - 1, cards: seen.size }; break; }
      fresh.forEach(s => { seen.add(s); if (!census.has(s)) census.set(s, new Set()); census.get(s).add(ch); });
      if (p === 150) perChannel[ch] = { pages: 150, cards: seen.size, WARNING: 'hit page cap' };
    }
    console.error(`channel ${ch}: ${JSON.stringify(perChannel[ch])}`);
  }
  fs.writeFileSync(path.join(outDir, 'census.tsv'),
    'slug\tchannels\n' + [...census].map(([s, c]) => `${s}\t${[...c].join(',')}`).join('\n') + '\n');
  fs.writeFileSync(path.join(outDir, 'census-counts.json'), JSON.stringify({ perChannel, union: census.size }, null, 1));
  console.error(`union: ${census.size}`);

  // ---- wiki titles for dedupe
  const wikiTitles = [];
  for (const d of ['Materials', 'Organizations']) {
    const dir = path.join(wikiDir, d);
    if (fs.existsSync(dir)) fs.readdirSync(dir).filter(f => f.endsWith('.md')).forEach(f => wikiTitles.push(norm(f.slice(0, -3))));
  }

  // ---- Stage 1: harvest
  const brandCache = new Map();
  const rows = [];
  const shape = [];
  let fetched = 0, resumed = 0;
  for (const [slug, chs] of census) {
    const file = path.join(outDir, 'pages', `${slug}.txt`);
    let rec; // {title, maker, country, sku, listed, props, desc, txt, words, jsonld, byline}
    if (fs.existsSync(file)) {
      rec = fromTxt(fs.readFileSync(file, 'utf8')); rec.jsonld = rec.desc ? 'ok' : 'MISSING'; rec.byline = rec.maker ? 'ok' : 'MISSING';
      resumed++;
    } else {
      const html = await get(`${BASE}/material/${slug}/`);
      await sleep(DELAY);
      if (!html) { shape.push(`${slug}\tFETCH-FAILED`); continue; }
      const ip = itemPage(html);
      const ent = (ip && ip.mainEntity) || {};
      const txt = compact(html);
      const by = txt.match(/by (.{2,120}?) · (.*?)(?: · ([A-Z]{3}\d+))? · Published (\d+ \w+ \d{4})/) || [];
      const props = (ent.additionalProperty || []).map(p => `${p.name}=${p.value}`);
      const body = readable(html);
      const start = body.search(/About this material/i);
      const prose = start >= 0 ? body.slice(start) : body;
      const maker = (ent.brand && ent.brand.name) || by[1] || '';
      // brand_materials is left blank in the bulk pass (one extra request per brand); fill it for candidates only.
      const out = [
        `# ${ent.name || slug}`, `url: ${BASE}/material/${slug}/`, `maker: ${maker}`, `country: ${by[2] || ''}`,
        `sku: ${ent.sku || by[3] || ''}`, `listed: ${by[4] || ''}`, `channels: ${[...chs].join(', ')}`,
        `category: ${ent.category || ''}`, `brand_url: ${(ent.brand && ent.brand.url) || ''}`, `brand_materials: `,
        `properties: ${props.join('; ')}`, '', '## Description (JSON-LD)', ent.description || '', '', '## Page text', prose, '',
      ].join('\n');
      fs.writeFileSync(file, out);
      rec = { title: ent.name || slug, maker, country: by[2] || '', sku: ent.sku || by[3] || '', listed: by[4] || '',
        props, desc: ent.description || '', txt, words: out.split(/\s+/).filter(Boolean).length,
        jsonld: ip ? 'ok' : 'MISSING', byline: by[1] ? 'ok' : 'MISSING', brandN: '' };
      fetched++;
    }
    const { title, maker, props, desc, txt } = rec;
    const prop = n => (props.find(p => p.startsWith(n + '=')) || '').split('=')[1] || '';
    shape.push(`${slug}\twords=${rec.words || 0}\tjsonld=${rec.jsonld}\tbyline=${rec.byline}\tdesc=${desc.length}`);

    const units = (txt.match(UNITS) || []).length;
    const certs = new Set(txt.match(CERTS) || []).size;
    const oneoff = (txt.match(ONEOFF) || []).length;
    const comm = (txt.match(COMMERCIAL) || []).length;
    const legal = LEGAL.test(maker) ? 1 : 0;
    const nt = norm(title), nm = norm(maker);
    const inWiki = wikiTitles.some(w => w && (nt.includes(w) || w.includes(nt) || (nm.length > 3 && nm === w))) ? 'Y' : '';
    const hay = norm(`${title} ${desc}`);
    const wanted = WANTED.filter(w => hay.includes(w)).join('|');
    const score = units + 3 * certs + 3 * legal + 2 * comm - 3 * oneoff;
    rows.push({
      slug, title, maker, country: rec.country, sku: rec.sku.replace(/\d+/g, ''), listed: rec.listed,
      ch: [...chs].length, rec: prop('Recycled content'), ren: prop('Renewable'), units, certs, oneoff, comm, legal, brandN: rec.brandN,
      inWiki, wanted, score, desc: desc.replace(/\s+/g, ' ').slice(0, 200),
    });
  }
  console.error(`stage 1: fetched ${fetched}, resumed from disk ${resumed}`);
  rows.sort((a, b) => b.score - a.score);
  const cols = ['slug', 'title', 'maker', 'country', 'sku', 'listed', 'ch', 'rec', 'ren', 'units', 'certs', 'oneoff', 'comm', 'legal', 'brandN', 'inWiki', 'wanted', 'score', 'desc'];
  fs.writeFileSync(path.join(outDir, 'index.tsv'), cols.join('\t') + '\n' + rows.map(r => cols.map(c => String(r[c]).replace(/\t/g, ' ')).join('\t')).join('\n') + '\n');
  // compact reading view: one line per material
  fs.writeFileSync(path.join(outDir, 'index.md'), rows.map(r =>
    `- ${r.slug} | ${r.maker} | ${r.country} | ${r.sku} ${r.listed} | ch${r.ch} u${r.units} c${r.certs} o${r.oneoff} m${r.comm} L${r.legal} b${r.brandN}${r.inWiki ? ' IN-WIKI' : ''}${r.wanted ? ' W:' + r.wanted : ''}${r.rec ? ' rec' + r.rec : ''} | ${r.desc}`).join('\n') + '\n');
  fs.writeFileSync(path.join(outDir, 'shape.txt'), shape.join('\n') + '\n');
  const bad = shape.filter(l => /MISSING|FAILED/.test(l) || +(l.match(/words=(\d+)/) || [0, 999])[1] < 150);
  console.error(`harvested ${rows.length}/${census.size}; shape problems: ${bad.length}`);
  bad.forEach(l => console.error('  ' + l));
})();
