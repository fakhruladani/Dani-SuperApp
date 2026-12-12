// "Warna hari": palette helpers, month layout, counts, and the table itself.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { paletteOf, DEFAULT_PALETTE, newKey, inkOn, counts, monthWeeks } from '../shared/daycolors.js';
import * as db from '../electron/db.js';

const require = createRequire(import.meta.url);

test('palette: default until the user saves one; new keys never collide', () => {
  assert.equal(paletteOf(null).length, DEFAULT_PALETTE.length);
  assert.ok(paletteOf(null).every((p) => p.builtIn));
  const mine = [{ key: 'p1', color: '#000000', label: 'A' }, { key: 'c3', color: '#fff', label: 'B' }];
  assert.equal(paletteOf(mine), mine);
  assert.equal(newKey(mine), 'c4');
  assert.equal(inkOn('#facc15'), '#111');
  assert.equal(inkOn('#1d4ed8'), '#fff');
});

test('month layout starts on Monday; counts per color', () => {
  const w = monthWeeks(2026, 12); // 1 Dec 2026 is a Tuesday
  assert.deepEqual(w[0].slice(0, 2), [null, '2026-12-01']);
  assert.equal(w.flat().filter(Boolean).length, 31);
  assert.ok(w.every((r) => r.length === 7));
  assert.deepEqual(counts([{ color: 'p1' }, { color: 'p1' }, { color: 'p3' }, { color: '' }]), { by: { p1: 2, p3: 1 }, total: 3 });
});

test('day_colors is a synced user table', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsa-dc-'));
  let K = null;
  await db.openDb({ dir, keyStore: { load: () => K, save: (k) => { K = k; } }, wasmPath: require.resolve('sql.js/dist/sql-wasm.wasm') });
  db.upsert('day_colors', { id: '2026-12-12', color: 'p2', note: 'Rilis fitur baru' });
  assert.equal(db.get('day_colors', '2026-12-12').note, 'Rilis fitur baru');
  assert.ok(db.SYNC_TABLES.includes('day_colors'));
  assert.ok(db.SYNC_SETTINGS.has('dayPalette'));
  assert.equal(db.list('day_colors', { where: { id: { prefix: '2026-12' } } }).length, 1);
  db.closeDb();
});
