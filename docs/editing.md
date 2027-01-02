# How the site is changed

The studio's own steps. Everything runs in Docker through `make`.

```mermaid
flowchart LR
    A[Change a text<br>or a template] --> B[make preview<br>look at it]
    B --> C{Right in both<br>languages, wide<br>and narrow?}
    C -->|no| A
    C -->|yes| D[make check]
    D -->|a message| A
    D -->|no broken link| E[Pull request]
```

`make preview` builds once and serves on <http://127.0.0.1:4173/>. It does not watch the files: run it again after a change. Stop
it with Ctrl+C.

## A text

Every text of the pages is in `src/content/en.js` and `src/content/es.js`. Both have the same shape, so a key added to one is
added to the other. Two texts live elsewhere: the labels of the sandbox diagram, in `Sandbox.astro`, and those of `404.astro`.

A key that a template reads and a language lacks is not always an error: Astro may leave the place empty. **Look at both
languages.**

## A guide

1. Add an entry to `items` in `src/content/guides/en.js`, and its pair in `es.js`, with the **same `id`** and its own `slug`.
2. Run `make og` to draw its sharing picture. Without it, `make check` fails with `missing: …/og/en-<id>.png`.
3. Run `make check`.

The list, the sitemap, the language button and the cards of the other guides take it from there.

| Field | What it is |
| --- | --- |
| `id` | Joins the two languages, names the sharing picture and is used by links. Lower-case letters and hyphens |
| `slug` | The address, in the words of its language |
| `date` | `YYYY-MM-DD`. Shown as "Updated on", and given to search engines as published and modified |
| `title`, `description` | At most 65 characters, and from 70 to 170. The title is also the heading |
| `lead` | The first paragraph, also shown on the card |
| `sections` | Each with a `title` and a `body`, or a table with `head` and `rows` |
| `faq` | Pairs of question and answer. Also given to search engines |
| `sources` | Optional pairs of name and address. A new site must be added to `EXTERNAL` in `scripts/check.mjs` |

In `body`, a text is a paragraph and an array is a list. A paragraph can link to another guide with `[words](guide:id)`; a list, a
table or an answer cannot. Keep `id`, `slug`, `sources` and `title` in that order, each on one line and with simple quotes:
`make og` finds the guides with a pattern that expects it.

```js
{
  date: '2026-12-26',
  id: 'backups',
  slug: 'back-up-minecraft-worlds',
  title: 'How to back up your Minecraft worlds',
  // description, lead, sections, faq
}
```

## A page

1. Write `src/pages/[...lang]/<name>.astro`, with `getStaticPaths = bothLanguages` and `Base` around it. `downloads.astro` is the
   shortest one to copy.
2. Add its texts to both languages, and its name to `nav`.
3. Add it to `links` in `Base.astro`, for the menu, and to `PAGES` in `sitemap.xml.js`. `make check` fails
   if it is missing from the sitemap.

## A screenshot

They are taken by the launcher, never by hand:

```mermaid
sequenceDiagram
    participant L as prometeo-launcher
    participant W as prometeo-web
    L->>L: make e2e-showcase
    Note over L: the real app in a virtual screen, with example content,<br>in English and Spanish, at double density
    W->>L: make shots copies .e2e/report/web/app
    W->>W: make og, because the sharing pictures use one of them
    W->>W: look at every picture, then make check
```

`make shots` **deletes** `src/assets/shots/` before it copies, and expects the launcher beside this folder. In a page, use
`<Shot t={t} name="java" alt="…" />`: it picks the file of the language, and the build stops if there is none.

What they show is made up: versions, worlds, screenshots, skins, the account "Player". A container cannot run the sandbox nor the game, so the
protection state, the connection question and the result of the test game are prepared. **A screenshot is not evidence that a
protection works.** That evidence is in the documentation of the launcher and the core.

## What is said about the launcher

- Say what it does today, and check it in the code or the documentation of the launcher.
- When a protection has a limit, the limit goes on the Security page.
- No invented numbers, opinions or comparisons.
- "Minecraft" describes the launcher and never leads its name, as Mojang's usage guidelines ask.
