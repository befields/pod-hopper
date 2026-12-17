// Captures the four README screenshots from index.html (the Red Hat edition) in headless Chrome:
// title (the live title screen), gameplay (?shot=play), learning (?shot=fact) and results (?shot=results).
// Usage: node tools/readme-shots.cjs [out-dir]   (PNG files; then, for each one,
//   magick out/<name>.png -resize 1280x -strip -quality 82 docs/screenshots/<name>.webp)
// CHROME_PATH overrides /usr/bin/google-chrome.
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'shots'));
const SHOTS = [['title', ''], ['gameplay', '?shot=play'], ['learning', '?shot=fact'], ['results', '?shot=results']];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  try {
    for (const [name, query] of SHOTS) {
      const page = await browser.newPage();
      await page.setViewport({ width: 1280, height: 752 });
      // the README shows the default look: dark, with motion, whatever the machine's own settings
      await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'no-preference' }]);
      await page.goto('file://' + path.join(ROOT, 'index.html') + query);
      await page.bringToFront();
      await page.waitForFunction(() => window.PodHopper, { timeout: 30000 });
      await sleep(1500);
      await page.screenshot({ path: path.join(OUT, name + '.png') });
      console.log('wrote ' + name + '.png');
      await page.close();
    }
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exit(1); });
