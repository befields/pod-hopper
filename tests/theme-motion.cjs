// Light mode and Pause motion tests for both editions (index.html, Red Hat; index-open.html, general):
//  1. keys: L switches light mode and R switches Pause motion, each is saved in localStorage and comes back
//     after a reload; neither touches music, sound, the mode or the game, and M and N still do only their jobs;
//  2. the system settings: prefers-color-scheme: light turns light mode on and prefers-reduced-motion: reduce
//     turns Pause motion on for a first visit, and a saved choice wins over them;
//  3. the visible controls: clicking the L and R buttons on the title screen switches them;
//  4. Pause motion: the title screen stands still (with motion on it moves), no confetti after a right answer,
//     and the game stays playable (Enter, the level card, a hop);
//  5. contrast: key text in light mode (title, the settings buttons, the HUD question, the pause menu, the fact
//     card, the end screen) is at least 4.5:1 against what is behind it, and never dark text on red.
// Usage: node tests/theme-motion.cjs   (CHROME_PATH overrides /usr/bin/google-chrome; pictures go to shots/)
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const ROOT = path.resolve(__dirname, '..');
const SHOTS = path.join(ROOT, 'shots');
const EDITIONS = ['index.html', 'index-open.html'];
const TILE = 32;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Each case gets its own browser context, so localStorage starts empty.
async function open(browser, file, query = '', media = []) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const errors = [];
  const requests = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('request', (r) => { const u = r.url(); if (!/^(file|data|blob):/.test(u)) requests.push(u); });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'no-preference' }, ...media]);
  await page.setViewport({ width: 1280, height: 752 });
  await page.goto('file://' + path.join(ROOT, file) + query);
  await page.bringToFront();
  await page.waitForFunction(() => window.PodHopper, { timeout: 30000 });
  return { context, page, errors, requests };
}
async function reload(t) {
  await t.page.reload();
  await t.page.waitForFunction(() => window.PodHopper, { timeout: 30000 });
}
async function finish(name, t, fails) {
  await t.page.screenshot({ path: path.join(SHOTS, name.replace(/[^\w.-]+/g, '_') + '.png') }).catch(() => {});
  await t.context.close();
  if (t.errors.length) fails.push('page errors: ' + t.errors.join(' | '));
  if (t.requests.length) fails.push('network requests: ' + t.requests.join(', '));
  console.log(`${fails.length ? 'FAIL' : 'ok  '} ${name}`);
  return fails.map((f) => `${name}: ${f}`);
}
const get = (page) => page.evaluate(() => window.PodHopper.inspect());
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('podhopper.settings') || '{}'));
const press = async (page, key, settle = 250) => { await page.keyboard.press(key); await sleep(settle); };
const canvasHash = (page) => page.evaluate(() => {
  const c = document.getElementById('c'), px = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  let h = 2166136261; for (let i = 0; i < px.length; i += 4) { h ^= px[i] | px[i + 1] << 8 | px[i + 2] << 16; h = Math.imul(h, 16777619); }
  return h >>> 0;
});
const htmlLight = (page) => page.evaluate(() => document.documentElement.classList.contains('light'));
// The HUD background colour (top left corner of the canvas): dark navy in dark mode, near white in light mode.
const hudLum = (page) => page.evaluate(() => {
  const d = document.getElementById('c').getContext('2d').getImageData(2, 40, 1, 1).data;
  return (0.2126 * d[0] + 0.7152 * d[1] + 0.0722 * d[2]) / 255;
});

async function pad(browser, file) {
  const name = `${file} gamepad Select and Y`;
  const t = await open(browser, file);
  const { page } = t;
  const fails = [];
  const check = (ok, msg) => { if (!ok) fails.push(msg); return ok; };
  try {
    await sleep(600);
    // A stand-in gamepad: the test presses and releases its buttons by number (standard mapping).
    await page.evaluate(() => { window.__pad = { buttons: Array.from({ length: 17 }, () => ({ pressed: false })), axes: [0, 0] }; navigator.getGamepads = () => [window.__pad]; });
    const tap = async (i) => { await page.evaluate((n) => { window.__pad.buttons[n].pressed = true; }, i); await sleep(250); await page.evaluate((n) => { window.__pad.buttons[n].pressed = false; }, i); await sleep(250); };
    let s = await get(page);
    const l0 = s.light, c0 = s.calm;
    await tap(8); s = await get(page);
    check(s.light === !l0 && s.calm === c0, `Select switches light mode (light ${l0} -> ${s.light}, calm ${s.calm})`);
    await tap(3); s = await get(page);
    check(s.calm === !c0 && s.light === !l0, `Y switches Pause motion (calm ${c0} -> ${s.calm})`);
    await tap(8); await tap(3); s = await get(page);
    check(s.light === l0 && s.calm === c0, `pressing each again switches back (light ${s.light}, calm ${s.calm})`);
    check((await saved(page)).light === l0, 'the gamepad choice is saved like the keys');
  } catch (e) { fails.push(e.message); }
  return finish(name, t, fails);
}

async function turnHint(browser, file) {
  const name = `${file} phone portrait: turn-sideways hint`;
  const t = await open(browser, file);
  const { page } = t;
  const fails = [];
  const check = (ok, msg) => { if (!ok) fails.push(msg); return ok; };
  try {
    const shown = async (w, h) => {
      await page.setViewport({ width: w, height: h, isMobile: true, hasTouch: true });
      await sleep(400);
      return page.evaluate(() => { const el = document.getElementById('turn'), r = el.getBoundingClientRect(), c = document.getElementById('c').getBoundingClientRect();
        return { on: getComputedStyle(el).display !== 'none', clear: r.bottom <= c.top, inside: r.left >= 0 && r.right <= innerWidth, size: parseFloat(getComputedStyle(el).fontSize) }; });
    };
    const p = await shown(390, 844);
    check(p.on && p.clear && p.inside && p.size >= 16, `a phone held upright shows the hint above the game, on screen, at 16 px or more (${JSON.stringify(p)})`);
    const l = await shown(844, 390);
    check(!l.on, 'a phone held sideways shows no hint');
  } catch (e) { fails.push(e.message); }
  return finish(name, t, fails);
}

async function keys(browser, file) {
  const name = `${file} L and R keys, saved`;
  const t = await open(browser, file);
  const { page } = t;
  const fails = [];
  const check = (ok, msg) => { if (!ok) fails.push(msg); return ok; };
  try {
    await sleep(600);
    let s = await get(page);
    check(!s.light && !s.calm, `a first visit with dark and full-motion system settings starts dark with motion (light ${s.light}, calm ${s.calm})`);
    check(await hudLum(page) < 0.2, 'the dark HUD is dark');
    const before = { music: s.music, sfx: s.sfx, mode: s.mode, state: s.state, titlePage: s.titlePage };

    await press(page, 'KeyL');
    s = await get(page);
    check(s.light && await htmlLight(page), `L turns light mode on (light ${s.light})`);
    check((await saved(page)).light === true, 'light mode is saved in localStorage');
    check(await hudLum(page) > 0.85, 'the light HUD is light (a light palette, not the dark one)');
    await press(page, 'KeyR');
    s = await get(page);
    check(s.calm, `R turns Pause motion on (calm ${s.calm})`);
    check((await saved(page)).calm === true, 'Pause motion is saved in localStorage');
    check(s.music === before.music && s.sfx === before.sfx && s.mode === before.mode && s.state === before.state && s.titlePage === before.titlePage,
      `L and R change nothing else (music ${s.music}, effects ${s.sfx}, mode ${s.mode}, state ${s.state}, page ${s.titlePage})`);

    await press(page, 'KeyM');
    s = await get(page);
    check(s.music === !before.music && s.light && s.calm, `M still switches only the music (music ${s.music}, light ${s.light}, calm ${s.calm})`);
    await press(page, 'KeyN');
    s = await get(page);
    check(s.sfx === !before.sfx && s.light && s.calm, `N still switches only the sound effects (effects ${s.sfx}, light ${s.light}, calm ${s.calm})`);
    await press(page, 'KeyM'); await press(page, 'KeyN');

    await reload(t);
    await sleep(400);
    s = await get(page);
    check(s.light && s.calm && await htmlLight(page), `both come back after a reload (light ${s.light}, calm ${s.calm})`);

    // In play, L and R don't move the hero or stop the game.
    await press(page, 'Enter', 400); await sleep(900); await press(page, 'Enter', 300);
    s = await get(page);
    if (check(s.state === 'play' && s.phase === 'run', `Enter starts a game with Pause motion on (state ${s.state}, phase ${s.phase})`)) {
      const x0 = s.x, row0 = s.row;
      await press(page, 'KeyL'); await press(page, 'KeyR');
      s = await get(page);
      check(!s.light && !s.calm && s.state === 'play' && s.x === x0 && s.row === row0, `L and R in play switch back without moving the hero (light ${s.light}, calm ${s.calm}, x ${x0} -> ${s.x})`);
      const st = await saved(page);
      check(st.light === false && st.calm === false, `switching off is saved too (${JSON.stringify(st)})`);
    }
  } catch (e) { fails.push(String(e && e.stack || e)); }
  return finish(name, t, fails);
}

async function system(browser, file) {
  const fails = [];
  const check = (ok, msg) => { if (!ok) fails.push(msg); return ok; };
  const out = [];
  let t = await open(browser, file, '', [{ name: 'prefers-color-scheme', value: 'light' }]);
  try {
    let s = await get(t.page);
    check(s.light && !s.calm && await htmlLight(t.page), `prefers-color-scheme: light starts in light mode on a first visit (light ${s.light})`);
    await press(t.page, 'KeyL');
    await reload(t);
    s = await get(t.page);
    check(!s.light, `a saved choice of dark wins over prefers-color-scheme: light (light ${s.light})`);
  } catch (e) { fails.push(String(e && e.stack || e)); }
  out.push(...await finish(`${file} prefers-color-scheme`, t, fails.splice(0)));

  t = await open(browser, file, '', [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  try {
    let s = await get(t.page);
    check(s.calm && !s.light, `prefers-reduced-motion: reduce turns Pause motion on for a first visit (calm ${s.calm})`);
    await sleep(500);
    const h1 = await canvasHash(t.page); await sleep(1500); const h2 = await canvasHash(t.page);
    check(h1 === h2, 'with Pause motion the title screen stands still (no attract demo, scrolling or blinking)');
    await press(t.page, 'KeyR');
    await reload(t);
    s = await get(t.page);
    check(!s.calm, `a saved choice of motion on wins over prefers-reduced-motion (calm ${s.calm})`);
    await sleep(300);
    const h3 = await canvasHash(t.page); await sleep(1500); const h4 = await canvasHash(t.page);
    check(h3 !== h4, 'with motion on the title screen moves');
  } catch (e) { fails.push(String(e && e.stack || e)); }
  out.push(...await finish(`${file} prefers-reduced-motion`, t, fails.splice(0)));
  return out;
}

async function controls(browser, file) {
  const name = `${file} title buttons`;
  const t = await open(browser, file);
  const { page } = t;
  const fails = [];
  const check = (ok, msg) => { if (!ok) fails.push(msg); return ok; };
  try {
    await sleep(600);
    let s = await get(page);
    check(s.drawn.includes('toggle-theme') && s.drawn.includes('toggle-motion'), 'the title screen shows the light mode and Pause motion buttons');
    const box = await page.$eval('#c', (c) => { const r = c.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
    const click = async (a) => {
      const h = (await get(page)).hits.find((x) => x.a === a);
      if (!h) return false;
      await page.mouse.click(box.x + (h.x + h.w / 2) / 640 * box.w, box.y + (h.y + h.h / 2) / 376 * box.h);
      await sleep(250);
      return true;
    };
    check(await click('theme'), 'the light mode button has a click area');
    s = await get(page);
    check(s.light && s.state === 'title', `clicking LIGHT MODE switches light mode on and stays on the title (light ${s.light}, state ${s.state})`);
    check(await click('motion'), 'the Pause motion button has a click area');
    s = await get(page);
    check(s.calm && s.state === 'title', `clicking PAUSE MOTION switches it on (calm ${s.calm}, state ${s.state})`);
    const st = await saved(page);
    check(st.light === true && st.calm === true, `the clicks are saved (${JSON.stringify(st)})`);
    // the pause menu has them too
    await press(page, 'Enter', 400); await sleep(900); await press(page, 'Enter', 300); await press(page, 'KeyP');
    s = await get(page);
    check(s.state === 'paused' && s.drawn.includes('toggle-theme') && s.drawn.includes('toggle-motion'), `the pause menu shows the buttons (state ${s.state})`);
    check(await click('motion'), 'the pause menu Pause motion button has a click area');
    s = await get(page);
    check(!s.calm && s.state === 'paused', `clicking it in the pause menu switches it and stays paused (calm ${s.calm}, state ${s.state})`);
  } catch (e) { fails.push(String(e && e.stack || e)); }
  return finish(name, t, fails);
}

async function calmPlay(browser, file) {
  const fails = [];
  const check = (ok, msg) => { if (!ok) fails.push(msg); return ok; };
  const out = [];
  let t = await open(browser, file, '?shot=factok&motion=paused');
  try {
    const s = await get(t.page);
    check(s.calm && s.phase === 'reveal' && s.particles === 0, `Pause motion: a right answer shows its fact card with no confetti (calm ${s.calm}, phase ${s.phase}, particles ${s.particles})`);
  } catch (e) { fails.push(String(e && e.stack || e)); }
  out.push(...await finish(`${file} Pause motion: no confetti`, t, fails.splice(0)));

  t = await open(browser, file, '?motion=paused');
  const { page } = t;
  try {
    await press(page, 'Enter', 400);
    let s = await get(page);
    check(s.state === 'play' && s.phase === 'card', `Pause motion: Enter starts on the level card (state ${s.state}, phase ${s.phase})`);
    await sleep(900); await press(page, 'Enter', 300);
    s = await get(page);
    if (check(s.phase === 'run', `Enter closes the card (phase ${s.phase})`)) {
      const h1 = await canvasHash(page); await sleep(700); const h2 = await canvasHash(page);
      check(h1 !== h2, 'the traffic still moves in play (it is the game, not decoration)');
      const x0 = s.x;
      await press(page, 'ArrowLeft', 50);
      await page.waitForFunction(() => !window.PodHopper.inspect().hop, { timeout: 5000, polling: 'raf' });
      s = await get(page);
      check(Math.abs(s.x - (x0 - TILE)) < 0.5, `Arrow Left still hops one tile (x ${x0} -> ${s.x})`);
    }
  } catch (e) { fails.push(String(e && e.stack || e)); }
  out.push(...await finish(`${file} Pause motion: playable`, t, fails.splice(0)));
  return out;
}

// Contrast: in each box, the background is the commonest colour. Text is every colour (over 0.5% of the box)
// that differs from it by more than 2:1 (thin decorative lines are fainter than that). Each text colour must
// reach 4.5:1 against every background-like colour (over 8% of the box and within 1.6:1 of the commonest), and
// dark text never sits on red. The settings buttons are measured one by one, inside each button.
async function contrast(browser, file) {
  const fails = [];
  const out = [];
  const CASES = [
    ['title', '?theme=light&motion=paused', null, [
      ['subtitle', 150, 104, 340, 18], ['what you will learn', 114, 122, 412, 38], ['mode panel', 176, 176, 288, 32], 'buttons', ['top score', 150, 271, 340, 10]]],
    ['HUD question', '?shot=play&theme=light', null, [['question', 6, 13, 628, 34], ['score line', 4, 2, 440, 11]]],
    ['pause menu', '?shot=play&theme=light', 'KeyP', [['pause menu', 176, 166, 288, 44], 'buttons']],
    ['fact card', '?shot=fact&theme=light', null, [['fact card', 44, 70, 552, 270]]],
    ['end screen', '?shot=results&theme=light', null, [['end screen', 56, 62, 528, 270]]],
  ];
  for (const [label, query, key, boxes] of CASES) {
    const t = await open(browser, file, query);
    try {
      await t.page.waitForFunction(() => !/SHOT/.test(location.search) || document.title === 'SHOT_READY', { timeout: 30000, polling: 100 });
      await sleep(500);
      if (key) await press(t.page, key, 400);
      const s = await get(t.page);
      if (!s.light) fails.push(`${label}: light mode is not on`);
      const list = boxes.flatMap((b) => b !== 'buttons' ? [b] : s.hits.map((hb) => [hb.a + ' button', hb.x + 4, hb.y + 5, hb.w - 8, hb.h - 10]));
      if (boxes.includes('buttons') && s.hits.length !== 4) fails.push(`${label}: expected 4 settings buttons, found ${s.hits.length}`);
      for (const [what, x, y, w, h] of list) {
        const r = await t.page.evaluate((x, y, w, h) => {
          const d = document.getElementById('c').getContext('2d').getImageData(x, y, w, h).data;
          const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
          const lum = (c) => 0.2126 * lin(c >> 16 & 255) + 0.7152 * lin(c >> 8 & 255) + 0.0722 * lin(c & 255);
          const ratio = (a, b) => { const la = lum(a), lb = lum(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); };
          const n = new Map();
          for (let i = 0; i < d.length; i += 4) { const c = d[i] << 16 | d[i + 1] << 8 | d[i + 2]; n.set(c, (n.get(c) || 0) + 1); }
          const total = d.length / 4, all = [...n.entries()].sort((a, b) => b[1] - a[1]);
          const bg = all[0][0], fills = all.filter(([c, k]) => k / total > 0.08 && ratio(c, bg) < 1.6).map(([c]) => c);
          const texts = all.filter(([c, k]) => k / total > 0.005 && ratio(c, bg) > 2).map(([c]) => c);
          let worst = Infinity, pair = null, redDark = false;
          for (const tc of texts) for (const f of fills) {
            if (f === tc) continue;
            const q = ratio(tc, f);
            if (q < worst) { worst = q; pair = [tc, f]; }
            const fr = f >> 16 & 255, fg = f >> 8 & 255, fb = f & 255;
            if (fr > 170 && fg < 90 && fb < 90 && lum(tc) < 0.05) redDark = true;
          }
          const hex = (c) => '#' + c.toString(16).padStart(6, '0');
          return { worst, pair: pair && pair.map(hex), texts: texts.length, bgLum: lum(bg), redDark };
        }, x, y, w, h);
        const ok = r.texts > 0 && r.worst >= 4.5 && !r.redDark && r.bgLum > 0.5;
        console.log(`     ${ok ? 'PASS' : 'FAIL'} ${label} / ${what}: ${r.texts ? r.worst.toFixed(2) + ':1' : 'no text found'}${r.pair ? ' (' + r.pair.join(' on ') + ')' : ''}, background luminance ${r.bgLum.toFixed(2)}`);
        if (!r.texts) fails.push(`${label} / ${what}: no text found in the box`);
        else if (r.worst < 4.5) fails.push(`${label} / ${what}: contrast ${r.worst.toFixed(2)}:1 is under 4.5:1 (${r.pair.join(' on ')})`);
        if (r.redDark) fails.push(`${label} / ${what}: dark text on red`);
        if (r.bgLum <= 0.5) fails.push(`${label} / ${what}: the background is not light (luminance ${r.bgLum.toFixed(2)})`);
      }
    } catch (e) { fails.push(String(e && e.stack || e)); }
    out.push(...await finish(`${file} light contrast: ${label}`, t, fails.splice(0)));
  }
  return out;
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
    for (const file of EDITIONS) {
      fails.push(...await keys(browser, file));
      fails.push(...await pad(browser, file));
      fails.push(...await turnHint(browser, file));
      fails.push(...await system(browser, file));
      fails.push(...await controls(browser, file));
      fails.push(...await calmPlay(browser, file));
      fails.push(...await contrast(browser, file));
    }
  } finally { await browser.close(); }
  if (fails.length) { console.error(fails.join('\n')); process.exit(1); }
  console.log('light mode and Pause motion tests passed');
})();
