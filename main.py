#!/usr/bin/env python3
"""Pod Hopper launcher.

The game itself is the single file index.html: copy it anywhere and open it
in a browser, no internet needed. This launcher is only a convenience:

  python3 main.py                        open the game in the default browser
  python3 main.py --screenshot out.png   draw ~120 frames headless, save a PNG
  python3 main.py --self-test out.json   play scripted input headless, save results
"""
import html
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import webbrowser
from pathlib import Path

HERE = Path(__file__).resolve().parent
GAME = HERE / "index.html"
WIDTH, HEIGHT = 1280, 752  # exactly 2x the game's 640x376 pixels

BROWSERS = [
    "google-chrome", "google-chrome-stable", "chromium", "chromium-browser",
    "microsoft-edge", "brave-browser",
]
MAC_BROWSERS = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
]
WIN_BROWSERS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
]


def find_browser():
    for name in BROWSERS:
        path = shutil.which(name)
        if path:
            return path
    for path in MAC_BROWSERS + WIN_BROWSERS:
        if os.path.exists(path):
            return path
    pw = Path.home() / ".cache" / "ms-playwright"
    for exe in sorted(pw.glob("chromium-*/chrome-linux*/chrome")):
        return str(exe)
    return None


def run_headless(extra_args, query, timeout=120):
    browser = find_browser()
    if not browser:
        sys.exit("No Chrome/Chromium/Edge browser found for headless mode.")
    profile = tempfile.mkdtemp(prefix="podhopper-")
    try:
        url = GAME.as_uri() + "?" + query
        cmd = [
            browser, "--headless=new", "--disable-gpu", "--no-first-run",
            "--no-default-browser-check", "--disable-extensions", "--mute-audio",
            "--autoplay-policy=no-user-gesture-required", "--hide-scrollbars",
            "--user-data-dir=" + profile, "--window-size=%d,%d" % (WIDTH, HEIGHT),
        ] + extra_args + [url]
        return subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    finally:
        shutil.rmtree(profile, ignore_errors=True)


def screenshot(out):
    out = Path(out).resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists():
        out.unlink()
    # ~120 frames at 60 fps = 2 s of game time, plus loading slack.
    run_headless(["--virtual-time-budget=3000", "--screenshot=" + str(out)], "shot=" + os.environ.get("POD_SHOT", "1"))
    if not out.exists() or out.stat().st_size == 0:
        sys.exit("Screenshot was not saved.")
    print("saved", out)


def self_test(out):
    out = Path(out).resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    proc = run_headless(["--virtual-time-budget=20000", "--dump-dom"], "selftest=1", timeout=180)
    m = re.search(r'<pre id="selftest-result">(.*?)</pre>', proc.stdout, re.S)
    if m and m.group(1).strip():
        data = json.loads(html.unescape(m.group(1)))
    else:
        data = {"version": 1, "steps": [
            {"step": "move", "passed": False, "detail": "the self-test did not report"},
            {"step": "act", "passed": False, "detail": "the self-test did not report"},
            {"step": "hud", "passed": False, "detail": (proc.stderr or "")[-400:]},
        ]}
    out.write_text(json.dumps(data, indent=2))
    for s in data["steps"]:
        print(("PASS " if s["passed"] else "FAIL ") + s["step"] + ": " + s["detail"])
    return 0 if all(s["passed"] for s in data["steps"]) else 1


def main(argv):
    if "--screenshot" in argv:
        screenshot(argv[argv.index("--screenshot") + 1])
        return 0
    if "--self-test" in argv:
        return self_test(argv[argv.index("--self-test") + 1])
    webbrowser.open(GAME.as_uri())
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
