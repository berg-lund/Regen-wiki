// Harvest a Squarespace site to disk. node harvest.js <sitemap.xml> <outdir> <base>
const fs = require('fs'), path = require('path');
const [,, sitemapPath, outDir, base] = process.argv;

const rawDir = path.join(outDir, 'raw'), txtDir = path.join(outDir, 'text');
for (const d of [rawDir, txtDir]) fs.mkdirSync(d, { recursive: true });

const xml = fs.readFileSync(sitemapPath, 'utf8');
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

const ents = { amp:'&', lt:'<', gt:'>', quot:'"', apos:"'", nbsp:' ', '#39':"'", rsquo:'’', lsquo:'‘', ldquo:'“', rdquo:'”', mdash:'—', ndash:'–', hellip:'…' };
const decode = s => s.replace(/&(#x?[0-9a-fA-F]+|\w+);/g, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
  return ents[e] !== undefined ? ents[e] : m;
});

function toText(html) {
  let h = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
  h = h.replace(/<\/(p|div|h[1-6]|li|tr|section|article|blockquote)>/gi, '\n');
  h = h.replace(/<br\s*\/?>/gi, '\n').replace(/<li[^>]*>/gi, '\n- ');
  h = h.replace(/<[^>]+>/g, ' ');
  return decode(h).replace(/[ \t ]+/g, ' ').replace(/\n\s*\n\s*\n+/g, '\n\n').split('\n').map(l => l.trim()).filter((l, i, a) => !(l === '' && a[i-1] === '')).join('\n').trim();
}

function links(html, pageUrl) {
  return [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m => {
    let href = decode(m[1]);
    try { href = new URL(href, pageUrl).href; } catch { }
    return { href, text: toText(m[2]).replace(/\s+/g, ' ').slice(0, 120) };
  });
}

(async () => {
  const index = [], allLinks = [];
  for (const url of locs) {
    const slug = (new URL(url).pathname.replace(/^\/|\/$/g, '') || 'home').replace(/[^a-z0-9._-]/gi, '_');
    let html = '';
    try {
      const r = await fetch(url, { headers: { 'user-agent': 'regen-wiki-harvester' } });
      html = await r.text();
    } catch (e) { console.error('FAIL', url, e.message); continue; }
    fs.writeFileSync(path.join(rawDir, slug + '.html'), html);
    // prefer <main>
    const main = html.match(/<main[\s\S]*?<\/main>/i);
    const body = main ? main[0] : html;
    const text = toText(body);
    fs.writeFileSync(path.join(txtDir, slug + '.txt'), text);
    const ls = links(body, url);
    ls.forEach(l => allLinks.push({ slug, ...l }));
    const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [,''])[1];
    index.push({ slug, url, title: decode(title).trim(), words: text.split(/\s+/).filter(Boolean).length, links: ls.length, excerpt: text.replace(/\s+/g, ' ').slice(0, 400) });
    await new Promise(r => setTimeout(r, 300));
  }
  fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index, null, 1));
  fs.writeFileSync(path.join(outDir, 'index.md'),
    index.sort((a,b)=>b.words-a.words).map(i => `## ${i.slug} (${i.words}w, ${i.links} links)\n${i.title}\n${i.url}\n${i.excerpt}\n`).join('\n'));
  fs.writeFileSync(path.join(outDir, 'links.tsv'), allLinks.map(l => [l.slug, l.href, l.text].join('\t')).join('\n'));
  const ext = [...new Set(allLinks.filter(l => !/thegreatgreenwall\.org/.test(l.href) && /^https?:/.test(l.href)).map(l => l.href))];
  fs.writeFileSync(path.join(outDir, 'external.tsv'), ext.sort().join('\n'));
  const pdfs = [...new Set(allLinks.filter(l => /\.pdf(\?|$)/i.test(l.href)).map(l => l.href + '\t' + l.text))];
  fs.writeFileSync(path.join(outDir, 'pdfs.tsv'), pdfs.sort().join('\n'));
  console.log('pages', index.length, 'links', allLinks.length, 'external', ext.length, 'pdfs', pdfs.length);
  console.log('thin pages (<30w):', index.filter(i => i.words < 30).map(i => i.slug).join(', '));
})();
