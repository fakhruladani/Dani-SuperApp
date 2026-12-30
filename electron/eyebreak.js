// Desktop side of the 20-20-20 eye breaks (rules in shared/eyebreak.js): counts screen time from the system
// idle time, and when a break is due shows a small always-on-top window with a 20-second countdown, without
// taking the keyboard focus, so it also appears over full-screen apps.
import { BrowserWindow, powerMonitor, screen } from 'electron';
import * as db from './db.js';
import { step, fresh, snooze as snoozeSt, reset as resetSt, secondsLeft, count, config } from '../shared/eyebreak.js';

let st = fresh(Date.now()), timer = null, win = null, closeTimer = null, locked = false, deps = null;
let active = false; // turned on by hand each time; never saved, so the app always starts with it off
const cfg = () => ({ ...config(db.getSetting('eyeBreak', null)), on: active });
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const record = (kind) => { db.setSetting('eyeStats', count(db.getSetting('eyeStats', null), today(), kind), true); deps.send('eye:changed', status()); };

export function status() {
  const s = db.getSetting('eyeStats', null) || {};
  return { ...cfg(), left: secondsLeft(st, cfg()), showing: !!win, today: s[today()] || { done: 0, skipped: 0 }, stats: s };
}

function tick() {
  let idle = 0;
  try { idle = powerMonitor.getSystemIdleTime(); } catch { /* not supported */ }
  const r = step(st, { now: Date.now(), idleSec: idle, locked, cfg: cfg() });
  st = r.state;
  if (r.due) show();
}

export function show() {
  if (win || !active) return;
  const c = cfg();
  const { workArea } = screen.getPrimaryDisplay();
  const w = 400, h = 250;
  win = new BrowserWindow({
    width: w, height: h, x: Math.round(workArea.x + (workArea.width - w) / 2), y: Math.round(workArea.y + workArea.height * 0.18),
    frame: false, resizable: false, skipTaskbar: true, alwaysOnTop: true, focusable: true, show: false,
    backgroundColor: deps.colors().surface, webPreferences: deps.webPreferences
  });
  win.setAlwaysOnTop(true, 'screen-saver');
  deps.harden(win);
  deps.load(win, '/eye');
  win.once('ready-to-show', () => win && win.showInactive());
  win.on('closed', () => { win = null; clearTimeout(closeTimer); deps.send('eye:changed', status()); });
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => finish('done'), (c.duration + 40) * 1000); // safety net if the page never answers
  deps.send('eye:changed', status());
}

/** done | skipped | snooze */
export function finish(kind, min = 5) {
  if (kind === 'snooze') st = snoozeSt(st, min, cfg());
  else { st = resetSt(st, Date.now()); record(kind === 'skipped' ? 'skipped' : 'done'); }
  if (win) win.close();
}

export function start(d) {
  deps = d;
  st = fresh(Date.now());
  clearInterval(timer);
  timer = setInterval(tick, 15000);
  powerMonitor.on('lock-screen', () => { locked = true; st = resetSt(st, Date.now()); });
  powerMonitor.on('unlock-screen', () => { locked = false; st = resetSt(st, Date.now()); });
  powerMonitor.on('resume', () => { st = resetSt(st, Date.now()); });
}

export function setActive(on) { active = !!on; st = resetSt(st, Date.now()); if (!active && win) win.close(); deps?.send('eye:changed', status()); return status(); }
export function settingChanged() { st = resetSt(st, Date.now()); deps?.send('eye:changed', status()); }
export function stop() { clearInterval(timer); clearTimeout(closeTimer); if (win) win.destroy(); }
