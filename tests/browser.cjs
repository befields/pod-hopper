// Headless browser tests for both editions (index.html, Red Hat; index-open.html, general):
//  1. normal play: loads with no page errors and no network requests, and real key presses
//     change the mode and title page, start a game (the level 1 card shows first and Enter closes it),
//     hop left, right and up, pause, open How to play from pause, switch music, and end the run with Q
//     on the teaching end screen;
//  2. ?selftest=1: every step of the game's built-in self-test passes;
//  3. ?shot=play and ?shot=results: the screen is drawn (the canvas is not blank) in that state.
// Usage: node tests/browser.cjs   (CHROME_PATH overrides /usr/bin/google-chrome; pictures go to shots/)
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const ROOT = path.resolve(__dirname, '..');
const SHOTS = path.join(ROOT, 'shots');
const EDITIONS = [
  { file: 'index.html', logo: true },
  { file: 'index-open.html', logo: false },
];
const SELFTEST_STEPS = ['title', 'start', 'move', 'act', 'hazard', 'pickup', 'hud', 'audio', 'level4', 'scores',
  // the Arcade learning standard: question bank rules, surface cues can't win, level cards, comeback and hold, teaching end screens
  'bank', 'surface', 'card', 'comeback', 'endloss', 'quit', 'survival'];
const TILE = 32;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(browser, file, query) {
  const page = await browser.newPage();
  const errors = [];
  const requests = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('request', (r) => { const u = r.url(); if (!/^(file|data|blob):/.test(u)) requests.push(u); });
  await page.setViewport({ width: 1280, height: 752 });
  await page.goto('file://' + path.join(ROOT, file) + query);
  await page.bringToFront();
  await page.waitForFunction(() => window.PodHopper, { timeout: 30000 });
  return { page, errors, requests };
}

async function finish(name, { page, errors, requests }, fails) {
  await page.screenshot({ path: path.join(SHOTS, name.replace(/[^\w.-]+/g, '_') + '.png') }).catch(() => {});
  await page.close();
  if (errors.length) fails.push('page errors: ' + errors.join(' | '));
  if (requests.length) fails.push('network requests: ' + requests.join(', '));
  console.log(`${fails.length ? 'FAIL' : 'ok  '} ${name}`);
  return fails.map((f) => `${name}: ${f}`);
}

const get = (page) => page.evaluate(() => window.PodHopper.inspect());
const press = async (page, key, settle = 250) => { await page.keyboard.press(key); await sleep(settle); };
const settled = (page) => page.waitForFunction(() => !window.PodHopper.inspect().hop, { timeout: 5000, polling: 'raf' });

async function realInput(browser, ed) {
  const name = `${ed.file} real input`;
  const t = await open(browser, ed.file, '');
  const { page } = t;
  const fails = [];
  const check = (ok, msg) => { if (!ok) fails.push(msg); return ok; };
  try {
    await sleep(800);
    let s = await get(page);
    check(s.state === 'title' && s.demo, `starts on the title screen with the attract demo (state ${s.state})`);
    const logo = await page.$eval('#rhlogo', (img) => ({ src: img.getAttribute('src') || '', shown: getComputedStyle(img).display !== 'none' && img.naturalWidth > 0 }));
    if (ed.logo) check(logo.src.startsWith('data:image/svg+xml') && logo.shown, 'the Red Hat edition shows the logo on the title screen');
    else check(!logo.src && !logo.shown, 'the general edition has no logo image');

    const mode0 = s.mode;
    await press(page, 'ArrowDown');
    s = await get(page);
    check(s.mode === (mode0 + 1) % 3, `Arrow Down picks the next mode (mode ${mode0} -> ${s.mode})`);
    await press(page, 'ArrowUp');
    s = await get(page);
    check(s.mode === mode0, `Arrow Up picks the previous mode (mode ${s.mode})`);
    await press(page, 'ArrowRight');
    s = await get(page);
    check(s.titlePage === 1, `Arrow Right turns the title page (page ${s.titlePage})`);
    await press(page, 'ArrowLeft');

    await press(page, 'Enter', 400);
    s = await get(page);
    check(s.state === 'play' && !s.demo && s.phase === 'card' && s.card === 1 && s.drawn.includes('level-card'), `Enter starts a game on the level 1 card (state ${s.state}, phase ${s.phase}, card ${s.card})`);
    await sleep(900);
    await press(page, 'Enter', 300);
    s = await get(page);
    if (!check(s.state === 'play' && !s.demo && s.phase === 'run', `Enter closes the level card and play starts (state ${s.state}, phase ${s.phase})`)) return await finish(name, t, fails);

    const x0 = s.x;
    await press(page, 'ArrowLeft', 50); await settled(page);
    const xl = (await get(page)).x;
    check(Math.abs(xl - (x0 - TILE)) < 0.5, `Arrow Left hops one tile left (x ${x0} -> ${xl})`);
    await press(page, 'ArrowRight', 50); await settled(page);
    await press(page, 'KeyD', 50); await settled(page);
    const xr = (await get(page)).x;
    check(Math.abs(xr - (x0 + TILE)) < 0.5, `Arrow Right then D hop two tiles right (x ${xl} -> ${xr})`);

    // Hop up onto the road; a bug can get there first, so try a few times.
    let up = false, detail = '';
    for (let attempt = 0; attempt < 5 && !up; attempt++) {
      await page.waitForFunction(() => { const s = window.PodHopper.inspect(); return s.alive && s.phase === 'run'; }, { timeout: 15000, polling: 'raf' });
      const before = await get(page);
      await press(page, 'ArrowUp', 50); await settled(page);
      const after = await get(page);
      up = after.row === before.row - 1 && after.alive;
      detail = `row ${before.row} -> ${after.row}, alive ${after.alive}`;
    }
    check(up, `Arrow Up hops up a row (${detail})`);

    await press(page, 'KeyP');
    s = await get(page);
    check(s.state === 'paused', `P pauses (state ${s.state})`);
    await press(page, 'KeyH');
    s = await get(page);
    check(s.pauseHelp && s.drawn.includes('pause-help'), `H opens How to play from pause (help ${s.pauseHelp})`);
    await press(page, 'KeyH');
    s = await get(page);
    check(!s.pauseHelp && s.state === 'paused', `H again goes back to the pause menu (help ${s.pauseHelp})`);
    await press(page, 'Enter');
    s = await get(page);
    check(s.state === 'play', `Enter resumes (state ${s.state})`);
    const m0 = s.music, f0 = s.sfx;
    await press(page, 'KeyM');
    s = await get(page);
    check(s.music === !m0 && s.sfx === f0, `M switches only the music (music ${m0} -> ${s.music}, effects ${s.sfx})`);
    await press(page, 'KeyN');
    s = await get(page);
    check(s.sfx === !f0 && s.music === !m0, `N switches only the sound effects (effects ${f0} -> ${s.sfx})`);
    await press(page, 'KeyM'); await press(page, 'KeyN');

    // Q from pause ends the run on the teaching end screen, not straight on the title
    await press(page, 'KeyP'); await press(page, 'KeyQ', 400);
    s = await get(page);
    check(s.state === 'results' && s.end && s.end.canNow.length >= 2 && s.end.next.length >= 2 && s.end.review.length >= 1 && s.drawn.includes('end-cannow'),
      `P then Q shows the end screen with "you can now", next steps and the open question (state ${s.state}, review ${s.end && s.end.review.length})`);
    await press(page, 'ArrowRight');
    s = await get(page);
    check(s.resPage === 1 && s.drawn.includes('end-review'), `Arrow Right turns to the review page (page ${s.resPage})`);
    await sleep(1000);
    await press(page, 'Enter', 400);
    s = await get(page);
    check(s.state === 'title', `Enter after a quit goes to the title (state ${s.state})`);
  } catch (e) {
    fails.push(String(e && e.stack || e));
  }
  return finish(name, t, fails);
}

async function selfTest(browser, ed) {
  const name = `${ed.file} self-test`;
  const t = await open(browser, ed.file, '?selftest=1');
  const fails = [];
  try {
    await t.page.waitForFunction(() => document.title === 'SELFTEST_DONE', { timeout: 120000, polling: 250 });
    const data = JSON.parse(await t.page.$eval('#selftest-result', (el) => el.textContent));
    for (const s of data.steps) {
      console.log(`     ${s.passed ? 'PASS' : 'FAIL'} ${s.step}: ${s.detail}`);
      if (!s.passed) fails.push(`self-test step "${s.step}" failed: ${s.detail}`);
    }
    const seen = data.steps.map((s) => s.step);
    for (const step of SELFTEST_STEPS) if (!seen.includes(step)) fails.push(`self-test step "${step}" did not run`);
  } catch (e) {
    fails.push('the self-test did not report: ' + String(e && e.message || e));
  }
  return finish(name, t, fails);
}

// Opening a test link (?selftest=1 or ?shot=) on a booth machine must leave its Hall of Fame and settings alone,
// a bad stored value must not stop the game, and the page carries its Content-Security-Policy.
async function safety(browser, ed) {
  const name = `${ed.file} test links and saved data`;
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  const fails = [];
  const url = 'file://' + path.join(ROOT, ed.file);
  const real = JSON.stringify([{ name: 'ADA', score: 4321, mode: 'arcade' }]);
  try {
    await page.goto(url);
    await page.evaluate((s) => { localStorage.setItem('podhopper.scores', s); localStorage.setItem('podhopper.settings', '{"music":false}'); }, real);
    for (const q of ['?selftest=1', '?shot=results']) {
      await page.goto(url + q);
      await page.waitForFunction(() => document.title === 'SELFTEST_DONE' || document.title === 'SHOT_READY', { timeout: 120000, polling: 250 });
      const kept = await page.evaluate(() => [localStorage.getItem('podhopper.scores'), localStorage.getItem('podhopper.settings')]);
      if (kept[0] !== real) fails.push(`${q} changed the saved Hall of Fame (now ${kept[0]})`);
      if (kept[1] !== '{"music":false}') fails.push(`${q} changed the saved settings (now ${kept[1]})`);
    }
    for (const [k, v] of [['podhopper.scores', '{"x":1}'], ['podhopper.scores', '[null,{"score":"a"}]'], ['podhopper.settings', '[1]'], ['podhopper.settings', 'null']]) {
      await page.goto(url);
      await page.evaluate((a, b) => localStorage.setItem(a, b), k, v);
      await page.reload();
      await page.waitForFunction(() => window.PodHopper, { timeout: 30000 });
      await sleep(400);
      const st = await page.evaluate(() => window.PodHopper.inspect().state);
      if (st !== 'title') fails.push(`with ${k} = ${v} the game did not reach the title (state ${st})`);
    }
    const csp = await page.$eval('meta[http-equiv="Content-Security-Policy"]', (m) => m.content).catch(() => '');
    if (!/default-src 'none'/.test(csp)) fails.push(`no Content-Security-Policy with default-src 'none' (found "${csp}")`);
  } catch (e) { fails.push(String(e && e.stack || e)); }
  await ctx.close();
  if (errors.length) fails.push('page errors: ' + errors.join(' | '));
  console.log(`${fails.length ? 'FAIL' : 'ok  '} ${name}`);
  return fails.map((f) => `${name}: ${f}`);
}

async function shot(browser, ed, which, state) {
  const name = `${ed.file} ?shot=${which}`;
  const t = await open(browser, ed.file, '?shot=' + which);
  const fails = [];
  try {
    await t.page.waitForFunction(() => document.title === 'SHOT_READY', { timeout: 30000, polling: 100 });
    const r = await t.page.evaluate(() => {
      const c = document.getElementById('c');
      const px = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      const cols = new Set();
      for (let i = 0; i < px.length; i += 4 * 3) cols.add(px[i] << 16 | px[i + 1] << 8 | px[i + 2]);
      return { state: window.PodHopper.inspect().state, colours: cols.size };
    });
    if (r.state !== state) fails.push(`expected the ${state} state, got ${r.state}`);
    if (r.colours < 20) fails.push(`the screen looks blank (${r.colours} colours on the canvas)`);
    console.log(`     ${which}: drawn with ${r.colours} colours, state ${r.state}`);
  } catch (e) {
    fails.push(String(e && e.stack || e));
  }
  return finish(name, t, fails);
}

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--window-size=1280,752'],
  });
  const fails = [];
  try {
    for (const ed of EDITIONS) {
      fails.push(...await realInput(browser, ed));
      fails.push(...await selfTest(browser, ed));
      fails.push(...await safety(browser, ed));
      fails.push(...await shot(browser, ed, 'play', 'play'));
      fails.push(...await shot(browser, ed, 'results', 'results'));
    }
  } finally { await browser.close(); }
  if (fails.length) { console.error(fails.join('\n')); process.exit(1); }
  console.log('browser tests passed');
})();
