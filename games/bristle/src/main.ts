// Boot: build the game, load content modules, run the loop.
import './game/objects';
import './game/world/index';
import './game/enemies/index';
import './game/npc/index';
import { GameCore } from './game/game';
import { Audio } from './engine/audio';
import { Hud } from './ui/hud';
import { installUi } from './ui/index';
import { installProgress } from './game/progress/progress';
import { Tips } from './game/tips';
import { brand as BR, font as FT } from './design/tokens';
import { installShotHud, maybeDropRefill } from './game/shot';
import { TouchControls, touchCapable } from './ui/touch';
import { applySettings, saveSettings } from './ui/kit';
{ const rs = document.documentElement.style; rs.setProperty('--blue', BR.blue); rs.setProperty('--cerise', BR.cerise); rs.setProperty('--ink', BR.ink); rs.setProperty('--display', FT.display); rs.setProperty('--body', FT.body); }

declare const __BUILD_TIME__: string;
const view = document.getElementById('view') as HTMLCanvasElement;
const hudCv = document.getElementById('hud') as HTMLCanvasElement;
const root = document.getElementById('ui') as HTMLElement;

const g = new GameCore(view, new Audio());
const hud = new Hud(hudCv);
const progress = installProgress(g);
const tips = new Tips(g); (window as any).BRISTLE_TIPS = tips;
const ui = installUi(g, hud, root);
g.ui = ui;
const touch = new TouchControls(g, document.getElementById('game') as HTMLElement);
// a "turn your phone sideways" card for portrait touch screens (CSS shows it)
{ const r = document.createElement('div'); r.className = 'rotate'; r.innerHTML = '<div class="rotate-phone"></div><p>Turn your phone sideways</p><small>BRISTLE plays in landscape</small>'; document.body.append(r); }
// on phones, the first tap goes full screen and locks landscape where the browser allows it (ignored elsewhere, e.g. in a frame)
if (touchCapable()) window.addEventListener('pointerup', () => {
  const d = document.documentElement as any;
  Promise.resolve(document.fullscreenElement || window !== window.top ? null : d.requestFullscreen?.({ navigationUI: 'hide' })).then(() => (screen.orientation as any)?.lock?.('landscape')).catch(() => {});
}, { once: true });
(window as any).BRISTLE = { g, build: typeof __BUILD_TIME__ === 'string' ? __BUILD_TIME__ : 'dev' };
window.addEventListener('pointerdown', () => g.audio.unlock());
window.addEventListener('keydown', () => g.audio.unlock());

// Dev helpers: ?room=<id>&door=<marker>&all (all abilities) &god (no damage)
installShotHud(g as any); (g as any).dropRefill = maybeDropRefill;
const qs = new URLSearchParams(location.search);
if (qs.get('room')) { g.save.room = qs.get('room')!; g.save.door = qs.get('door') ?? '@'; }
if (qs.has('all')) { Object.keys(g.save.abilities).forEach((k) => ((g.save.abilities as any)[k] = true)); for (const o of ['vanguard', 'duelist', 'ranger', 'lancer']) g.save.flags['order-' + o] = true; g.save.flags['orders-dev'] = true; }
if (qs.get('order')) g.save.flags.order = qs.get('order')!;
if (qs.has('room') || qs.has('play')) { g.startGame(false); }
if (qs.has('god')) { const orig = g.hurtPlayer.bind(g); g.hurtPlayer = () => {}; (window as any).BRISTLE.ungod = () => (g.hurtPlayer = orig); }

const STEP = 1 / 120;
let last = performance.now(), acc = 0;
function frame(now: number) {
  requestAnimationFrame(frame);
  const real = Math.min(0.1, (now - last) / 1000); last = now; g.time += real;
  g.input.layout = g.save.settings.layout === 'qwer' ? 'qwer' : 'zxc';
  g.input.poll(g.time);
  progress.update(real);
  ui.update(real);
  acc += real; let n = 0;
  while (acc >= STEP && n < 12) { g.update(STEP); acc -= STEP; n++; }
  if (n === 12) acc = 0;
  if (!g.modal) tips.update(real);
  g.dt = real;
  g.draw();
  hud.draw(g, real);
  touch.update();
  autoQuality(real);
}
// Automatic quality: while playing, if frames run slow for a few seconds, step down (Sharp -> Balanced -> Performance).
// Choosing Quality in Settings turns this off.
let slowT = 0, playT = 0, avg = 1 / 60;
function autoQuality(dt: number) {
  const s = g.save.settings; if (s.qualityAuto === false || g.state !== 'play' || document.hidden) return;
  playT += dt; avg += (dt - avg) * 0.05; if (playT < 2) return;
  slowT = avg > 1 / 42 ? slowT + dt : Math.max(0, slowT - dt * 0.5);
  if (slowT > 3 && s.quality > 0.5) { s.quality = s.quality > 0.8 ? 0.75 : 0.5; applySettings(g); saveSettings(g); slowT = 0; console.info('BRISTLE: quality lowered to ' + s.quality); }
}
requestAnimationFrame(frame);
document.addEventListener('visibilitychange', () => { if (document.hidden && g.state === 'play') { g.state = 'paused'; } });
