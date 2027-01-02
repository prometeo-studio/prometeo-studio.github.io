![Prometeo Studio](brand/prometeo-studio-social.png)

# Prometeo Studio website

**Prometeo is not an official Minecraft product. It is not approved by or associated with Mojang or Microsoft. Prometeo Studio makes
it and is responsible for it: <prometeostudio@proton.me>.**

The static site of Prometeo Launcher, built with [Astro](https://astro.build) for GitHub Pages. What it publishes is
HTML, CSS, fonts and pictures: no script runs in the browser, there is no analytics and nothing is loaded from other
sites.

![From the texts to the published page](docs/images/overview.svg)

**[Read the documentation](docs/README.md)**: how the site is changed, built and published, what protects its visitors, and what was
tested and what was not.

These commands are the studio's own reference. Everything runs in Docker through `make`; nothing is installed on the host.

```sh
make build     # The site, into dist/
make preview   # Build and serve it on http://127.0.0.1:4173/
make check     # Build for the root and for a subfolder, and follow every link and picture in both
make shots     # Take in the launcher's screenshots
make og        # Redraw the pictures shown when a page is shared
```

`SITE=https://example.org/folder` and `BASE_PATH=/folder/` build for another address. After the build, links are made
relative and name the file (`security/index.html`), so the pages also work from any folder or opened from disk. The one
exception is `404.html`, which is served at any depth and therefore uses `BASE_PATH`.

## Layout

- `src/content/<language>.js`: every text, one file per language. English is at the root, Spanish under `es/`.
- `src/content/guides/<language>.js`: the guides. `id` joins a guide with the same one in the other language; each language has its own addresses.
- `src/pages/[...lang]/`: one template per page, used by both languages. `404.astro` carries both.
- `src/components/`: the screenshots and the sandbox diagram.
- `src/styles/site.css`: all the styling. Dark by default, light when the system asks for it.
- `public/`: fonts (Figtree, SIL Open Font License), the logo, the licence and the sharing pictures.
- `brand/`: the logo at several sizes.
- `docs/`: the documentation. It is not part of the site.

## Search engines

The home page and the guides aim at what players search for (secure Minecraft launcher, mods, modded and secure servers).
A guide carries its own date. Every page has its own title (65 characters at most) and description (170), a canonical address and its pair in the other language; the
sitemap says the same. `Base.astro` adds data in JSON-LD, which no browser runs: only what the page already says, with no
ratings or claims. `make check` fails when any of it is missing, repeated or too long, or names nothing
([how that was tried](docs/testing.md#does-the-check-really-catch-mistakes)). The word Minecraft describes, and never leads,
the product's name, as Mojang's usage guidelines ask.

## Screenshots

`src/assets/shots/<language>/` comes from the launcher repository: `make build-release` and then `make e2e-showcase`
there, and `make shots` here. The content is made up (versions, worlds, screenshots, skins, the account "Player", mods published on
Modrinth). The container cannot run a sandbox or a game, so the protection state, the connection question, the result of
the test game and the worlds are prepared by the script; its header says how.

## Publishing

`.github/workflows/pages.yml` checks and builds the site and deploys it to GitHub Pages on every push to `main`.
Pages must be set to deploy from GitHub Actions.

## License

Copyright (c) 2026 Prometeo Studio. The terms are in [`public/LICENSE.txt`](public/LICENSE.txt). The site's code may not be changed or
distributed, and outside contributions are not accepted.

## Dependencies

`astro`, pinned to an exact version, builds the pages and resizes the screenshots. Nothing else.
