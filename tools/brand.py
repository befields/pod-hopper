#!/usr/bin/env python3
"""Make the general (unbranded) edition of Pod Hopper.

index.html is the Red Hat edition and stays the source of truth. This script
writes index-open.html: the same game without the Red Hat logo or Red Hat
wording in the game's own branding. Quiz questions that name Red Hat products
stay, because they are facts about those products. The hero keeps its red hat.

  python3 tools/brand.py          write index-open.html
  python3 tools/brand.py --check  fail if index-open.html is out of date

Each replacement must match exactly once, so a change to index.html that
breaks a rule stops the script instead of silently shipping a logo.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "index.html", ROOT / "index-open.html"

RULES = [
    # The official logo image: drop the embedded SVG entirely.
    (r'<img id="rhlogo" alt="Red Hat" src="data:image/svg\+xml;base64,[A-Za-z0-9+/=]+">',
     '<img id="rhlogo" alt="">'),
    # The lockup: draw the game's own pixel-font name instead of the logo.
    ("  // Official Red Hat logo (unaltered SVG), shown as an image over the canvas; the canvas only draws its backing panel.\n"
     "  const lh = 16 * sc, lw = Math.round(lh * 613 / 145), pad = 10 * sc; // clear space around the logo\n",
     "  // General edition: the game's own name in its pixel font, no logo image.\n"
     "  const lh = 16 * sc, lw = 72 * sc, pad = 10 * sc;\n"),
    ("  logoWant = { x: cx - lw / 2, y: y + sc, w: lw };\n}",
     "  textFixed('OPEN SOURCE', cx, y + sc, '#ffffff', sc, 'center', null);\n"
     "  textFixed('ARCADE', cx, y + sc + 9 * sc, '#ffd23f', sc, 'center', null);\n"
     "  logoWant = null;\n}"),
    ("LEARN RED HAT AND OPEN SOURCE TECH IN 5 MINUTES", "LEARN OPEN SOURCE TECH IN 5 MINUTES"),
]


def build():
    s = SRC.read_text(encoding="utf-8")
    for pat, rep in RULES:
        rx = pat if pat.startswith("<img") else re.escape(pat)
        n = len(re.findall(rx, s))
        if n != 1:
            sys.exit(f"brand.py: rule matched {n} times, expected 1: {pat[:70]!r}")
        s = re.sub(rx, lambda _m: rep, s)
    if "PHN2Zy" in s:  # base64 of "<svg": no embedded SVG should remain
        sys.exit("brand.py: an embedded SVG is still present")
    return s


if __name__ == "__main__":
    out = build()
    if "--check" in sys.argv:
        ok = OUT.exists() and OUT.read_text(encoding="utf-8") == out
        print("index-open.html is up to date" if ok else "index-open.html is out of date")
        sys.exit(0 if ok else 1)
    OUT.write_text(out, encoding="utf-8")
    print(f"wrote {OUT.name}")
