const fs = require('fs');
const path = require('path');

const root = __dirname;
const rawDir = path.join(root, 'raw');
const outSweep = path.join(root, 'sweep');
const outTx = path.join(root, 'transcripts');
for (const d of [outSweep, outTx]) fs.mkdirSync(d, { recursive: true });

const rd = p => fs.readFileSync(p, 'utf8').replace(/^﻿/, '');
const manifest = JSON.parse(rd(path.join(root, 'manifest.json')));
const bySlug = {};
for (const m of manifest) bySlug[m.slug] = m;

function decode(s) {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;|&#8217;/g, "'")
    .replace(/&lsquo;|&#8216;/g, "'")
    .replace(/&ldquo;|&#8220;|&rdquo;|&#8221;/g, '"')
    .replace(/&mdash;|&#8212;/g, '—')
    .replace(/&ndash;|&#8211;/g, '–')
    .replace(/&hellip;|&#8230;/g, '…')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));
}

function toText(html) {
  let s = html;
  s = s.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  s = s.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  s = s.replace(/<!--[\s\S]*?-->/g, ' ');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<\/(p|div|li|h1|h2|h3|h4|h5|h6|tr|blockquote)>/gi, '\n');
  s = s.replace(/<li[^>]*>/gi, '\n- ');
  s = s.replace(/<[^>]+>/g, ' ');
  s = decode(s);
  s = s.replace(/[ \t ]+/g, ' ');
  s = s.replace(/ *\n */g, '\n');
  s = s.replace(/\n{3,}/g, '\n\n');
  return s.trim();
}

function links(html) {
  const out = [];
  const re = /<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html))) {
    const href = decode(m[1]);
    const txt = decode(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (!href || href.startsWith('#') || href.startsWith('mailto:')) continue;
    if (/futureecologies\.net\/(listen|support|about|contact|shop)/.test(href) && !txt) continue;
    out.push({ href, txt });
  }
  // dedupe
  const seen = new Set();
  return out.filter(l => {
    const k = l.href;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

const rows = [];
for (const f of fs.readdirSync(rawDir)) {
  if (!f.endsWith('.html')) continue;
  const slug = f.replace(/\.html$/, '');
  const html = rd(path.join(rawDir, f));
  const meta = bySlug[slug] || { title: slug, url: '', published: '' };

  // split at transcript anchor
  let idx = -1;
  const anchorRe = /<[^>]*\bid="transcript"[^>]*>/i;
  const am = html.match(anchorRe);
  if (am) idx = html.indexOf(am[0]);
  if (idx < 0) {
    const hm = html.match(/<(h[1-6]|strong|p)[^>]*>\s*(full\s+)?transcript\s*[:：]?\s*<\/\1>/i);
    if (hm) idx = html.indexOf(hm[0]);
  }
  const head = idx > 0 ? html.slice(0, idx) : html;
  const tail = idx > 0 ? html.slice(idx) : '';

  const headText = toText(head);
  const tailText = toText(tail);
  const ls = links(head);

  const sweep = [
    `# ${meta.title}`,
    `slug: ${slug}`,
    `url: ${meta.url}`,
    `published: ${meta.published}`,
    `has_transcript: ${tailText.length > 2000 ? 'yes' : 'no'}`,
    `transcript_chars: ${tailText.length}`,
    '',
    '## SHOW NOTES',
    headText,
    '',
    '## LINKED SOURCES',
    ...ls.map(l => `- ${l.txt || '(no text)'} :: ${l.href}`),
  ].join('\n');

  fs.writeFileSync(path.join(outSweep, slug + '.md'), sweep, 'utf8');
  if (tailText.length > 500) {
    fs.writeFileSync(
      path.join(outTx, slug + '.txt'),
      `# ${meta.title}\n${meta.url}#transcript\n\n${tailText}\n`,
      'utf8'
    );
  }
  rows.push({
    slug,
    title: meta.title,
    published: meta.published,
    notesChars: headText.length,
    txChars: tailText.length,
    nLinks: ls.length,
  });
}

rows.sort((a, b) => (a.published < b.published ? 1 : -1));
fs.writeFileSync(path.join(root, 'stats.json'), JSON.stringify(rows, null, 1), 'utf8');

const sum = k => rows.reduce((a, r) => a + r[k], 0);
console.log('episodes:', rows.length);
console.log('total show-notes chars:', sum('notesChars').toLocaleString());
console.log('total transcript chars:', sum('txChars').toLocaleString());
console.log('with transcript (>2k):', rows.filter(r => r.txChars > 2000).length);
console.log('total links:', sum('nLinks'));
console.log('\nbiggest transcripts:');
for (const r of [...rows].sort((a, b) => b.txChars - a.txChars).slice(0, 5))
  console.log(' ', r.slug, r.txChars);
console.log('\nno transcript:');
console.log(rows.filter(r => r.txChars <= 2000).map(r => r.slug).join(', '));
