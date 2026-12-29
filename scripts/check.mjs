// Serves dist/ in the folder it was built for (BASE_PATH) and, again, in another one, follows every link, image and font
// from the first pages and fails on anything that does not answer. Also checks that the pages ask nothing of other sites,
// run no script, that every picture has an alternative text, and that each page has its canonical address, sharing image and place
// in the sitemap, and all of them name files that exist.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { serve } from './serve.mjs';

const root = 'dist';
const site = (process.env.SITE || 'https://prometeo-studio.github.io').replace(/\/$/, '');
const base = `/${(process.env.BASE_PATH ?? '/').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
/** Other sites a page may link to. Nothing is ever loaded from them. */
const EXTERNAL = [
  'https://docs.github.com/',
  'https://research.checkpoint.com/2025/minecraft-mod-malware-stargazers/',
  'https://github.com/trigram-mrp/fractureiser',
];
/** The only address a page may offer to write to. */
const MAIL = 'mailto:prometeostudio@proton.me';
const failures = new Set();

const pages = (folder) =>
  readdirSync(folder, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? pages(join(folder, entry.name)) : entry.name.endsWith('.html') ? [join(folder, entry.name)] : []
  );

function references(type, text) {
  if (type.includes('css')) return [...text.matchAll(/url\(["']?([^)"']+)["']?\)/g)].map((m) => ({ address: m[1], loads: true }));
  const found = [];
  for (const [, element, attributes] of text.matchAll(/<([a-z]+)\b([^>]*)>/g)) {
    for (const [, name, value] of attributes.matchAll(/\b(href|src|srcset)="([^"]*)"/g)) {
      const loads = name !== 'href' || (element === 'link' && !/rel="(canonical|alternate)"/.test(attributes));
      const list = name === 'srcset' ? value.split(',').map((entry) => entry.trim().split(/\s+/)[0]) : [value];
      for (const address of list) found.push({ address, loads });
    }
  }
  return found;
}

function inSite(address) {
  if (!address.startsWith(site)) return false;
  const path = address.slice(site.length + 1);
  if (!existsSync(join(root, path.endsWith('/') || !path ? `${path}index.html` : path))) failures.add(`missing: ${address}`);
  return true;
}

async function crawl(prefix, port, start) {
  const server = await serve(root, port, prefix);
  const origin = `http://127.0.0.1:${port}`;
  const seen = new Set();
  const bodies = new Map();
  const anchors = [];
  const queue = start.map((path) => ({ url: `${origin}${prefix}${path}`, from: 'start' }));
  while (queue.length) {
    const { url, from } = queue.pop();
    const address = url.split('#')[0];
    if (seen.has(address)) continue;
    seen.add(address);
    const response = await fetch(address);
    const type = response.headers.get('content-type');
    const body = await response.text();
    if (!response.ok) {
      failures.add(`${response.status} ${address.slice(origin.length)} (from ${from})`);
      continue;
    }
    if (!/html|css/.test(type)) continue;
    const name = address.slice(origin.length);
    bodies.set(address, body);
    // Data for search engines (JSON-LD) is not a script that runs, and must be whole.
    const code = body.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (_, text) => {
      try {
        JSON.parse(text, (_, value) => (typeof value === 'string' && inSite(value.split('#')[0]), value));
      } catch {
        failures.add(`broken data in ${name}`);
      }
      return '';
    });
    if (/<script\b/i.test(code)) failures.add(`script in ${name}`);
    if (/html/.test(type)) {
      // Without what is quoted, so that a text cannot look like an attribute.
      const tags = [...code.matchAll(/<[a-z][^\s>]*((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)].map(([tag, attributes]) => [tag, attributes.replace(/"[^"]*"|'[^']*'/g, '')]);
      if (tags.some(([, attributes]) => /\son[a-z]+\s*=/i.test(attributes))) failures.add(`handler in ${name}`);
      if (tags.some(([tag, attributes]) => /^<img\b/i.test(tag) && !/\salt\b/i.test(attributes))) failures.add(`picture without alt in ${name}`);
    }
    for (const { address: next, loads } of references(type, body)) {
      if (/^https?:/.test(next)) {
        if (inSite(next)) continue;
        if (loads || !EXTERNAL.some((allowed) => next.startsWith(allowed))) failures.add(`other site: ${next} in ${name}`);
      } else if (next.startsWith('mailto:')) {
        if (next !== MAIL) failures.add(`another address: ${next} in ${name}`);
      } else if (!next.startsWith('data:')) {
        const target = new URL(next, address);
        const hash = target.hash.slice(1);
        if (hash) anchors.push({ page: target.href.split('#')[0], hash, name });
        // Opened from disk, a link to a folder shows its list of files.
        if (target.pathname.endsWith('/')) failures.add(`link to a folder: ${next} in ${name}`);
        queue.push({ url: target.href, from: name });
      }
    }
  }
  for (const { page, hash, name } of anchors) {
    if (bodies.has(page) && !bodies.get(page).includes(`id="${hash}"`)) failures.add(`no #${hash} in ${page.slice(origin.length)} (from ${name})`);
  }
  server.close();
  return seen.size;
}

const all = pages(root).map((file) => file.slice(root.length + 1));
const relativePages = all.filter((path) => path !== '404.html');
const published = await crawl(base, 8101, [...relativePages, '404.html', 'sitemap.xml', 'robots.txt']);
const elsewhere = await crawl('/another/place/', 8102, ['index.html', 'es/index.html']);
const listed = [...readFileSync(join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, address]) => address);
for (const address of listed) {
  if (!inSite(address)) failures.add(`sitemap: ${address}`);
}
const shown = new Map();
for (const path of relativePages) {
  const text = readFileSync(join(root, path), 'utf8');
  const address = `${site}/${path.replace(/index\.html$/, '')}`;
  if (!listed.includes(address)) failures.add(`not in the sitemap: ${path}`);
  if (!text.includes(`<link rel="canonical" href="${address}"`)) failures.add(`canonical address missing or of another page in ${path}`);
  const picture = text.match(/property="og:image" content="([^"]*)"/)?.[1];
  if (!picture || !inSite(picture)) failures.add(`no sharing picture in ${path}`);
  // What a search result shows, and is cut when it is longer.
  const title = text.match(/<title>([^<]*)</)[1];
  const description = text.match(/name="description" content="([^"]*)"/)[1];
  if (title.length > 65) failures.add(`title of ${title.length} characters in ${path}`);
  if (description.length < 70 || description.length > 170) failures.add(`description of ${description.length} characters in ${path}`);
  if ([...text.matchAll(/<h1\b/g)].length !== 1) failures.add(`not one h1 in ${path}`);
  for (const seen of [title, description]) {
    if (shown.has(seen)) failures.add(`${path} and ${shown.get(seen)} share: ${seen}`);
    shown.set(seen, path);
  }
}

if (failures.size) {
  console.error([...failures].join('\n'));
  process.exit(1);
}
console.log(`${base}: ${relativePages.length + 1} pages, ${published} addresses; in another folder ${elsewhere}; no broken link`);
