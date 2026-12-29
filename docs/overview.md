# Overview

## What this is

The public face of Prometeo Launcher: what it does, how it protects the player, what it does not protect, and guides about
mods and servers. It has no accounts, no downloads yet and nothing to fill in.

![The home page, dark and light](images/home-themes.webp)

The site is dark by default and light when the visitor's system asks for it. One stylesheet does both.

## What it holds

![The 39 pages](images/site-map.svg)

| Page | What it says | Template |
| --- | --- | --- |
| Home | The launcher in one page, with screenshots, questions and six guides | `src/pages/[...lang]/index.astro` |
| Security | The layers, when it asks, **what it does not protect**, and what each system uses | `src/pages/[...lang]/security.astro` |
| Creator | Building and testing modpacks | `src/pages/[...lang]/creator.astro` |
| Downloads | How each system will get it. Today every card says "Not available yet" | `src/pages/[...lang]/downloads.astro` |
| Privacy | The connections of the launcher, this website and the licence | `src/pages/[...lang]/privacy.astro` |
| Guides | A list and 13 articles, useful with any launcher | `src/components/GuideList.astro`, `Guide.astro` |
| 404 | "This page does not exist", in both languages | `src/pages/404.astro` |

![The Spanish home page and the security page on a phone, and a guide on a computer](images/phone-and-guide.webp)

## Five decisions that shape everything

| Decision | What it gives | What it costs |
| --- | --- | --- |
| No script in the browser | Nothing to exploit, nothing to track, fast pages | No search, no menus that need code. Palettes and questions work with HTML and CSS |
| Nothing from other sites | No third party learns who visits | Fonts and pictures live here |
| Two languages, written side by side | Each page has its pair, and search engines know it | A text is written twice, by hand |
| Links that name the file | The same build works at the root, in a folder or opened from disk | A step after the build rewrites every address |
| Only what the launcher does today | The visitor can trust it | Somebody has to compare the texts with the launcher: no program does |

## Where it sits

```mermaid
flowchart LR
    L["prometeo-launcher<br>makes the screenshots"] -->|make shots| W["prometeo-web<br>this source"]
    W -->|clean copy, one commit| P["prometeo-studio.github.io<br>the public copy"]
    P -->|GitHub Actions| G["GitHub Pages"]
    G -->|HTTPS| V["Visitor"]
    S["Search engines"] -->|sitemap, JSON-LD| G
```

The source and the public copy hold **the same files**. If you are reading this in `prometeo-studio.github.io`, you have all of
it: you can build and check the site there. A change made only in the public copy is lost, because the next publication
replaces every file.

## Not official

Every page but the 404 opens with this line, and the footer repeats it: *not an official Minecraft product, not approved by or
associated with Mojang or Microsoft*. Prometeo Studio makes the site and answers for it: <prometeostudio@proton.me>.
