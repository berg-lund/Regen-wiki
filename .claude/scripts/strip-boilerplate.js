// Strip lines repeated across >=15% of files in a directory of text pages (site boilerplate). node strip-boilerplate.js <in-dir> <out-dir>
const fs=require('fs'),path=require('path');
const [,,dir,out]=process.argv; fs.mkdirSync(out,{recursive:true});
const files=fs.readdirSync(dir); const cnt={};
const data={};
for(const f of files){const ls=fs.readFileSync(path.join(dir,f),'utf8').split('\n').map(l=>l.trim()).filter(Boolean);data[f]=ls;for(const l of new Set(ls))cnt[l]=(cnt[l]||0)+1;}
const thr=Math.max(4,Math.floor(files.length*0.15));
for(const f of files){const keep=data[f].filter(l=>cnt[l]<thr);fs.writeFileSync(path.join(out,f),keep.join('\n'));console.log(keep.join(' ').split(/\s+/).length,f.slice(-60));}
