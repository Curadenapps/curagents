// Phone check: BRISTLE on an emulated iPhone held sideways, driven only through the on-screen controls.
// Modelled on OpenGame's mobile gates (github.com/nexu-io/opengame, Apache-2.0): four synthetic players
// (idle, masher, edge sweeper, hesitant) must finish with no page errors, no NaN state, no horizontal overflow,
// and the controls must show in play and hide in menus. Also: tap through the title into a new game, and the
// "turn your phone" card in portrait.
//   node tests/mobile.cjs            (after node build.mjs; needs Playwright + Chromium)
const { chromium, devices } = require('playwright');
const path = require('path');

const FILE = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
let failed = 0;
const check = (ok, what) => { console.log((ok ? '  ok   ' : '  FAIL ') + what); if (!ok) failed++; };

async function page(b, device, url) {
  const ctx = await b.newContext({ ...devices[device] });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto(url); await pg.waitForTimeout(1200);
  await pg.evaluate(() => {
    // game-time wait (headless frames are slow) and pointer helpers for holds and drags
    window.__wait = (s) => new Promise((r) => { const g = window.BRISTLE.g, t0 = g.time; const f = () => (g.time - t0 >= s ? r() : requestAnimationFrame(f)); f(); });
    window.__ptr = (sel, type, id, x, y) => { const el = document.querySelector(sel); const r = el.getBoundingClientRect();
      el.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', clientX: x ?? r.left + r.width / 2, clientY: y ?? r.top + r.height / 2, bubbles: true, cancelable: true })); };
    window.__state = () => { const g = window.BRISTLE.g, p = g.player; const nums = [p.x, p.y, p.vx, p.vy, p.hp, g.cam.x, g.cam.y];
      return { ok: nums.every(Number.isFinite), x: p.x, y: p.y, state: g.state, overflow: document.documentElement.scrollWidth > innerWidth,
        shown: document.querySelector('.touch').classList.contains('show') }; };
  });
  return { pg, errs, ctx };
}
const wait = (pg, s) => pg.evaluate((s) => window.__wait(s), s);
const tap = async (pg, sel, id, hold = 0.06) => { await pg.evaluate(([s, i]) => window.__ptr(s, 'pointerdown', i), [sel, id]); await wait(pg, hold); await pg.evaluate(([s, i]) => window.__ptr(s, 'pointerup', i), [sel, id]); };
const stick = async (pg, dx, dy, secs) => {
  await pg.evaluate(([dx, dy]) => { window.__ptr('.t-zone', 'pointerdown', 1, 140, 260); window.__ptr('.t-zone', 'pointermove', 1, 140 + dx, 260 + dy); }, [dx, dy]);
  await wait(pg, secs); await pg.evaluate(() => window.__ptr('.t-zone', 'pointerup', 1, 140, 260));
};
const BTN = ['.t-jump', '.t-slash', '.t-dash', '.t-shot', '.t-focus'];

const PERSONAS = {
  idle: async (pg) => { await wait(pg, 8); },
  masher: async (pg) => { for (let i = 0; i < 60; i++) { await tap(pg, BTN[i % BTN.length], 2 + (i % 3), 0.03); if (i % 10 === 0) await stick(pg, i % 20 ? 60 : -60, 0, 0.3); } },
  edge_sweeper: async (pg) => { for (let i = 0; i < 4; i++) { await stick(pg, 70, 0, 2.5); await stick(pg, -70, 0, 2.5); } },
  hesitant: async (pg) => { for (let i = 0; i < 8; i++) { await stick(pg, 40, -10, 0.5); await wait(pg, 0.8); await tap(pg, '.t-jump', 2, 0.2); await wait(pg, 0.6); await tap(pg, '.t-slash', 3); } },
};

(async () => {
  const b = await chromium.launch({ args: ARGS });

  console.log('title -> new game by touch');
  {
    const { pg, errs, ctx } = await page(b, 'iPhone 13 landscape', FILE);
    await wait(pg, 1.5); await pg.touchscreen.tap(420, 200); await wait(pg, 1.2);
    const items = await pg.$$('.title-menu .ui-item'); check(items.length > 0, 'title menu appears after a tap');
    const newGame = await pg.$('.title-menu .ui-item:has-text("New")'); if (newGame) { const bx = await newGame.boundingBox(); await pg.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2); }
    await wait(pg, 3); const st = await pg.evaluate(() => window.__state());
    check(st.state === 'play', 'tapping New Game starts play (state ' + st.state + ')');
    check(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs[0] : '')); await ctx.close();
  }

  console.log('iPhone-style taps (pointer events only, no mouse events)');
  {
    const { pg, errs, ctx } = await page(b, 'iPhone 13 landscape', FILE);
    const tapOnly = (x, y) => pg.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y) || document.body;
      for (const t of ['pointerdown', 'pointerup']) el.dispatchEvent(new PointerEvent(t, { pointerId: 7, pointerType: 'touch', clientX: x, clientY: y, bubbles: true, cancelable: true })); }, [x, y]);
    await wait(pg, 1.5); await tapOnly(420, 200); await wait(pg, 0.8);
    check(await pg.evaluate(() => document.querySelector('.title-scr')?.classList.contains('is-revealed') ?? false), 'a tap on "Tap to start" opens the title menu');
    await pg.goto(FILE + '?room=crown-gate&god'); await pg.waitForTimeout(1200);
    await pg.evaluate(() => { window.__wait = (s) => new Promise((r) => { const g = window.BRISTLE.g, t0 = g.time; const f = () => (g.time - t0 >= s ? r() : requestAnimationFrame(f)); f(); }); });
    await wait(pg, 2.5);
    await pg.evaluate(() => { window.BRISTLE.g.save.flags['met-derek'] = true; window.BRISTLE.g.ui.talk('derek'); });
    await wait(pg, 1.5); const t0 = await pg.evaluate(() => document.querySelector('.dlg-text')?.textContent ?? '');
    for (let i = 0; i < 3; i++) { await tapOnly(420, 120); await wait(pg, 0.5); }
    const choices = await pg.evaluate(() => document.querySelectorAll('.dlg-choices.is-on .ui-item').length);
    check(t0.length > 0 && choices > 0, 'taps advance Derek\'s dialogue to the choices');
    check(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs[0] : '')); await ctx.close();
  }

  for (const [name, run] of Object.entries(PERSONAS)) {
    console.log('persona: ' + name);
    const { pg, errs, ctx } = await page(b, 'iPhone 13 landscape', FILE + '?room=crown-gate&god');
    await wait(pg, 2.5); await pg.touchscreen.tap(420, 120); await wait(pg, 0.3);
    const before = await pg.evaluate(() => window.__state());
    check(before.shown, 'controls shown in play');
    await run(pg);
    const after = await pg.evaluate(() => window.__state());
    check(after.ok, 'no NaN in player or camera');
    check(!after.overflow, 'no horizontal overflow at phone size');
    if (name !== 'idle') check(Math.abs(after.x - before.x) > 20 || after.state !== 'play', 'the knight moved');
    check(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs[0] : ''));
    await ctx.close();
  }

  console.log('pause and portrait');
  {
    const { pg, errs, ctx } = await page(b, 'iPhone 13 landscape', FILE + '?room=crown-gate&god');
    await wait(pg, 2.5); await pg.touchscreen.tap(420, 120); await wait(pg, 0.3);
    await tap(pg, '.t-pause', 9); await pg.waitForTimeout(500);
    const st = await pg.evaluate(() => ({ open: window.BRISTLE.g.ui.isOpen(), shown: document.querySelector('.touch').classList.contains('show') }));
    check(st.open && !st.shown, 'pause button opens the menu and hides the controls');
    check(errs.length === 0, 'no page errors'); await ctx.close();
    const p2 = await page(b, 'iPhone 13', FILE);
    check(await p2.pg.evaluate(() => getComputedStyle(document.querySelector('.rotate')).display !== 'none'), 'portrait shows the turn-sideways card');
    await p2.ctx.close();
  }

  await b.close();
  console.log(failed ? `\n${failed} check(s) failed` : '\nOK: playable on a phone');
  process.exit(failed ? 1 : 0);
})();
