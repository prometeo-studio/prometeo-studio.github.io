import { defineConfig } from 'astro/config';

// SITE is the address the pages are published at, used only where an absolute one is required (canonical, hreflang,
// sharing image, sitemap). Every other link is made relative after the build, see scripts/relative.mjs.
export default defineConfig({
  site: (process.env.SITE || 'https://prometeo-studio.github.io').replace(/\/*$/, '/'),
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
