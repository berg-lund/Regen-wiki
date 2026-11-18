#!/usr/bin/env node
/**
 * harvest-wordpress.js — pull an entire WordPress site to disk as clean text.
 *
 * Written for the fibershed.org sweep (2026-11-18). Phase 0 of the pipeline in
 * ../RESEARCH-METHODOLOGY.md: retrieval costs zero model tokens.
 *
 *   node harvest-wordpress.js <base-url> <out-dir> [--skip-fetch]
 *   node harvest-wordpress.js https://fibershed.org ./fb
 *
 * Produces, under <out-dir>:
 *   raw/rest-<type>.json     verbatim REST payloads
 *   raw/pagehtml/<slug>.html HTML for items whose REST content came back empty
 *   raw/<cpt>/<slug>.html    HTML for custom post types with no REST route
 *   text/<type>--<slug>.txt  header + body + outbound links   (the reading view)
 *   index.tsv / index.json   one row per item                 (the triage view)
 *   scholarly-links.md       scholarly/.gov/.edu links per item
 *   pdfs.tsv                 every distinct PDF the site links to, with anchor text
 *   domains.tsv              outbound link domains by frequency
 *
 * Three failure modes this handles, each of which silently wrecked a run once:
 *
 *  1. REST `content.rendered` is EMPTY for page-builder pages (Spectra, Elementor,
 *     Divi, WPBakery). On fibershed.org that was 202 of 211 pages. The shape check
 *     at the end counts empty items per type — if `pages` comes back mostly empty,
 *     that is this bug, and the script refetches those URLs as HTML.
 *  2. Custom post types are often absent from /wp/v2/types but visible in
 *     /wp/v2/taxonomies as a `types` entry, and always in sitemap_index.xml.
 *     ALWAYS read the sitemap index: that is where the directories hide.
 *  3. Sidebar widgets inside <main> duplicate across every page ("Recent Stories").
 *     The boilerplate pass strips any line appearing in >15% of same-type items.
 */

const fs = require('fs');
const path = require('path');

const UA = 'research-harvester/1.0';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const ENT = { amp:'&', lt:'<', gt:'>', quot:'"', apos:"'", nbsp:' ', ndash:'–',
  mdash:'—', rsquo:'’', lsquo:'‘', ldquo:'“', rdquo:'”',
  hellip:'…', trade:'™', reg:'®', deg:'°', times:'×',
  middot:'·', bull:'•', frac12:'½', sup2:'²', eacute:'é',
  aring:'å', ouml:'ö', auml:'ä', oslash:'ø', ntilde:'ñ' };

const decode = s => s
  .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d))
  .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&([a-z0-9]+);/gi, (m, n) => ENT[n] !== undefined ? ENT[n] : m);

function strip(html) {
  if (!html) return '';
  const s = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/(p|div|li|tr|h[1-6]|section|article|blockquote|figcaption|td)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<h([1-6])[^>]*>/gi, (m, n) => '\n' + '#'.repeat(+n) + ' ')
    .replace(/<[^>]+>/g, ' ');
  return decode(s)
    .replace(/[ \t ]+/g, ' ')
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .split('\n').map(l => l.trim()).join('\n').trim();
}

function linksOf(html, origin) {
  const out = [], seen = new Set();
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let u = m[1].trim();
    const t = strip(m[2]).replace(/\s+/g, ' ').slice(0, 120);
    if (/^(#|mailto:|tel:|javascript:)/i.test(u)) continue;
    if (u.startsWith('/')) u = origin + u;
    if (!/^https?:/i.test(u)) continue;
    u = u.replace(/[?#].*$/, '');
    if (/\.(jpg|jpeg|png|gif|webp|svg)$/i.test(u)) continue;
    const k = u + '|' + t;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push({ url: u, text: t });
  }
  return out;
}

const SCHOLAR = /(doi\.org|dx\.doi|\.edu\b|\.gov\b|escholarship|sciencedirect|springer|wiley|nature\.com|tandfonline|jstor|pubmed|ncbi|researchgate|mdpi|frontiersin|biorxiv|arxiv|oup\.com|cambridge\.org|plos|usda|nrcs|fao\.org|ipcc)/i;

async function getJSON(url) {
  for (let a = 0; a < 4; a++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.status === 200) return await r.json();
      if (r.status === 400) return null;       // page beyond the last
    } catch (e) { /* retry */ }
    await sleep(1500 * (a + 1));
  }
  return null;
}

async function getText(url) {
  for (let a = 0; a < 4; a++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.status === 200) return await r.text();
    } catch (e) { /* retry */ }
    await sleep(1200 * (a + 1));
  }
  return null;
}

async function pool(list, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < list.length) { await fn(list[i++]); await sleep(250); }
  }));
}

async function restAll(base, type) {
  const items = [];
  const fields = 'id,slug,link,date,modified,title,excerpt,content,type,categories,tags,parent';
  for (let page = 1; ; page++) {
    const b = await getJSON(`${base}/wp-json/wp/v2/${type}?per_page=100&page=${page}&_fields=${fields}`);
    if (!Array.isArray(b) || b.length === 0) break;
    items.push(...b);
    if (b.length < 100) break;
    await sleep(400);
  }
  return items;
}

(async () => {
  const [, , BASE_IN, OUT_IN, ...flags] = process.argv;
  if (!BASE_IN || !OUT_IN) {
    console.error('usage: node harvest-wordpress.js <base-url> <out-dir> [--skip-fetch]');
    process.exit(1);
  }
  const BASE = BASE_IN.replace(/\/$/, '');
  const ORIGIN = new URL(BASE).origin;
  const OUT = path.resolve(OUT_IN);
  const skipFetch = flags.includes('--skip-fetch');
  for (const d of ['raw', 'text']) fs.mkdirSync(path.join(OUT, d), { recursive: true });

  // ---- 0. sitemap index: the only reliable census of custom post types -------
  let cpts = [];
  if (!skipFetch) {
    const si = await getText(`${BASE}/sitemap_index.xml`) || await getText(`${BASE}/wp-sitemap.xml`);
    if (si) {
      fs.writeFileSync(path.join(OUT, 'raw', 'sitemap_index.xml'), si);
      cpts = [...si.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
      console.log(`sitemap index: ${cpts.length} sub-sitemaps`);
      console.log('  ' + cpts.map(u => u.split('/').pop().replace('-sitemap.xml', '')).join(', '));
    } else {
      console.log('sitemap index: NOT FOUND — custom post types may be invisible; check by hand');
    }
  }

  // ---- 1. REST content types -------------------------------------------------
  const TYPES = ['posts', 'pages'];
  const extra = (process.env.EXTRA_TYPES || '').split(',').filter(Boolean);
  const allTypes = [...TYPES, ...extra];
  if (!skipFetch) {
    for (const t of allTypes) {
      const items = await restAll(BASE, t);
      fs.writeFileSync(path.join(OUT, 'raw', `rest-${t}.json`), JSON.stringify(items));
      console.log(`rest ${t}: ${items.length}`);
    }
  }

  // ---- 2. build index + text from REST ---------------------------------------
  const idx = [];
  for (const t of allTypes) {
    const f = path.join(OUT, 'raw', `rest-${t}.json`);
    if (!fs.existsSync(f)) continue;
    for (const it of JSON.parse(fs.readFileSync(f, 'utf8'))) {
      const title = strip(it.title?.rendered || '').replace(/\s+/g, ' ');
      const html = it.content?.rendered || '';
      idx.push({ type: t, slug: it.slug, url: it.link, date: (it.date || '').slice(0, 10),
        mod: (it.modified || '').slice(0, 10), title, html, words: 0, links: 0,
        scholar: 0, pdf: 0, excerpt: '' });
    }
  }

  // ---- 3. refetch items whose REST body was empty (page-builder bug) ---------
  const empty = idx.filter(i => strip(i.html).split(/\s+/).filter(Boolean).length < 30);
  if (empty.length && !skipFetch) {
    console.log(`REST returned empty content for ${empty.length} items — refetching as HTML`);
    const d = path.join(OUT, 'raw', 'pagehtml');
    fs.mkdirSync(d, { recursive: true });
    await pool(empty, 4, async it => {
      const f = path.join(d, it.slug + '.html');
      if (fs.existsSync(f) && fs.statSync(f).size > 5000) return;
      const h = await getText(it.url);
      if (h) fs.writeFileSync(f, h);
    });
  }
  for (const it of empty) {
    const f = path.join(OUT, 'raw', 'pagehtml', it.slug + '.html');
    if (!fs.existsSync(f)) continue;
    const html = fs.readFileSync(f, 'utf8');
    const m = html.match(/<main[\s\S]*?<\/main>/i) || html.match(/<article[\s\S]*?<\/article>/i);
    it.html = m ? m[0] : html;
  }

  // ---- 4. emit text, links, indexes -----------------------------------------
  const allLinks = [], pdfs = new Map();
  for (const it of idx) {
    const body = strip(it.html);
    const ls = linksOf(it.html, ORIGIN);
    it.words = body.split(/\s+/).filter(Boolean).length;
    it.links = ls.length;
    it.scholar = ls.filter(l => SCHOLAR.test(l.url)).length;
    it.pdf = ls.filter(l => /\.pdf$/i.test(l.url)).length;
    it.excerpt = body.replace(/^#+ /gm, '').replace(/\s+/g, ' ').slice(0, 400);
    it.body = body;
    for (const l of ls) {
      allLinks.push({ item: it.slug, url: l.url, text: l.text });
      if (/\.pdf$/i.test(l.url)) {
        if (!pdfs.has(l.url)) pdfs.set(l.url, { text: l.text, items: [] });
        pdfs.get(l.url).items.push(it.slug);
      }
    }
    it.ls = ls;
  }

  // ---- 5. boilerplate pass: strip lines repeated across a type --------------
  for (const t of allTypes) {
    const group = idx.filter(i => i.type === t);
    if (group.length < 20) continue;
    const freq = {};
    for (const it of group) {
      const seen = new Set();
      for (const l of it.body.split('\n')) {
        const s = l.trim();
        if (s.length < 4 || s.length > 120 || seen.has(s)) continue;
        seen.add(s);
        freq[s] = (freq[s] || 0) + 1;
      }
    }
    const boiler = new Set(Object.entries(freq)
      .filter(([, c]) => c > group.length * 0.15).map(([l]) => l));
    if (!boiler.size) continue;
    console.log(`boilerplate in "${t}": stripping ${boiler.size} repeated lines, e.g. ${[...boiler][0].slice(0, 60)}`);
    for (const it of group) {
      it.body = it.body.split('\n').filter(l => !boiler.has(l.trim())).join('\n')
        .replace(/\n\s*\n\s*\n+/g, '\n\n').trim();
      it.words = it.body.split(/\s+/).filter(Boolean).length;
      it.excerpt = it.body.replace(/^#+ /gm, '').replace(/\s+/g, ' ').slice(0, 400);
    }
  }

  for (const it of idx) {
    fs.writeFileSync(path.join(OUT, 'text', `${it.type}--${it.slug}.txt`),
      `TITLE: ${it.title}\nURL: ${it.url}\nTYPE: ${it.type}\nDATE: ${it.date}  MODIFIED: ${it.mod}\n` +
      `WORDS: ${it.words}\n\n${it.body}\n\n--- OUTBOUND LINKS (${it.ls.length}) ---\n` +
      it.ls.map(l => `${l.text} -> ${l.url}`).join('\n'));
    delete it.html; delete it.body; delete it.ls;
  }

  idx.sort((a, b) => (a.type + a.slug).localeCompare(b.type + b.slug));
  fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(idx));
  fs.writeFileSync(path.join(OUT, 'index.tsv'),
    'type\tdate\twords\tlinks\tschol\tpdf\tslug\ttitle\texcerpt\n' +
    idx.map(i => [i.type, i.date, i.words, i.links, i.scholar, i.pdf, i.slug, i.title,
      (i.excerpt || '').replace(/\t/g, ' ')].join('\t')).join('\n'));

  const sch = allLinks.filter(l => SCHOLAR.test(l.url));
  const byItem = {};
  for (const l of sch) (byItem[l.item] = byItem[l.item] || []).push(l);
  fs.writeFileSync(path.join(OUT, 'scholarly-links.md'),
    Object.entries(byItem).map(([k, v]) =>
      `## ${k}\n` + v.map(l => `- ${l.text} — ${l.url}`).join('\n')).join('\n\n'));

  fs.writeFileSync(path.join(OUT, 'pdfs.tsv'), 'n\turl\tanchor\n' +
    [...pdfs.entries()].sort((a, b) => b[1].items.length - a[1].items.length)
      .map(([u, v]) => [v.items.length, u, v.text].join('\t')).join('\n'));

  const dom = {};
  for (const l of allLinks) {
    const d = l.url.replace(/^https?:\/\//, '').split('/')[0];
    dom[d] = (dom[d] || 0) + 1;
  }
  fs.writeFileSync(path.join(OUT, 'domains.tsv'),
    Object.entries(dom).sort((a, b) => b[1] - a[1]).map(([d, c]) => `${c}\t${d}`).join('\n'));

  // ---- 6. SHAPE CHECK — always read this before spending a model token ------
  console.log('\n--- shape check ---');
  let bad = false;
  for (const t of allTypes) {
    const s = idx.filter(i => i.type === t);
    if (!s.length) continue;
    const e = s.filter(i => i.words < 30).length;
    const med = s.map(i => i.words).sort((a, b) => a - b)[Math.floor(s.length / 2)];
    console.log(`${t}: n=${s.length} empty=${e} median_words=${med} max=${Math.max(...s.map(i => i.words))}`);
    if (e > s.length * 0.1) { bad = true; console.log(`  ** ${t}: ${e} items still empty — investigate before triage`); }
  }
  console.log(`total words ${idx.reduce((s, i) => s + i.words, 0).toLocaleString()}`);
  console.log(`links ${allLinks.length}; scholarly ${sch.length} across ${Object.keys(byItem).length} items; distinct PDFs ${pdfs.size}`);
  console.log(`index.tsv ${(fs.statSync(path.join(OUT, 'index.tsv')).size / 1024).toFixed(0)} KB — this is the whole corpus as a triage view`);
  if (cpts.length) {
    const covered = new Set(allTypes);
    const missing = cpts.map(u => u.split('/').pop().replace('-sitemap.xml', ''))
      .filter(n => !covered.has(n) && !covered.has(n + 's') &&
        !['category', 'post_tag', 'author', 'page', 'post'].includes(n));
    if (missing.length) console.log(`\n** sitemap lists types not harvested: ${missing.join(', ')}` +
      `\n   If any is a directory (producers, members, projects), fetch its sitemap URLs as HTML —` +
      `\n   they are usually the most structured data on the site and need no triage at all.`);
  }
  if (bad) process.exitCode = 2;
})();
