/**
 * SEO quality gate (see .claude/skills/validate-seo). Reads server HTML only, no JavaScript.
 * Usage: node scripts/validate-seo.mjs [baseUrl]. Start the built app first.
 */
const base = new URL(process.argv[2] ?? 'http://localhost:3000').origin;
const SITE = 'https://www.rebuildgroup.net';
const SECTIONS = ['services', 'locations', 'projects', 'properties'];

/** JSON-LD types each page must carry, with the minimum count of each. */
const SITE_JSON_LD = { Organization: 1, WebSite: 1, LocalBusiness: 2 };
const expectedJsonLd = (path) =>
  path.startsWith('/services/') ? { ...SITE_JSON_LD, Service: 1 } : SITE_JSON_LD;

const failures = [];
const fail = (where, message) => failures.push(`${where}: ${message}`);

const get = (path) => fetch(base + path, { redirect: 'manual' });
const decode = (text) =>
  text
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');

/** Attributes of every `<name ...>` tag. */
function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, 'gi'))].map((match) =>
    Object.fromEntries(
      [...match[1].matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map((pair) => [
        pair[1].toLowerCase(),
        decode(pair[2] ?? ''),
      ]),
    ),
  );
}

/** robots.txt groups: the user agents named and their allow/disallow rules. */
function robotsGroups(text) {
  const groups = [];
  let group;
  for (const line of text.split(/\r?\n/)) {
    const match = /^\s*(user-agent|allow|disallow)\s*:\s*([^#]*)/i.exec(line);
    if (!match) continue;
    const key = match[1].toLowerCase();
    const value = match[2].trim();
    if (key === 'user-agent') {
      if (!group || group.rules.length > 0) groups.push((group = { agents: [], rules: [] }));
      group.agents.push(value.toLowerCase());
    } else if (group) {
      group.rules.push({ allow: key === 'allow', pattern: value });
    }
  }
  return groups;
}

/** The disallow rule blocking `path` for `agent`: the longest match wins, and allow wins a tie. */
function blockingRule(groups, agent, path) {
  const named = groups.filter((group) => group.agents.includes(agent));
  const matching = (named.length > 0 ? named : groups.filter((g) => g.agents.includes('*')))
    .flatMap((group) => group.rules)
    .filter(({ pattern }) => {
      if (!pattern) return false;
      const source = pattern
        .replace(/\$$/, '')
        .split('*')
        .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('.*');
      return new RegExp(`^${source}${pattern.endsWith('$') ? '$' : ''}`).test(path);
    })
    .sort((a, b) => b.pattern.length - a.pattern.length || Number(b.allow) - Number(a.allow));
  return matching[0] && !matching[0].allow ? matching[0].pattern : undefined;
}

/** Every `@type` in the parsed JSON-LD, counted. */
function countTypes(node, counts) {
  if (!node || typeof node !== 'object') return counts;
  for (const type of [node['@type'] ?? []].flat()) counts[type] = (counts[type] ?? 0) + 1;
  for (const value of Object.values(node)) countTypes(value, counts);
  return counts;
}

function parse(path, raw) {
  const jsonLd = [
    ...raw.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((match) => match[1]);
  const html = raw.replace(/<script\b[\s\S]*?<\/script>/g, '');
  const meta = tags(html, 'meta');
  const content = (key) =>
    meta.find((tag) => tag.name === key || tag.property === key)?.content ?? '';
  const links = new Set();
  for (const { href } of tags(html, 'a')) {
    if (href === undefined) continue;
    if (href.startsWith('tel:')) fail(path, 'has a tel: link');
    const url = new URL(href, base + path);
    if (url.origin === base || url.origin === SITE) links.add(url.pathname);
  }
  return {
    html,
    jsonLd,
    links,
    images: tags(html, 'img'),
    title: decode(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? ''),
    description: content('description'),
    robots: content('robots'),
    ogTitle: content('og:title'),
    ogImage: content('og:image'),
    twitterCard: content('twitter:card'),
    canonical: tags(html, 'link').find((tag) => tag.rel === 'canonical')?.href ?? '',
  };
}

const robots = await get('/robots.txt');
const robotsText = await robots.text();
if (robots.status !== 200) fail('/robots.txt', `status ${robots.status}`);
if (!robotsText.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('/robots.txt', 'no sitemap line');
if (/^Disallow:\s*\/\s*$/m.test(robotsText)) fail('/robots.txt', 'blocks the whole site');

const sitemap = await get('/sitemap.xml');
if (sitemap.status !== 200) fail('/sitemap.xml', `status ${sitemap.status}`);
const locs = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length === 0) fail('/sitemap.xml', 'no URLs');
for (const loc of locs) if (!loc.startsWith(SITE)) fail('/sitemap.xml', `wrong host: ${loc}`);
const listed = new Set(locs.map((loc) => new URL(loc).pathname));
const groups = robotsGroups(robotsText);
for (const path of listed) {
  for (const agent of ['*', 'googlebot']) {
    const rule = blockingRule(groups, agent, path);
    if (rule) fail('/robots.txt', `"Disallow: ${rule}" blocks ${path} for ${agent}`);
  }
}

const pages = new Map();
const queue = [...listed];
const seen = new Set(queue);
while (queue.length > 0) {
  const path = queue.shift();
  const response = await get(path);
  if (response.status >= 300 && response.status < 400) {
    if (listed.has(path)) fail(path, 'listed in the sitemap but redirects');
    else fail(path, `internal link redirects to ${response.headers.get('location')}`);
    continue;
  }
  if (response.status !== 200) {
    fail(path, `status ${response.status}`);
    continue;
  }
  if (!response.headers.get('content-type')?.includes('text/html')) continue;
  const page = parse(path, await response.text());
  page.robotsHeader = response.headers.get('x-robots-tag') ?? '';
  pages.set(path, page);
  for (const link of page.links) {
    if (seen.has(link) || /^\/(api|admin|_next)(\/|$)/.test(link)) continue;
    seen.add(link);
    queue.push(link);
  }
}

const titles = new Map();
const descriptions = new Map();
for (const [path, page] of pages) {
  const noindex = /noindex|\bnone\b/i.test(`${page.robots},${page.robotsHeader}`);
  if (listed.has(path) && noindex) fail(path, 'in the sitemap but noindex');
  if (!listed.has(path) && !noindex) fail(path, 'indexable but missing from the sitemap');
  const missingAlt = page.images.filter((image) => image.alt === undefined).length;
  if (missingAlt) fail(path, `${missingAlt} image(s) without alt`);
  const types = {};
  for (const block of page.jsonLd) {
    try {
      countTypes(JSON.parse(block), types);
    } catch {
      fail(path, 'JSON-LD does not parse');
    }
    if (/"telephone"/.test(block)) fail(path, 'JSON-LD contains a telephone');
  }
  if (!listed.has(path)) continue;

  for (const [type, minimum] of Object.entries(expectedJsonLd(path))) {
    const found = types[type] ?? 0;
    if (found < minimum) fail(path, `JSON-LD ${type}: expected ${minimum}, found ${found}`);
  }

  const expected = path === '/' ? SITE : SITE + path;
  if (page.canonical.replace(/\/$/, '') !== expected) fail(path, `canonical "${page.canonical}"`);
  for (const [value, store, label] of [
    [page.title, titles, 'title'],
    [page.description, descriptions, 'description'],
  ]) {
    if (!value) fail(path, `no ${label}`);
    else if (store.has(value)) fail(path, `same ${label} as ${store.get(value)}`);
    else store.set(value, path);
  }
  const headings = (page.html.match(/<h1\b/g) ?? []).length;
  if (headings !== 1) fail(path, `${headings} H1 elements`);
  // A heading inside a streamed hidden block is invisible without JavaScript.
  const hidden = page.html.indexOf('<div hidden id="S:');
  if (hidden !== -1 && page.html.indexOf('<h1') > hidden) fail(path, 'content hidden without JS');
  if (!page.ogTitle || !page.twitterCard) fail(path, 'missing social tags');
  if (!page.ogImage.startsWith(`${SITE}/`)) fail(path, `og:image "${page.ogImage}"`);
  else {
    const image = await get(new URL(page.ogImage).pathname);
    if (image.status !== 200) fail(path, `og:image status ${image.status}`);
  }
  if (path !== '/' && ![...pages].some(([from, p]) => from !== path && p.links.has(path))) {
    fail(path, 'orphan: no internal link');
  }
}

/** Each image URL once, with the first page that uses it. */
const images = new Map();
for (const [path, page] of pages) {
  for (const image of page.images) {
    const sources = [image.src, image.srcset?.trim().split(/\s+/)[0]];
    if (!image.src) fail(path, 'image without src');
    for (const source of sources) {
      if (!source || source.startsWith('data:')) continue;
      const url = new URL(source, base + path);
      const target = url.origin === SITE ? base + url.pathname + url.search : url.href;
      if (!images.has(target)) images.set(target, path);
    }
  }
}
for (const [url, path] of images) {
  try {
    const response = await fetch(url);
    const type = response.headers.get('content-type') ?? '';
    await response.body?.cancel();
    if (response.status !== 200) fail(path, `broken image (status ${response.status}): ${url}`);
    else if (!type.startsWith('image/')) fail(path, `image served as "${type}": ${url}`);
  } catch {
    fail(path, `image request failed: ${url}`);
  }
}

for (const section of SECTIONS) {
  const path = `/${section}/seo-check-unknown-slug`;
  const { status } = await get(path);
  if (status !== 404) fail(path, `expected 404, got ${status}`);
}

console.log(
  `Checked ${pages.size} pages, ${listed.size} in the sitemap, ${seen.size} internal paths, ${images.size} image URLs.`,
);
if (failures.length > 0) {
  console.error(failures.join('\n'));
  console.error(`${failures.length} failure(s).`);
  process.exit(1);
}
console.log('SEO checks passed.');
