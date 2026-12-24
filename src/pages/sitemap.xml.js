const PAGES = ['', 'security/', 'creator/', 'downloads/', 'privacy/'];

export function GET({ site }) {
  const urls = PAGES.flatMap((page) => [page, `es/${page}`]).map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`
  );
}
