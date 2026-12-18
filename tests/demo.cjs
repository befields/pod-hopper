// Attract demo tests for both editions (index.html, Red Hat; index-open.html, general):
//  1. ?demo=1 starts the demo after about 2 s of title: real gameplay (the frog hops up from the start row),
//     the DEMO label drawn, and the game silent;
//  2. a full demo run (Red Hat edition) plays well (at least one right answer), ends on the title after about
//     36 s and, with ?demo=1, loops into the next demo;
//  3. a key press (Enter) ends the demo at once and returns to the title without starting a game, and the
//     title then stays put (a player took over, so the loop stops);
//  4. ?demo=1&label=0 hides the label, and a click ends the demo without pressing anything on the title;
//  5. idle: no demo before 20 s on the title, a demo by 22 s; never by itself with prefers-reduced-motion or a
//     saved Pause motion, while ?demo=1 still works with reduced motion;
//  6. storage is the same after every demo run, and there are no page errors or network requests.
// Each page gets its own browser so it stays the visible tab (a hidden tab ends the demo).
// Usage: node tests/demo.cjs   (CHROME_PATH overrides /usr/bin/google-chrome)
const path = require('path');
const puppeteer = require('puppeteer-core');

const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const ROOT = path.resolve(__dirname, '..');
const START_ROW = 9;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(file, query = '', media = [], preset = null) {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const page = (await browser.pages())[0] || await browser.newPage();
  const errors = [];
  const requests = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('request', (r) => { const u = r.url(); if (!/^(file|data|blob):/.test(u)) requests.push(u); });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'no-preference' }, ...media]);
  await page.setViewport({ width: 1280, height: 752 });
  if (preset) await page.evaluateOnNewDocument((k, v) => { if (!sessionStorage.getItem('preset')) { localStorage.setItem(k, v); sessionStorage.setItem('preset', '1'); } }, preset[0], preset[1]);
  await page.goto('file://' + path.join(ROOT, file) + query);
  await page.bringToFront();
  await page.waitForFunction(() => window.PodHopper, { timeout: 30000 });
  return { browser, page, errors, requests };
}
const get = (page) => page.evaluate(() => window.PodHopper.inspect());
const storage = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));
const until = async (page, fn, ms, step = 200) => {
  const end = Date.now() + ms;
  for (;;) { const s = await get(page); if (fn(s)) return s; if (Date.now() > end) return null; await sleep(step); }
};

async function run(name, body) {
  const fails = [];
  const check = (ok, msg) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) fails.push(`${name}: ${msg}`); };
  let t = null;
  try {
    t = await body(check, async (...a) => (t = await open(...a)));
    if (t) {
      check(!t.errors.length, `no page errors${t.errors.length ? ': ' + t.errors.join(' | ') : ''}`);
      check(!t.requests.length, `no network requests${t.requests.length ? ': ' + t.requests.join(', ') : ''}`);
    }
  } catch (e) { check(false, 'threw: ' + (e && e.stack || e)); }
  if (t) await t.browser.close().catch(() => {});
  console.log(`${fails.length ? 'FAIL' : 'ok  '} ${name}`);
  return fails;
}

// 1–3: ?demo=1 on one edition
const quick = (file) => run(`${file}: ?demo=1, then a key`, async (check, openPage) => {
  const t = await openPage(file, '?demo=1');
  const p = t.page;
  const before = await storage(p);
  let s = await until(p, (x) => x.demoOn, 5000);
  check(!!s, `the demo starts within 5 s (state ${s ? s.state : (await get(p)).state})`);
  if (!s) return t;
  s = await until(p, (x) => x.drawn.includes('demo-label'), 2000, 100);
  check(!!s, 'the DEMO label is drawn');
  s = await get(p);
  check(s.hushed && s.demo, `the demo plays silently (hushed ${s.hushed}, demo game ${s.demo})`);
  s = await until(p, (x) => x.hops >= 3 && x.row < START_ROW, 15000);
  check(!!s, `real gameplay within 15 s: the frog hops up from the start row${s ? ` (hops ${s.hops}, row ${s.row})` : ''}`);
  await p.keyboard.press('Enter');
  await sleep(300);
  s = await get(p);
  check(s.state === 'title' && !s.demoOn, `Enter returns to the title (state ${s.state})`);
  check(!s.hushed, 'sound is back to the player\'s setting');
  await sleep(2600);
  s = await get(p);
  check(s.state === 'title', `the title stays after a player takes over (state ${s.state} after 2.6 s)`);
  check(await storage(p) === before, 'storage is unchanged');
  return t;
});

// 2: a full run, loop
const full = (file) => run(`${file}: a full demo run`, async (check, openPage) => {
  const t = await openPage(file, '?demo=1');
  const p = t.page;
  const before = await storage(p);
  let s = await until(p, (x) => x.demoOn, 5000);
  check(!!s, 'the demo starts');
  if (!s) return t;
  const t0 = Date.now();
  let last = s, best = 0;
  s = await until(p, (x) => { if (x.demoOn) { last = x; best = Math.max(best, x.log.filter(Boolean).length); } return !x.demoOn; }, 50000, 250);
  const secs = (Date.now() - t0) / 1000;
  check(!!s && s.state === 'title', `the demo ends on the title (state ${s ? s.state : last.state})`);
  check(secs >= 30 && secs <= 45, `the demo runs about 36 s (${secs.toFixed(1)} s)`);
  check(best >= 1, `it plays well: ${best} right answer(s), ${last.hops} hops, ${last.deaths} lost lives`);
  s = await until(p, (x) => x.demoOn, 5000);
  check(!!s, '?demo=1 loops into the next demo');
  check(await storage(p) === before, 'storage is unchanged after a full run');
  return t;
});

// 4: label=0 and a click
const nolabel = (file) => run(`${file}: ?demo=1&label=0, then a click`, async (check, openPage) => {
  const t = await openPage(file, '?demo=1&label=0');
  const p = t.page;
  let s = await until(p, (x) => x.demoOn, 5000);
  check(!!s, 'the demo starts');
  if (!s) return t;
  await sleep(600);
  s = await get(p);
  check(!s.label && !s.drawn.includes('demo-label'), 'label=0 hides the label');
  const box = await p.evaluate(() => { const r = document.getElementById('c').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  await p.mouse.click(box.x, box.y);
  await sleep(400);
  s = await get(p);
  check(s.state === 'title' && !s.demoOn, `a click returns to the title and starts nothing (state ${s.state})`);
  return t;
});

// 5: idle timing, reduced motion and Pause motion
const idle = (file) => run(`${file}: idle on the title`, async (check, openPage) => {
  let t = await openPage(file);
  let p = t.page;
  const before = await storage(p);
  await sleep(15000);
  let s = await get(p);
  check(s.state === 'title' && !s.demoOn, `no demo after 15 s (state ${s.state})`);
  s = await until(p, (x) => x.demoOn, 8000);
  check(!!s, 'a demo after 20 s of no input');
  if (s) {
    await p.keyboard.press('Space');
    await sleep(300);
    s = await get(p);
    check(s.state === 'title', `a key ends the idle demo (state ${s.state})`);
  }
  check(await storage(p) === before, 'storage is unchanged');
  await t.browser.close();
  t = await openPage(file, '', [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await sleep(23000);
  s = await get(t.page);
  check(s.state === 'title' && !s.demoOn, `reduced motion: no demo by itself after 23 s (state ${s.state})`);
  await t.browser.close();
  t = await openPage(file, '', [], ['podhopper.settings', JSON.stringify({ calm: true })]);
  s = await get(t.page);
  check(s.calm, 'Pause motion is on from the saved setting');
  await sleep(23000);
  s = await get(t.page);
  check(s.state === 'title' && !s.demoOn, `Pause motion: no demo by itself after 23 s (state ${s.state})`);
  await t.browser.close();
  t = await openPage(file, '?demo=1', [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  s = await until(t.page, (x) => x.demoOn, 5000);
  check(!!s, '?demo=1 still starts the demo with reduced motion');
  return t;
});

(async () => {
  const groups = await Promise.all([
    (async () => [...await quick('index.html'), ...await quick('index-open.html'), ...await nolabel('index-open.html')])(),
    full('index.html'),
    idle('index.html'),
  ]);
  const fails = groups.flat();
  console.log(fails.length ? `\n${fails.length} failed:\n- ${fails.join('\n- ')}` : '\nall demo tests passed');
  process.exit(fails.length ? 1 : 0);
})();
