// Habit history and focus statistics periods.
import test from 'node:test';
import assert from 'node:assert/strict';
import { streaks, yearGrid, rate, statPeriod } from '../shared/habits.js';

test('streaks: an unchecked today keeps yesterday\'s run; longest over all history', () => {
  const d = ['2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04', '2026-11-20', '2026-11-28', '2026-11-29'];
  assert.deepEqual(streaks(d, '2026-11-30'), { current: 2, longest: 4 });
  assert.deepEqual(streaks([...d, '2026-11-30'], '2026-11-30'), { current: 3, longest: 4 });
  assert.deepEqual(streaks(d, '2026-12-02'), { current: 0, longest: 4 });
  assert.deepEqual(streaks(['2026-12-31', '2027-01-01'], '2027-01-01'), { current: 2, longest: 2 }, 'across the year end');
  assert.deepEqual(streaks([], '2026-11-30'), { current: 0, longest: 0 });
});

test('year grid: Monday-first weeks covering the year, month labels, future days marked', () => {
  const g = yearGrid(2026, '2026-11-30');
  assert.equal(g.weeks[0].start, '2025-12-29', '1 Jan 2026 is a Thursday');
  assert.equal(g.weeks.at(-1).days.at(-1).date, '2027-01-03');
  assert.equal(g.weeks.flatMap((w) => w.days).filter((d) => d.inYear).length, 365);
  assert.equal(g.months.length, 12);
  assert.ok(g.weeks.flatMap((w) => w.days).find((d) => d.date === '2026-12-01').future);
});

test('rate counts elapsed days only', () => {
  assert.deepEqual(rate(['2026-11-29', '2026-11-30', '2026-12-05'], '2026-11-01', '2026-11-30', '2026-11-30'), { done: 2, days: 30, pct: 7 });
  assert.equal(rate([], '2026-01-01', '2026-12-31', '2026-01-10').days, 10);
});

test('statistics periods and paging back', () => {
  const w = statPeriod('week', 0, '2026-11-30');
  assert.deepEqual([w.from, w.to, w.buckets.length], ['2026-11-24', '2026-11-30', 7]);
  assert.deepEqual([statPeriod('week', -1, '2026-11-30').from, statPeriod('week', -1, '2026-11-30').to], ['2026-11-17', '2026-11-23']);
  const m = statPeriod('month', 0, '2026-11-30');
  assert.deepEqual([m.from, m.buckets.length], ['2026-11-01', 30]);
  const wk = statPeriod('weeks', 0, '2026-11-30');
  assert.deepEqual([wk.buckets.at(-1).from, wk.buckets.at(-1).to, wk.from], ['2026-11-30', '2026-12-06', '2026-09-14']);
  const y = statPeriod('year', 0, '2026-11-30');
  assert.deepEqual([y.from, y.to, y.buckets[0].key], ['2025-12-01', '2026-11-30', '2025-12']);
  assert.deepEqual([statPeriod('year', -1, '2026-11-30').from, statPeriod('year', -1, '2026-11-30').to], ['2024-12-01', '2025-11-30']);
});
