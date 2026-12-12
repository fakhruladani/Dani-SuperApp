// "Warna hari" (year in pixels): every day gets one color from a palette whose colors and labels the user can
// change. Days store the palette key, so recoloring a palette entry recolors its whole history.

export const DEFAULT_PALETTE = [
  { key: 'p1', color: '#15803d', label: 'Luar biasa' },
  { key: 'p2', color: '#4ade80', label: 'Produktif' },
  { key: 'p3', color: '#facc15', label: 'Senang' },
  { key: 'p4', color: '#38bdf8', label: 'Tenang' },
  { key: 'p5', color: '#14b8a6', label: 'Santai / libur' },
  { key: 'p6', color: '#ec4899', label: 'Spesial' },
  { key: 'p7', color: '#a3a3a3', label: 'Biasa saja' },
  { key: 'p8', color: '#78350f', label: 'Sibuk' },
  { key: 'p9', color: '#fb923c', label: 'Lelah' },
  { key: 'p10', color: '#1d4ed8', label: 'Sedih' },
  { key: 'p11', color: '#ef4444', label: 'Stres / marah' },
  { key: 'p12', color: '#a855f7', label: 'Sakit' }
];

/** The palette from the setting, or the default one (labels translated by the caller). */
export function paletteOf(setting) {
  return Array.isArray(setting) && setting.length ? setting : DEFAULT_PALETTE.map((p) => ({ ...p, builtIn: true }));
}

/** A key that is not in the palette yet. */
export function newKey(palette) {
  let n = palette.length + 1;
  while (palette.some((p) => p.key === 'c' + n)) n++;
  return 'c' + n;
}

/** Text color that reads on a background (#rrggbb). */
export function inkOn(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
  if (!m) return '#111';
  const v = parseInt(m[1], 16), r = v >> 16, g = (v >> 8) & 255, b = v & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#111' : '#fff';
}

/** Count of days per palette key among rows [{ id, color }], plus the number of colored days. */
export function counts(rows) {
  const by = {};
  for (const r of rows) if (r.color) by[r.color] = (by[r.color] || 0) + 1;
  return { by, total: Object.values(by).reduce((a, b) => a + b, 0) };
}

/** Weeks (Monday first) of one month: arrays of 7 'YYYY-MM-DD' strings or null outside the month. */
export function monthWeeks(year, month /* 1..12 */) {
  const pad = (n) => String(n).padStart(2, '0');
  const first = new Date(year, month - 1, 1);
  const days = new Date(year, month, 0).getDate();
  const lead = (first.getDay() + 6) % 7;
  const cells = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => `${year}-${pad(month)}-${pad(i + 1)}`)];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}
