# What was tested, and how

![What was tested, and how](images/evidence.svg)

The marks are explained in [README.md](README.md#how-to-read-the-marks).

There are no unit tests. The test is `make check`: it builds the whole site and walks it. It needs no network once the packages are
installed.

```mermaid
flowchart LR
    A["Build for /"] --> B["Walk every page,<br>then from another folder"]
    B --> C["Build for<br>/some/sub/folder/"]
    C --> D["The same walk"]
    D --> E["Build again<br>and leave it in dist/"]
```

The last lines of a good run:

```text
/: 39 pages, 163 addresses; in another folder 160; no broken link
/some/sub/folder/: 39 pages, 163 addresses; in another folder 160; no broken link
```

The second number is smaller because that walk starts at the two home pages, as a visitor would, and never meets `404.html`,
`sitemap.xml` nor `robots.txt`. It meets everything else, so **no page is left without a link that leads to it**.

## Does the check really catch mistakes?

A check that always passes proves nothing. On 2026-12-29, 25 mistakes were put, one at a time, into a copy of the built site, and
`check.mjs` was run on each. An untouched copy passed.

![What make check refuses](images/what-the-check-catches.svg)

It refused all of them. The first time it let 7 pass: a broken anchor in another page, an `onclick`, a missing page named in the
JSON-LD, and a missing canonical address, sharing picture, sitemap entry or `alt`. The check was extended that day to see them, and
found none in the site.

This was a run by hand. **`check.mjs` has no test of its own**, so a later change could make it blind without anybody noticing.

## Runs by hand

On 2026-12-29, on Linux, with the image of the `Makefile` (Node 24.24.0) and Chromium:

| Run | Result |
| --- | --- |
| The two builds of `make check` and their walks, each in its own copy | 🟢 Both passed |
| Every published file against a build of the source | 🟢 192 of 192 the same |
| All pages opened over HTTP at 1280, 768 and 360 pixels | 🟢 No failed request, no error in the console, no cookie, no request to another site |
| Sideways overflow at those widths | 🟡 None. The English home page was about 12 pixels too wide at 360 until that day, because of a link that could not wrap |
| All pages but the 404 opened from disk | 🟡 They open with their style. The browser refuses the early load of the font from a file and notes it in the console |
| Alternative text | 🔵 Every `<img>` has an `alt`: the check asks for it. Whether it says the right thing is for a person to judge |
| An address that does not exist, on the published site | 🟢 It answers 404 |

## On GitHub

The workflow has run seven times in the public repository, from 2026-12-24 to 2026-12-27, and all seven passed. The last one took 40
seconds from the first job to the end of the deployment. In the private copy it is skipped, as intended.

## What was never tested

- ⚪ **Safari, Firefox and real phones.** Every run above was Chromium, and the phone was pretended.
- ⚪ **Screen readers, and moving with the keyboard only.** The pages have a link to skip the menu, labels and a visible focus, but
  nobody has recorded a run.
- ⚪ **Contrast.** No measurement of the dark and light colours is recorded.
- ⚪ **Old browsers.** `:has()` and `color-mix()` have no substitute here.
- ⚪ **The Spanish texts against the English ones.** The build only notices a guide that is missing in one language.
- ⚪ **A failed publication,** and going back to an earlier one.
- ⚪ **What search engines do with the data.** The JSON-LD is known to parse; no validator run is recorded.
- 🔴 **What the texts say about the launcher.** No test compares them with it.
