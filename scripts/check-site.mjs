import fs from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(process.argv.slice(2).find((a) => !a.startsWith('--')) || '_site');

const COPY_RULES = [
  [/\bSort My Legacy\b|sortmylegacy|\bPass Down\b|passdown\.|EternaSafe|Uttaradhikari/i, 'names an indie competitor; compare only with established brands'],
  [/(?<!-)\bfree\b(?!-)/i, 'never call Collator free; competitor facts need an allowed phrase'],
  [/\btrials?\b|try (it )?free/i, 'there is no trial; say 15 records, then Collator Lifetime'],
  [/no cloud/i, 'say "stays on your phone", not "no cloud"'],
  [/never leaves? (your|the) phone|nothing (ever )?(goes|is sent|leaves) to (a|any) server/i, 'backups go to the user\'s own iCloud or Google Drive; say "no Collator server"'],
  [/encrypt/i, 'never claim encryption'],
  [/[—–]/, 'no em or en dashes'],
  [/[‘’“”]/, 'straight quotes only'],
  [/\b(delve|crucial|seamless(ly)?|robust|tapestry|testament|pivotal|vibrant|underscores?|showcas\w*|foster\w*|enhanc\w*|leverag\w*|utiliz\w*|empower\w*|streamlin\w*|effortless\w*|hassle|game.changer|peace of mind|rest assured|elevate|boasts?|meticulous\w*|in today's|whether you're|navigat\w* the|landscape|journey|worry.free|serves as|stands as)\b/i, 'AI vocabulary'],
  [/\bnot (just|only) [^.]{1,60}, but\b/i, '"not just X, but Y"'],
];

const WARN_RULES = [
  [/,\s[A-Za-z][^,.;:!?()]{0,30},\s(and|or)\s/, 'possible serial comma'],
];

const RIVALS = 'Soult|DigiLocker|Everplans|Trustworthy|GoodTrust|Bitwarden|1Password';
const COMPETITOR_FACTS = new Map([
  ['never call Collator free; competitor facts need an allowed phrase', new RegExp(RIVALS)],
  ['never claim encryption', new RegExp(`${RIVALS}|Apple|Google|KMS`)],
]);

const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];

const failures = [];
const warnings = [];
const fail = (file, msg) => failures.push(`${path.relative(SITE, file)}: ${msg}`);

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : [p];
});

const files = walk(SITE);
const pages = files.filter((f) => f.endsWith('.html'));
const texts = files.filter((f) => /\.(txt|xml)$/.test(f) && !f.includes(`${path.sep}assets${path.sep}`));

const visibleText = (html) => html
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
  .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, ' ')
  .replace(/<\/(p|h[1-6]|li|td|th|summary|a|dt|dd|figcaption|button|title)>|<br\s*\/?>/g, '\n')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#39;|&#x27;|&apos;/g, "'")
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/&nbsp;/g, ' ')
  .replace(/&#8377;/g, '₹')
  .replace(/[ \t]+/g, ' ');

const checkCopy = (file, text) => {
  const sentences = text.split(/\n|(?<=[.!?])\s+|\s-\s\[/);
  for (const s of sentences) {
    for (const [re, why] of COPY_RULES) {
      if (!re.test(s)) continue;
      if (COMPETITOR_FACTS.get(why)?.test(s) && !/Collator/.test(s)) continue;
      fail(file, `${why}: "${s.trim().slice(0, 140)}"`);
    }
    for (const [re, why] of WARN_RULES) {
      if (re.test(s) && !s.includes('"@')) warnings.push(`${path.relative(SITE, file)}: ${why}: "${s.trim().slice(0, 140)}"`);
    }
  }
};

const titles = new Map();
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const doubled = html.match(/&amp;(#\d+|#x[0-9a-f]+|[a-z]+);/i);
  if (doubled) fail(file, `double-escaped entity ${doubled[0]}`);
  const meta = [...html.matchAll(/<meta (?:name|property)="(?:description|og:[a-z:]+|twitter:[a-z:]+)"\s+content="([^"]*)"/g)].map((m) => m[1]).join('\n');
  checkCopy(file, visibleText(meta));
  if (/http-equiv="refresh"|<meta name="robots" content="noindex/.test(html)) continue;
  checkCopy(file, visibleText(html));

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) fail(file, `duplicate id "${id}"`);
  const ogUrl = html.match(/<meta property="og:url"\s+content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (ogUrl && canonical && ogUrl !== canonical) fail(file, `og:url ${ogUrl} differs from canonical ${canonical}`);

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim();
  if (!title) fail(file, 'missing <title>');
  if (!desc) fail(file, 'missing meta description');
  if (desc && desc.length > 170) fail(file, `meta description is ${desc.length} characters, over 170`);
  if (title && title.length > 75) fail(file, `title is ${title.length} characters, over 75`);
  if (title) titles.set(title, [...(titles.get(title) || []), file]);
  if (!/<link rel="canonical" href="https:\/\/collator\.app\//.test(html)) fail(file, 'missing canonical');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(file, `has ${h1} <h1> elements`);

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (e) { fail(file, `JSON-LD does not parse: ${e.message}`); }
  }

  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (!href.endsWith('/') && !path.extname(href)) fail(file, `internal link ${href} needs a trailing slash`);
    const target = path.join(SITE, href);
    const ok = fs.existsSync(target) && (fs.statSync(target).isFile() || fs.existsSync(path.join(target, 'index.html')));
    if (!ok) fail(file, `broken internal link ${href}`);
  }
}

for (const [title, list] of titles) {
  if (list.length > 1) fail(list[0], `title "${title}" is shared by ${list.length} pages`);
}

for (const file of texts) checkCopy(file, fs.readFileSync(file, 'utf8'));

const need = (rel, test, msg) => {
  const f = path.join(SITE, rel);
  if (!fs.existsSync(f)) return fail(f, 'missing');
  if (test && !test(fs.readFileSync(f, 'utf8'))) fail(f, msg);
};
need('robots.txt', (t) => AI_BOTS.every((b) => t.includes(`User-agent: ${b}`)) && t.includes('Sitemap: https://collator.app/sitemap.xml'), 'must name every AI crawler and the sitemap');
need('llms.txt', (t) => t.startsWith('# Collator'), 'must start with "# Collator"');
need('llms-full.txt', (t) => t.length > 5000, 'looks empty');
need('feed.xml', (t) => t.includes('<feed') && t.includes('<entry>'), 'must be an Atom feed with entries');
need('sitemap.xml', (t) => !t.includes('<loc>https://collator.app/get/'), 'must not list /get/');

if (process.argv.includes('--warn') && warnings.length) console.warn(warnings.join('\n'));

if (failures.length) {
  console.error(failures.join('\n'));
  console.error(`\ncheck-site: ${failures.length} problems in ${SITE}`);
  process.exit(1);
}
console.log(`check-site: ${pages.length} pages and ${texts.length} text files pass`);
