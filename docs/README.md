# Prometeo website: documentation

This repository makes <https://prometeo-studio.github.io>: 39 static pages about Prometeo Launcher, in English and Spanish.
This folder explains all of it: how a text becomes a page, what protects the visitor, what was tested, and what was not.

![From the texts to the published page](images/overview.svg)

## Where to start

| You want to | Read | Time |
| --- | --- | --- |
| Know what the site is and what it holds | [overview.md](overview.md) | 4 min |
| Change a text, or add a guide, a page or a screenshot | [editing.md](editing.md) | 6 min |
| Follow how the site is built, checked and published | [how-it-works.md](how-it-works.md) | 10 min |
| Know what protects the visitor, and what stays open | [protections.md](protections.md) | 6 min |
| Know what was tested, and what never was | [testing.md](testing.md) | 6 min |
| Find a command, a setting, a limit or an error | [reference.md](reference.md) | reference |
| Find the file that does something | [code-map.md](code-map.md) | reference |

```mermaid
flowchart LR
    R[README] --> O[overview]
    O --> E[editing]
    O --> H[how-it-works]
    H --> P[protections]
    P --> T[testing]
    E --> X[reference]
    H --> C[code-map]
```

## How to read the marks

The same five marks appear in every table that talks about evidence. They say **how something was checked**, not how well
it was written. They mean the same in every Prometeo repository.

| Mark | Meaning |
| --- | --- |
| 🟢 **Real** | Seen working on the real thing: the published site, GitHub's own runs, a browser loading the pages |
| 🔵 **Automated** | `make check` looks at it on every run |
| 🟡 **Stand-in** | Only checked with something that replaces the real thing, such as one browser pretending to be a phone |
| ⚪ **Not run** | Nobody has recorded a run |
| 🔴 **Open** | Not protected, or not covered. Said on purpose |

A 🔵 does not become a 🟢 because it passes often.

## Conventions, for whoever adds a page here

- **English**, in short sentences. One idea in each.
- **Flows are [Mermaid](https://mermaid.js.org)**, which GitHub draws and a diff can show. **Pictures are SVG** in `images/`, with
  their own dark background and an `alt` text that says what they show. Photographs of the site are WebP.
- **Colours mean the same everywhere:** orange is this project, green is published or passed, red is refused or open, grey
  is what is outside.
- **Say how you know.** A claim names the check, the run or the code behind it. What was not checked is said.
- **Nothing here is published on the site.** Astro builds `src/` and copies `public/`; this folder is in neither.
