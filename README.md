![Prometeo Studio](brand/prometeo-studio-social.png)

# Prometeo Studio website

**Prometeo is not an official Minecraft product. It is not approved by or associated with Mojang or Microsoft. Prometeo Studio makes
it and is responsible for it: <prometeostudio@proton.me>.**

The static site of Prometeo Launcher, built with [Astro](https://astro.build) for GitHub Pages. What it publishes is
HTML, CSS, fonts and pictures: no script runs in the browser, there is no analytics and nothing is loaded from other
sites.

Everything runs in Docker through `make`; nothing is installed on the host.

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
- `src/pages/[...lang]/`: one template per page, used by both languages. `404.astro` carries both.
- `src/components/`: the screenshots and the sandbox diagram.
- `src/styles/site.css`: all the styling. Dark by default, light when the system asks for it.
- `public/`: fonts (Figtree, SIL Open Font License), the logo, the licence and the sharing pictures.
- `brand/`: the logo at several sizes.

## Screenshots

`src/assets/shots/<language>/` comes from the launcher repository: `make build-release` and then `make e2e-showcase`
there, and `make shots` here. The content is made up (versions, worlds, the account "Player", mods published on
Modrinth). The container cannot run a sandbox or a game, so the protection state, the connection question, the result of
the test game and the worlds are prepared by the script; its header says how.

## Publishing

`.github/workflows/pages.yml` checks and builds the site and deploys it to GitHub Pages on every push to `main`.
Pages must be set to deploy from GitHub Actions.

## Dependencies

`astro`, pinned to an exact version, builds the pages and resizes the screenshots. Nothing else.
