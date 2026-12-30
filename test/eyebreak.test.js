// 20-20-20 eye breaks: only screen time counts, being away resets it, snooze and stats.
import test from 'node:test';
import assert from 'node:assert/strict';
import { step, fresh, snooze, reset, secondsLeft, count, AWAY_SEC } from '../shared/eyebreak.js';

const run = (st, from, minutes, extra = {}) => {
  let due = 0, now = from;
  for (let i = 0; i < minutes * 4; i++) { now += 15000; const r = step(st, { now, cfg: { on: true, interval: 20, duration: 20 }, ...extra }); st = r.state; if (r.due) due++; }
  return { st, due, now };
};

test('a break is due after 20 minutes of screen time, then counting starts again', () => {
  let r = run(fresh(0), 0, 19.5);
  assert.equal(r.due, 0);
  assert.ok(secondsLeft(r.st, {}) <= 30);
  r = run(r.st, r.now, 1);
  assert.equal(r.due, 1);
  r = run(r.st, r.now, 19);
  assert.equal(r.due, 0, 'no second break within the next 19 minutes');
});

test('being away, a locked screen or sleep resets the count; turned off never fires', () => {
  let r = run(fresh(0), 0, 15);
  const away = step(r.st, { now: r.now + 15000, idleSec: AWAY_SEC, cfg: { on: true } });
  assert.equal(away.state.workMs, 0);
  const locked = step(r.st, { now: r.now + 15000, locked: true, cfg: { on: true } });
  assert.equal(locked.state.workMs, 0);
  const slept = step(r.st, { now: r.now + 30 * 60000, cfg: { on: true } });
  assert.equal(slept.state.workMs, 0, 'a long gap between ticks is not screen time');
  const reading = step(r.st, { now: r.now + 15000, idleSec: 90, cfg: { on: true } });
  assert.ok(reading.state.workMs > r.st.workMs, 'reading without touching the mouse still counts');
  assert.equal(run(fresh(0), 0, 60, { cfg: { on: false } }).due, 0);
  assert.equal(run(fresh(0), 0, 60, { cfg: {} }).due, 0, 'off by default');
});

test('snooze, reset, custom interval, daily stats', () => {
  const s = snooze(fresh(0), 5, { interval: 20 });
  assert.equal(secondsLeft(s, { interval: 20 }), 300);
  assert.equal(secondsLeft(reset(s, 0), { interval: 30 }), 1800);
  let st = fresh(0), due = 0, now = 0;
  for (let i = 0; i < 30 * 4; i++) { now += 15000; const r = step(st, { now, cfg: { on: true, interval: 15 } }); st = r.state; if (r.due) due++; }
  assert.equal(due, 1, 'interval 15: once in 30 min (the break pauses counting)');
  let stats = count(null, '2026-12-30', 'done');
  stats = count(stats, '2026-12-30', 'done');
  stats = count(stats, '2026-12-30', 'skipped');
  assert.deepEqual(stats['2026-12-30'], { done: 2, skipped: 1 });
  for (let d = 1; d <= 70; d++) stats = count(stats, `2027-01-${String(d).padStart(2, '0')}`, 'done');
  assert.equal(Object.keys(stats).length, 60);
});
