import { guidePath, guides } from '../content/index.js';

const PAGES = ['', 'security/', 'creator/', 'downloads/', 'privacy/'].map((page) => ({ en: page, es: `es/${page}` }));
const GUIDES = [undefined, ...guides.en.items].map((guide) => ({ en: guidePath('en', guide?.id), es: guidePath('es', guide?.id), date: guide?.date }));

/** Each address with the one of the same page in the other language, so that each player is shown theirs. */
export function GET({ site }) {
  const full = (path) => new URL(path, site).href;
  const urls = [...PAGES, ...GUIDES].flatMap((pair) => {
    const alternates = [['en', pair.en], ['es', pair.es], ['x-default', pair.en]]
      .map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${full(path)}"/>`)
      .join('');
    const modified = pair.date ? `<lastmod>${pair.date}</lastmod>` : '';
    return [pair.en, pair.es].map((path) => `<url><loc>${full(path)}</loc>${modified}${alternates}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`
  );
}
