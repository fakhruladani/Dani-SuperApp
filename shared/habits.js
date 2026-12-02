// Habit history: streaks and the year grid (GitHub-style, one column per week, Monday first).
// Dates are local "YYYY-MM-DD" strings, as stored in habit_logs.date.

const pad = (n) => String(n).padStart(2, '0');
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const monday = (d) => add(d, -((d.getDay() + 6) % 7));

/** Current streak (today counts once checked; an unchecked today does not break yesterday's run) and longest streak. */
export function streaks(dates, today) {
  const set = dates instanceof Set ? dates : new Set(dates);
  let current = 0;
  let d = parse(today);
  if (!set.has(today)) d = add(d, -1);
  while (set.has(ymd(d))) { current++; d = add(d, -1); }
  let longest = 0, run = 0, prev = null;
  for (const s of [...set].filter((x) => x <= today).sort()) {
    run = prev && ymd(add(parse(prev), 1)) === s ? run + 1 : 1;
    if (run > longest) longest = run;
    prev = s;
  }
  return { current, longest };
}

/**
 * Weeks (Monday to Sunday) covering a whole year: [{ start, days: [{ date, inYear, future }] }],
 * plus month labels at the first week that holds the 1st of each month.
 */
export function yearGrid(year, today) {
  const first = new Date(year, 0, 1), last = new Date(year, 11, 31);
  const weeks = [];
  for (let w = monday(first); w <= last; w = add(w, 7)) {
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = add(w, i), date = ymd(d);
      return { date, inYear: d.getFullYear() === year, future: date > today };
    });
    weeks.push({ start: ymd(w), days });
  }
  const months = [];
  weeks.forEach((wk, i) => { const d1 = wk.days.find((x) => x.inYear && x.date.endsWith('-01')); if (d1) months.push({ week: i, month: Number(d1.date.slice(5, 7)) - 1 }); });
  return { weeks, months };
}

/** Days done and the share of elapsed days in [from, to] (to capped at today). */
export function rate(dates, from, to, today) {
  const end = to < today ? to : today;
  if (end < from) return { done: 0, days: 0, pct: 0 };
  let days = 0;
  for (let d = parse(from); ymd(d) <= end; d = add(d, 1)) days++;
  const done = [...(dates instanceof Set ? dates : new Set(dates))].filter((s) => s >= from && s <= end).length;
  return { done, days, pct: days ? Math.round((done / days) * 100) : 0 };
}

/**
 * Buckets for the focus statistics. range: 'week' (7 days), 'month' (30 days), 'weeks' (12 weeks), 'year' (12 months).
 * offset: 0 = the period ending today, -1 = the one before, and so on.
 * Returns { from, to, buckets: [{ key, from, to }] } with inclusive dates.
 */
export function statPeriod(range, offset, today) {
  const t = parse(today);
  if (range === 'year') {
    const endMonth = new Date(t.getFullYear(), t.getMonth() + 12 * offset, 1);
    const buckets = Array.from({ length: 12 }, (_, i) => {
      const m0 = new Date(endMonth.getFullYear(), endMonth.getMonth() - 11 + i, 1);
      const m1 = new Date(m0.getFullYear(), m0.getMonth() + 1, 0);
      return { key: ymd(m0).slice(0, 7), from: ymd(m0), to: ymd(m1) };
    });
    return { from: buckets[0].from, to: buckets[11].to, buckets };
  }
  if (range === 'weeks') {
    const lastMon = add(monday(t), 7 * 12 * offset);
    const buckets = Array.from({ length: 12 }, (_, i) => { const s = add(lastMon, -7 * (11 - i)); return { key: ymd(s), from: ymd(s), to: ymd(add(s, 6)) }; });
    return { from: buckets[0].from, to: buckets[11].to, buckets };
  }
  const n = range === 'month' ? 30 : 7;
  const end = add(t, n * offset);
  const buckets = Array.from({ length: n }, (_, i) => { const d = ymd(add(end, -(n - 1 - i))); return { key: d, from: d, to: d }; });
  return { from: buckets[0].from, to: buckets[n - 1].to, buckets };
}
