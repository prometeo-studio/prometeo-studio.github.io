# Code map

```mermaid
flowchart TB
    subgraph src
        P[pages/] --> CO[components/]
        P --> B[layouts/Base.astro]
        CO --> B
        P --> C[content/]
        CO --> C
        B --> C
        B --> S[styles/site.css]
        CO --> A[assets/shots/]
    end
    PU[public/] --> D[dist/]
    src -->|astro build| D
    D --> R[scripts/relative.mjs] --> D
    D --> K[scripts/check.mjs]
    K --> SE[scripts/serve.mjs]
```

## Texts: `src/content/`

| File | What is in it |
| --- | --- |
| `en.js`, `es.js` | Every text of the pages, by page |
| `guides/en.js`, `guides/es.js` | The 13 guides and the texts around them |
| `index.js` | `languages`, `guides`, `EMAIL`; `guidePath` (address of a guide in a language); `bothLanguages` (the two versions of a page) |

## Pages: `src/pages/`

| File | What it makes |
| --- | --- |
| `[...lang]/*.astro` | The five pages, twice |
| `guides/`, `es/guias/` | The list of guides and each guide, in each language |
| `404.astro` | The page for a wrong address. It does not use `Base` |
| `sitemap.xml.js` | The 38 addresses with their pairs. `PAGES` is written by hand; the guides are taken from the content |
| `robots.txt.js` | Allows everything and names the sitemap |

## Pieces: `src/layouts/` and `src/components/`

| File | What it does |
| --- | --- |
| `Base.astro` | Head, notice, menu, language button, footer, and the data for search engines |
| `Guide.astro` | One guide. `pieces` turns `[words](guide:id)` into a link |
| `GuideList.astro` | The page that lists them |
| `GuideCards.astro` | Cards: all, a chosen few, or the four that follow a guide, going round |
| `Shot.astro` | A screenshot in the language of the page and in several widths |
| `Sandbox.astro` | The diagram of the sandbox, drawn wide and narrow, with its own texts |

## Style: `src/styles/site.css`

One file, in this order: fonts, colours (dark, then light), base, header and footer, sections, buttons, screenshots, each page's own
parts, the three narrower widths (60, 48 and 40 rem), movement and guides. The colours are the launcher's Ember palette.

## Scripts: `scripts/`

| File | What it does |
| --- | --- |
| `relative.mjs` | Rewrites the addresses of `dist/`. Runs after every build |
| `serve.mjs` | A small static server that answers as GitHub Pages does. Used by `make preview` and the check |
| `check.mjs` | `crawl` walks the site; `references` finds what a page names; `inSite` looks for the file of an absolute address |
| `og.py` | Draws the sharing pictures |

## The rest

| Path | What it is |
| --- | --- |
| `public/` | Copied as it is: fonts, logo, icon, sharing pictures, licence |
| `brand/` | The studio's logo in several sizes, for use outside the site. Not published |
| `docs/` | This documentation. Not published on the site |
| `.github/workflows/pages.yml` | Checks, builds and deploys, in the public copy |
