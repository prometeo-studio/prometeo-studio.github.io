# How it works

- [From an address to a page](#from-an-address-to-a-page)
- [The pair of each page](#the-pair-of-each-page)
- [Pictures in the right size](#pictures-in-the-right-size)
- [Links that work anywhere](#links-that-work-anywhere)
- [The check](#the-check)
- [Interaction without a script](#interaction-without-a-script)
- [What search engines read](#what-search-engines-read)
- [Publishing](#publishing)

## From an address to a page

Astro runs the templates once, at build time, and writes HTML. `[...lang]` in a file name means "with or without a language in
front", so one template gives two pages.

```mermaid
flowchart TB
    B["bothLanguages()<br>src/content/index.js"] -->|"lang: none, t = en.js"| T["[...lang]/security.astro"]
    B -->|"lang: es, t = es.js"| T
    T --> E["/security/"]
    T --> S["/es/security/"]
    G["guides/en.js"] --> GE["guides/[slug].astro"] --> C["Guide.astro"]
    H["guides/es.js"] --> GS["es/guias/[slug].astro"] --> C
    C --> P["/guides/&lt;slug&gt;/ and<br>/es/guias/&lt;slug&gt;/"]
    E & S & P --> L["Base.astro: head, notice,<br>menu, footer"]
```

Guides have a template in each language, because their folder and their slug change with it. Both are seven lines that call
`Guide.astro`.

## The pair of each page

A guide is called `are-minecraft-mods-safe` in English and has another slug in Spanish. What joins them is the `id`.

```mermaid
flowchart LR
    A["/guides/are-minecraft-mods-safe/"] -->|id: safe-mods| P["guidePath(lang, id)"]
    P --> B["the button to Spanish"]
    P --> H["hreflang in the page"]
    P --> S["alternates in the sitemap"]
    P --> K["cards and links<br>between guides"]
```

An `id` that exists in only one language breaks the build, because `guidePath` finds no guide to read the slug from. That is
wanted: no page is left without its pair.

## Pictures in the right size

`Shot.astro` takes a screenshot and asks Astro for several widths in WebP (quality 86). The browser picks one with `srcset` and
`sizes`. A width larger than the original is replaced by the original's. The first picture of a page loads at once; the rest,
when they come near the screen.

On a phone a whole window would be too small to read, so CSS shows only a part: the list without the sidebar, or the centre of
the graph.

What a visit downloads, measured with Chromium on the built site on 2026-12-29 (uncompressed; GitHub also compresses text):

| Page | Computer, on opening | Computer, scrolled to the end | Phone, on opening | Phone, scrolled to the end |
| --- | --- | --- | --- | --- |
| Home | 7 files, 181 KB | 17 files, 503 KB | 7 files, 191 KB | 17 files, 547 KB |
| Security | 6 files, 112 KB | 6 files, 112 KB | 5 files, 87 KB | 6 files, 123 KB |
| A guide | 4 files, 47 KB | 4 files, 47 KB | 4 files, 47 KB | 4 files, 47 KB |

## Links that work anywhere

Astro writes `/security/`. That only works at the root of a domain served by a web server. `scripts/relative.mjs` rewrites every
page and stylesheet after the build.

```mermaid
flowchart TB
    A["An address that starts with /<br>in href, src, srcset or url()"] --> F{Which file?}
    F -->|"404.html"| N["BASE_PATH + path<br>/folder/security/index.html"]
    F -->|"any other"| R["Relative to this file<br>../security/index.html"]
    X["https://, mailto:, #anchor"] --> K["Left as it is"]
```

`404.html` is the exception because it is shown for an address at any depth, where a relative link would point somewhere else.
It is the only page that has to know the folder it is published in.

| Where the page is | Written by Astro | After `relative.mjs` |
| --- | --- | --- |
| `index.html` | `/security/` | `security/index.html` |
| `es/security/index.html` | `/es/#top` | `../index.html#top` |
| `404.html`, with `BASE_PATH=/folder/` | `/` | `/folder/index.html` |

## The check

`scripts/check.mjs` does not read the source. It serves the finished `dist/` as GitHub Pages does and walks it as a visitor would.

```mermaid
sequenceDiagram
    participant C as check.mjs
    participant S as serve.mjs
    C->>S: serve dist/ in BASE_PATH
    loop every page, then everything they name
        C->>S: fetch
        S-->>C: file, or 404.html with status 404
        C->>C: script? other site? e-mail? broken data? alt?
    end
    C->>S: serve dist/ again, in /another/place/
    C->>S: walk from the two home pages
    C->>C: every page has its canonical, picture and place in the sitemap
    C->>C: title, description and h1 of each page
    C-->>C: any failure: print them all, exit 1
```

`make check` does it twice, built for the root and for `/some/sub/folder/`, and leaves `dist/` built for `BASE_PATH` or the root. What
it catches is in [testing.md](testing.md#does-the-check-really-catch-mistakes).

## Interaction without a script

| What moves | How |
| --- | --- |
| The five palettes | Radio buttons. `fieldset:has(#pal-musgo:checked)` shows one of five pictures laid over each other |
| Questions that open | `<details>` |
| Dark and light | `prefers-color-scheme` changes the variables of `site.css` |
| Pictures that rise | A CSS animation tied to the scroll, only where the browser has it and the visitor has not asked for less movement |
| The sandbox diagram | Two SVG drawings, wide and narrow. CSS shows one |

A browser without `:has()` would show none of the five palette pictures. The rest of the page would still work.

## What search engines read

`Base.astro` writes it on every page but the 404, which asks not to be indexed.

```mermaid
flowchart LR
    B[Base.astro] --> M["title, description,<br>canonical, hreflang"]
    B --> O["Open Graph:<br>title and picture<br>when shared"]
    B --> J["JSON-LD"]
    J --> J1["Every page: Organization, WebSite"]
    J --> J2["Home: SoftwareApplication, FAQPage"]
    J --> J3["Guide: Article, FAQPage"]
    J --> J4["All but home: BreadcrumbList"]
    S["sitemap.xml.js"] --> X["38 addresses, each with<br>its pair in the other language"]
```

JSON-LD sits in a `<script type="application/ld+json">` tag. It is data: a browser does not run it. It says only what the page says,
and today it marks the launcher as "Not released yet".

`make og` draws the sharing pictures, 1200 by 630, one for each language and one for each guide and language: 28. A headless
browser photographs a small page with the logo, the title and the Versions screenshot.

## Publishing

```mermaid
sequenceDiagram
    participant W as prometeo-web
    participant P as prometeo-studio.github.io
    participant A as GitHub Actions
    participant G as GitHub Pages
    W->>P: a maintainer sends a clean copy, one commit by a bot
    P->>A: push to main
    A->>A: build job, read only: make check
    A->>A: make build with the real address
    A->>A: upload dist/ as an artifact
    A->>G: deploy job, the only one that can write to Pages
    G-->>A: the address of the site
```

- The copy replaces every file, so nothing survives in the public repository that is not here. Its commits do not carry this
  repository's history.
- The workflow is the same file in both repositories. `if: !github.event.repository.private` makes a private copy skip it.
- `cancel-in-progress: false` lets a deployment finish before the next one starts.
- Any push to `main` publishes, also one that only changes documentation. The files of the site come out the same.
- To go back, publish an earlier state again: there is no switch for it here.
