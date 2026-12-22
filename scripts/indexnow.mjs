import fs from 'node:fs';
import path from 'node:path';

const keyFile = fs.readdirSync('src/indexnow').find((f) => f.endsWith('.txt'));
const key = path.basename(keyFile, '.txt');
const urls = [...fs.readFileSync('_site/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'collator.app', key, keyLocation: `https://collator.app/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
if (res.status >= 300) process.exit(1);
