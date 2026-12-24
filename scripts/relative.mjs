// Turns the root-absolute addresses of the built pages into relative ones that name the file, so that the site works at the
// root of a domain, in any folder of it and opened from disk. 404.html is served for any address, at any depth, so there
// the addresses are prefixed with BASE_PATH, the folder the site is published in.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const root = 'dist';
const base = `/${(process.env.BASE_PATH ?? '/').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');

const files = (folder) =>
  readdirSync(folder, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(folder, entry.name)) : [join(folder, entry.name)]
  );

/** `/security/#top` becomes `../security/index.html#top` from a page one folder down. */
function rewrite(address, file) {
  const [, path, rest] = address.match(/^([^?#]*)(.*)$/);
  const named = path.endsWith('/') ? `${path}index.html` : path;
  if (file === join(root, '404.html')) return `${base}${named.slice(1)}${rest}`;
  const target = relative(dirname(file), join(root, named)) || 'index.html';
  return `${target}${rest}`;
}

for (const file of files(root)) {
  if (file.endsWith('.html')) {
    const text = readFileSync(file, 'utf8')
      .replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g, (_, name, address) => `${name}="${rewrite(address, file)}"`)
      .replace(/\b(srcset|imagesrcset)="([^"]*)"/g, (_, name, list) => {
        const entries = list.split(',').map((entry) => {
          const [address, ...descriptor] = entry.trim().split(/\s+/);
          return [address.startsWith('/') ? rewrite(address, file) : address, ...descriptor].join(' ');
        });
        return `${name}="${entries.join(', ')}"`;
      });
    writeFileSync(file, text);
  } else if (file.endsWith('.css')) {
    const text = readFileSync(file, 'utf8').replace(
      /url\((["']?)(\/(?!\/)[^)"']*)\1\)/g,
      (_, quote, address) => `url(${quote}${relative(dirname(file), join(root, address))}${quote})`
    );
    writeFileSync(file, text);
  }
}
