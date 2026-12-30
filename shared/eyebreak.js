// 20-20-20 eye breaks: every 20 minutes of screen time, look at something about 20 feet (6 m) away for
// 20 seconds. Pure timing logic here; the desktop side (idle time, the break window) is electron/eyebreak.js.
//
// Screen time only counts while the user is at the computer: being idle for AWAY_SEC or a locked screen /
// sleep counts as a natural break and starts the 20 minutes again.

// Off until turned on, and off again every time the app starts (the on/off state is not saved).
export const DEFAULTS = { on: false, interval: 20, duration: 20 };
export const AWAY_SEC = 300; // idle this long = away from the screen
const MAX_STEP = 120000; // a longer gap between ticks (sleep, frozen app) = away

export const config = (c) => ({ ...DEFAULTS, ...(c || {}) });
export const fresh = (now) => ({ workMs: 0, last: now, breakUntil: 0 });

/** One tick. Returns the new state and whether a break is due now. */
export function step(st, { now, idleSec = 0, locked = false, cfg }) {
  const c = config(cfg);
  const s = { ...st };
  const dt = now - (s.last ?? now);
  s.last = now;
  if (!c.on) return { state: { ...s, workMs: 0 }, due: false };
  if (locked || idleSec >= AWAY_SEC || dt > MAX_STEP || dt < 0) { s.workMs = 0; return { state: s, due: false }; }
  if (now < s.breakUntil) return { state: s, due: false }; // a break is on screen
  s.workMs += dt;
  if (s.workMs >= c.interval * 60000) {
    s.workMs = 0;
    s.breakUntil = now + c.duration * 1000 + 5000;
    return { state: s, due: true };
  }
  return { state: s, due: false };
}

/** Ask again after `min` minutes of screen time. */
export const snooze = (st, min, cfg) => ({ ...st, workMs: Math.max(0, config(cfg).interval - min) * 60000, breakUntil: 0 });
/** Break taken now (from the button, or finished): the next one is a full interval away. */
export const reset = (st, now) => ({ ...st, workMs: 0, last: now, breakUntil: 0 });

/** Seconds of screen time left before the next break. */
export const secondsLeft = (st, cfg) => Math.max(0, Math.round((config(cfg).interval * 60000 - (st.workMs || 0)) / 1000));

/** Daily counts kept for 60 days: { 'YYYY-MM-DD': { done, skipped } }. */
export function count(stats, day, kind) {
  const s = { ...(stats || {}) };
  s[day] = { done: 0, skipped: 0, ...(s[day] || {}) };
  s[day][kind] = (s[day][kind] || 0) + 1;
  const keep = Object.keys(s).sort().slice(-60);
  return Object.fromEntries(keep.map((k) => [k, s[k]]));
}
