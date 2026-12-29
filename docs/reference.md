# Reference

## Commands

| Command | What it does | Network |
| --- | --- | --- |
| `make help` | Lists the commands | none |
| `make build` | Builds the site into `dist/` | the first time, for the packages |
| `make preview` | Builds and serves it on <http://127.0.0.1:4173/> until Ctrl+C | the same |
| `make check` | Two builds, each walked, and a last build | the same |
| `make shots` | Replaces the screenshots with those of `../prometeo-launcher` | none |
| `make og` | Draws the 28 sharing pictures | for the image and Playwright |
| `make clean` | Deletes `dist/`, `.astro/` and `node_modules/` | none |

## Settings

| Name | Default | Used for |
| --- | --- | --- |
| `SITE` | `https://prometeo-studio.github.io` | Absolute addresses: canonical, hreflang, sharing picture, sitemap, JSON-LD |
| `BASE_PATH` | `/` | The links of `404.html`, and the folder where the check serves the site |

```sh
make build SITE=https://example.org/folder BASE_PATH=/folder/
```

`make check` sets its own `BASE_PATH` for the two walks. In the workflow, both values come from the settings of GitHub Pages.

## Limits that the check applies

| What | Limit |
| --- | --- |
| Title | 65 characters at most, and different on each page |
| Description | From 70 to 170 characters, and different on each page |
| Main heading | Exactly one `h1` in each page but the 404 |
| Outside links | `https://docs.github.com/`, the Check Point report on Stargazers and the Fractureiser investigation |
| E-mail | `prometeostudio@proton.me` only |

## Messages of the check

| Message | What to do |
| --- | --- |
| `404 /x (from /y)` | The page `y` names something that does not exist |
| `missing: https://…` | An absolute address names no file. For `/og/…png`, run `make og` |
| `no #x in /y (from /z)` | The page `z` links to an `id` that `y` does not have |
| `link to a folder: …` | An address escaped `relative.mjs`. Write it from the root, as `/security/` |
| `other site: …` | A resource must come from here. For a link, add the site to `EXTERNAL`, if it deserves it |
| `another address: …` | Use the project's e-mail |
| `script in …` | Do it with HTML and CSS |
| `handler in …` | The same: no `onclick` nor others like it |
| `picture without alt in …` | Say what it shows, or write `alt=""` if it only decorates |
| `not in the sitemap: …` | Add the page to `PAGES` in `sitemap.xml.js` |
| `canonical address missing or of another page in …`, `no sharing picture in …` | Use `Base.astro` for the page |
| `broken data in …` | The JSON-LD does not parse |
| `sitemap: …` | An address of the sitemap is not of this site |
| `title of N characters in …`, `description of N characters in …` | Make it shorter or longer |
| `not one h1 in …` | The page has none, or more than one |
| `… and … share: …` | Two pages have the same title or description |

The build has one of its own: `No screenshot en/x: run make shots`.

## What is pinned

| What | Where | How |
| --- | --- | --- |
| Node 24 | `Makefile`, `IMAGE` | digest |
| Browser for `make og` | `Makefile`, `BROWSER` | digest; Playwright 1.49.1 by version |
| Astro 7.4.14 | `package.json` | exact version; everything it brings, by hash in `package-lock.json` |
| Four GitHub actions | `.github/workflows/pages.yml` | full commit |

Astro is the only direct dependency. It builds the pages and resizes the pictures.

## Files that are published

| Kind | Number | From |
| --- | --- | --- |
| Pages | 39 | `src/pages/` |
| Screenshots | 116 WebP | 30 originals, in several widths |
| Sharing pictures and icon | 29 PNG | `public/` |
| Logo | 1 SVG | `public/logo.svg` |
| Fonts | 2 WOFF2 | Figtree, Latin and extended Latin |
| Style | 1 CSS, 17 KB | `src/styles/site.css` |
| Texts | `robots.txt`, `LICENSE.txt`, `OFL-figtree.txt`, `sitemap.xml` | `src/pages/` and `public/` |

## Licences

`public/LICENSE.txt` is the PolyForm Strict licence 1.0.0 with an additional permission for community servers, published with the
site. The Figtree font has its own, the SIL Open Font License, in `public/fonts/OFL-figtree.txt`.
