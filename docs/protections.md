# Protections, and what stays open

This page is about **the website**. What protects a player inside the launcher is in the documentation of
[prometeo-launcher](https://github.com/prometeo-studio/prometeo-launcher) and
[prometeo-core](https://github.com/prometeo-studio/prometeo-core).

There are two things to protect: **the visitor**, from being tracked or attacked, and **the site**, from saying or serving something
that its authors did not write.

![Seven layers, and who keeps each one](images/protection-layers.svg)

The marks are explained in [README.md](README.md#how-to-read-the-marks).

## Who could attack it

```mermaid
flowchart LR
    A["Somebody looks for<br>a hole in the server"] --> A1["There is only<br>a file server: GitHub's"]
    B["A page is changed<br>to load a tracker"] --> B1["make check refuses<br>scripts and other sites"]
    C["Somebody changes the page<br>on its way"] --> C1["HTTPS, and browsers<br>remember to use it"]
    D["A package or an action<br>is replaced"] --> D1["Hashes, digests<br>and full commits"]
    E["A pull request<br>tries to publish"] --> E1["Only a push to main<br>starts the workflow"]
    F["Somebody takes<br>the GitHub account"] --> F1["Open"]
    G["A false copy of<br>the site"] --> G1["Open"]
    style F1 stroke:#d33,stroke-width:3px
    style G1 stroke:#d33,stroke-width:3px
```

## The visitor

| Danger | What stops it | Evidence |
| --- | --- | --- |
| A script runs in the page | No template writes one, and a `<script>` tag that is not JSON-LD, or a handler in a tag, fails the check | 🔵 `check.mjs`. 🟢 No page asked for a script in a browser on 2026-12-29 |
| Another site learns who visits | Fonts, pictures and style are served from here. Anything loaded from outside fails the check | 🔵 `check.mjs`. 🟢 The same run: every request went to the site itself |
| Cookies | Nothing sets one | 🟢 The same run found none |
| A link to a dangerous or forgotten place | Three outside addresses are allowed, by prefix, and one e-mail address | 🔵 `check.mjs` |
| The page is changed on its way | HTTPS. Plain HTTP is redirected, and the browser is told to remember for a year | 🟢 The published site answered so on 2026-12-29 |
| Text of a visitor becomes code | There is nowhere to write: no form, no search, no comment | By design |

## The site

| Danger | What stops it | Evidence |
| --- | --- | --- |
| A package of the build is replaced | `package-lock.json` keeps a hash for each one, and `npm ci` refuses another | 🟢 Every entry has its hash. The refusal itself is npm's |
| The build image changes | It is fixed by digest in the `Makefile` | By configuration |
| A GitHub action changes | Each is fixed by its full commit, not by a tag | By configuration |
| The build job writes to the repository or to Pages | Its token can only read. It does not even keep it after the checkout | By configuration. No test tries to write |
| A pull request publishes | The workflow starts with a push to `main` or by hand | By configuration |
| A broken site is published | The build job runs `make check` first, and the deploy job needs it | 🔵 On every publication. 🟢 Seven runs, all passed. ⚪ No run has failed there, so nobody has seen it stop one |
| What is online is not what was built | Compare them | 🟢 On 2026-12-29 the 192 published files were the same, byte by byte, as a build of the source. By hand: nothing repeats it |
| The preview is reached from the network | It listens on `127.0.0.1` only | By configuration |

## What stays open

Said on purpose. None of these is a surprise.

- 🔴 **Whoever controls the GitHub organization controls the site.** A push to `main` of the public repository is enough to publish.
- 🔴 **GitHub sees the address of each visitor.** The privacy page says so and links to GitHub's statement.
- 🔴 **No security headers of our own.** GitHub Pages does not let a site set them. The published pages carry no
  `Content-Security-Policy`, `X-Frame-Options` nor `Referrer-Policy`. Another site can show these pages in a frame. With no form, session
  or script there is little to gain from it. A policy could be added in a `<meta>` tag, except the part about frames.
- 🔴 **The check looks for scripts and for handlers such as `onclick`, not for every way to run code.** A new way that browsers add would
  need a new rule. See [testing.md](testing.md#does-the-check-really-catch-mistakes).
- 🔴 **Known faults in the build tools.** On 2026-12-29 `npm audit` reported five (two high, three moderate), in packages that Astro brings
  through `svgo`. They are about wasting time or memory on hostile input. The build reads only files of this repository, and none
  of those packages reaches the visitor. The fix npm offers is an older Astro. Nothing runs `npm audit` by itself.
- 🔴 **`make og` is looser than the rest.** The image is fixed by digest, but it installs Playwright with `pip` by version and without a
  hash. It is run by hand and only draws pictures.
- 🔴 **Nobody but people check that the texts are true.** A page could promise something that the launcher no longer does.
- 🔴 **Copies of the site.** Anybody can imitate it. Today there is nothing to download, and the page says so: any "Prometeo
  installer" found elsewhere is not from here.
