"""Draws the pictures shown when a page is shared (public/og-<language>.png, 1200x630). Run with `make og` after the
screenshots change."""

from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
LINES = {"en": ("Run the mods.", "Keep your computer."), "es": ("Juega con mods.", "Sin darles tu equipo.")}
PAGE = """<!doctype html><meta charset="utf-8"><style>
@font-face {{ font-family: Figtree; src: url('{root}/public/fonts/figtree-latin.woff2'); font-weight: 300 900; }}
body {{ margin: 0; width: 1200px; height: 630px; overflow: hidden; color: #f7f0e8; font-family: Figtree;
  background: radial-gradient(70% 70% at 50% 0%, #f28c3f55, transparent 75%), #16120f; text-align: center; }}
header {{ display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 38px; font-size: 30px; font-weight: 800; }}
h1 {{ margin: 18px 0 30px; font-size: 62px; line-height: 1.05; letter-spacing: -0.03em; font-weight: 850; }}
em {{ font-style: normal; color: #ff9f5e; display: block; }}
.shot {{ width: 880px; border-radius: 12px; outline: 1px solid #4a3d33; box-shadow: 0 30px 70px #000c; }}
</style><header><img src="{root}/public/logo.svg" width="48" height="48">Prometeo</header>
<h1>{first}<em>{second}</em></h1><img class="shot" src="{root}/src/assets/shots/{language}/versions.webp">"""

with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    for language, (first, second) in LINES.items():
        source = Path("/tmp/og.html")
        source.write_text(PAGE.format(root=ROOT.as_uri(), language=language, first=first, second=second), encoding="utf-8")
        page.goto(source.as_uri())
        page.wait_for_load_state("networkidle")
        page.evaluate("document.fonts.ready")
        page.screenshot(path=ROOT / "public" / f"og-{language}.png")
    browser.close()
