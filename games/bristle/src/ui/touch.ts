// On-screen controls for phones and tablets: a floating thumb stick on the left half, action buttons on the right,
// a pause button top right. They drive the same actions as the keyboard (Input.touch), so every move and combo works:
// slash chains, hold slash (Deep Clean, Circle Stroke), stick up + slash (Rising Sweep), hold shot to draw, etc.
// Shown during play when Settings > Touch controls is On, or on Auto with a touch screen; hidden in menus.
// Layout follows OpenGame's thumb-ergonomics guidance (github.com/nexu-io/opengame, Apache-2.0): targets of 56 px or
// more in the lower band, generous hit areas, and every press released on blur so nothing sticks.
import type { GameCore } from '../game/game';
import type { Action } from '../engine/input';

type Btn = { el: HTMLElement; action: Action; ptr: number | null };
const STICK_R = 54;          // px of travel for a full push
const DEAD = 0.22;           // stick dead zone
const DIR = 0.5;             // push past this to count as a direction press (up = interact, aim, Rising Sweep)

export const touchCapable = () => typeof window !== 'undefined' && ((window.matchMedia?.('(pointer: coarse)').matches ?? false) || 'ontouchstart' in window || navigator.maxTouchPoints > 0);

export class TouchControls {
  el: HTMLElement; private zone: HTMLElement; private base: HTMLElement; private knob: HTMLElement;
  private btns: Btn[] = []; private stickPtr: number | null = null; private ox = 0; private oy = 0;
  private dirs = new Set<Action>(); private shown = false; private seenTouch = touchCapable();
  constructor(private g: GameCore, parent: HTMLElement) {
    const div = (cls: string, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
    this.el = div('touch'); this.el.setAttribute('aria-hidden', 'true');
    this.zone = div('t-zone'); this.base = div('t-base'); this.knob = div('t-knob'); this.base.append(this.knob); this.zone.append(this.base);
    const pad = div('t-pad');
    const mk = (cls: string, label: string, action: Action, glyph: string) => { const b = div('t-btn ' + cls, `<i>${glyph}</i><span>${label}</span>`); pad.append(b); this.btns.push({ el: b, action, ptr: null }); return b; };
    mk('t-jump', 'Jump', 'jump', '⤒'); mk('t-slash', 'Slash', 'attack', '⟋'); mk('t-dash', 'Dash', 'dash', '»'); mk('t-shot', 'Shot', 'spell', '➶'); mk('t-focus', 'Heal', 'focus', '✚');
    const pause = div('t-btn t-pause', '<i>❚❚</i>'); this.btns.push({ el: pause, action: 'pause', ptr: null });
    this.el.append(this.zone, pad, pause); parent.append(this.el);
    this.wireStick(); for (const b of this.btns) this.wireBtn(b);
    window.addEventListener('touchstart', () => { this.seenTouch = true; }, { passive: true, capture: true });
    window.addEventListener('blur', () => this.release());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.release(); });
  }
  private wireBtn(b: Btn) {
    const up = (e: PointerEvent) => { if (b.ptr !== e.pointerId) return; b.ptr = null; b.el.classList.remove('on'); this.g.input.touch(b.action, false); };
    b.el.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation(); try { b.el.setPointerCapture(e.pointerId); } catch { /* synthetic or already released pointer */ } b.ptr = e.pointerId; b.el.classList.add('on');
      this.g.audio.unlock(); this.g.input.touch(b.action, true); navigator.vibrate?.(8);
    });
    b.el.addEventListener('pointerup', up); b.el.addEventListener('pointercancel', up); b.el.addEventListener('lostpointercapture', up);
  }
  private wireStick() {
    const z = this.zone;
    z.addEventListener('pointerdown', (e) => {
      if (this.stickPtr !== null) return; e.preventDefault(); try { z.setPointerCapture(e.pointerId); } catch { /* synthetic or already released pointer */ } this.stickPtr = e.pointerId; this.g.audio.unlock();
      const r = z.getBoundingClientRect(); this.ox = e.clientX; this.oy = e.clientY;
      this.base.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`; this.base.classList.add('on'); this.move(e.clientX, e.clientY);
    });
    z.addEventListener('pointermove', (e) => { if (e.pointerId === this.stickPtr) this.move(e.clientX, e.clientY); });
    const end = (e: PointerEvent) => { if (e.pointerId !== this.stickPtr) return; this.stickPtr = null; this.base.classList.remove('on'); this.base.style.transform = ''; this.setStick(0, 0); };
    z.addEventListener('pointerup', end); z.addEventListener('pointercancel', end); z.addEventListener('lostpointercapture', end);
  }
  private move(x: number, y: number) {
    let dx = (x - this.ox) / STICK_R, dy = (y - this.oy) / STICK_R; const m = Math.hypot(dx, dy);
    if (m > 1) { dx /= m; dy /= m; }
    // the base follows a thumb that drifts too far, so the stick never runs out of travel
    if (m > 1.6) { this.ox = x - dx * STICK_R; this.oy = y - dy * STICK_R; const r = this.zone.getBoundingClientRect(); this.base.style.transform = `translate(${this.ox - r.left}px, ${this.oy - r.top}px)`; }
    this.knob.style.transform = `translate(${dx * STICK_R * 0.8}px, ${dy * STICK_R * 0.8}px)`;
    this.setStick(Math.abs(dx) < DEAD ? 0 : dx, Math.abs(dy) < DEAD ? 0 : dy);
  }
  private setStick(ax: number, ay: number) {
    const inp = this.g.input; inp.touchAx = ax; inp.touchAy = ay; inp.usingTouch = true;
    const want = new Set<Action>(); if (ax < -DIR) want.add('left'); if (ax > DIR) want.add('right'); if (ay < -DIR) want.add('up'); if (ay > DIR) want.add('down');
    for (const a of this.dirs) if (!want.has(a)) inp.touch(a, false);
    for (const a of want) if (!this.dirs.has(a)) inp.touch(a, true);
    this.dirs = want; if (!ax && !ay) this.knob.style.transform = '';
  }
  private release() {
    for (const b of this.btns) { b.ptr = null; b.el.classList.remove('on'); }
    this.stickPtr = null; this.base.classList.remove('on'); this.dirs.clear(); this.knob.style.transform = ''; this.g.input.touchClear();
  }
  /** Show during play only; each frame from main.ts. */
  update() {
    const s = this.g.save.settings, mode = s.touch ?? 'auto';
    const want = (mode === 'on' || (mode === 'auto' && this.seenTouch)) && this.g.state === 'play' && !this.g.ui.isOpen() && !this.g.modal;
    if (want !== this.shown) { this.shown = want; this.el.classList.toggle('show', want); if (!want) this.release(); }
    if (want) this.el.classList.toggle('dim', !!(this.g as any).busy?.());
    document.documentElement.classList.toggle('touching', this.g.input.usingTouch);
  }
}
