// Two-way Google Calendar sync against a fake Apps Script (in-memory Google Calendar).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fromRemote, toRemote, evHash } from '../shared/gcal.js';
import * as db from '../electron/db.js';
import * as gcal from '../electron/gcal.js';

const require = createRequire(import.meta.url);

test('mapping: all-day end is exclusive in Google, inclusive in the app', () => {
  const r = { id: 'a', title: 'Cuti', allDay: true, start: '2026-12-01', end: '2026-12-03', updated: 'u' };
  const e = fromRemote(r, 'cal');
  assert.deepEqual([e.start, e.end, e.all_day], ['2026-12-01', '2026-12-02', 1]);
  assert.deepEqual([toRemote(e).start, toRemote(e).end, toRemote(e).allDay], ['2026-12-01', '2026-12-03', true]);
  const t = toRemote({ title: 'x', start: '2026-12-01T09:00', end: '2026-12-01T08:00', all_day: 0 });
  assert.equal(t.end, '2026-12-01T10:00', 'end before start becomes one hour');
  assert.equal(evHash({ ...e, description: null }), evHash({ ...e, description: '' }));
});

function fakeGoogle() {
  const cals = [{ id: 'me@x', name: 'Pribadi', color: '#039be5', primary: true, writable: true }, { id: 'mon', name: 'Monitoring', color: '#7986cb', primary: false, writable: false }];
  const ev = { 'me@x': new Map(), mon: new Map() };
  let n = 0, clock = 0;
  const stamp = () => new Date(Date.UTC(2026, 10, 1) + ++clock * 1000).toISOString();
  const add = (cal, e) => { const x = { id: e.id || 'g' + ++n, description: '', location: '', recurring: false, ...e, updated: stamp() }; ev[cal].set(x.id, x); return x; };
  const list = (cal) => {
    const out = [];
    for (const e of ev[cal].values()) {
      if (!e.series) { out.push(e); continue; }
      for (let k = 0; k < 3; k++) { // three weekly instances
        const d = new Date(e.start.slice(0, 10)); d.setDate(d.getDate() + 7 * k);
        const day = d.toISOString().slice(0, 10);
        out.push({ ...e, recurring: true, start: e.allDay ? day : day + e.start.slice(10), end: e.allDay ? day : day + e.end.slice(10) });
      }
    }
    return out;
  };
  const writes = [];
  const fetch = async (url) => {
    const q = new URL(url).searchParams;
    let body;
    if (q.get('key') !== 'k') body = { error: 'forbidden' };
    else if (q.get('action') === 'cals') body = { v: 1, calendars: cals };
    else if (q.get('action') === 'events') body = { v: 1, events: list(q.get('cal')).map(({ series, ...e }) => e) };
    else if (q.get('action') === 'push') {
      const p = JSON.parse(Buffer.from(q.get('p'), 'base64url').toString());
      writes.push(p);
      const set = ev[p.cal];
      if (p.op === 'delete') { set.delete(p.id); body = { ok: true }; }
      else {
        if (p.op === 'update' && (p.ev.repeat !== 'none' || set.get(p.id)?.series)) set.delete(p.id);
        const e = { title: p.ev.title, description: p.ev.description, location: p.ev.location, allDay: p.ev.allDay, start: p.ev.start, end: p.ev.end, series: p.ev.repeat !== 'none' };
        const x = p.op === 'update' && set.has(p.id) ? Object.assign(set.get(p.id), e, { updated: stamp() }) : add(p.cal, e);
        body = { id: x.id, updated: x.updated };
      }
    }
    return { ok: true, status: 200, text: async () => JSON.stringify(body) };
  };
  return { cals, ev, add, fetch, writes, touch: (cal, id, patch) => Object.assign(ev[cal].get(id), patch, { updated: stamp() }) };
}

test('two-way sync: pull, push, edits on both sides, deletions, series, read-only, moving out', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsa-gcal-'));
  let K = null;
  await db.openDb({ dir, keyStore: { load: () => K, save: (k) => { K = k; } }, wasmPath: require.resolve('sql.js/dist/sql-wasm.wasm') });
  const g = fakeGoogle();
  globalThis.__dsaFetch = g.fetch;
  db.setSetting('gsheet', { url: 'https://script.google.com/macros/s/abc/exec', key: 'k' });
  const soon = new Date(); soon.setDate(soon.getDate() + 3);
  const day = soon.toISOString().slice(0, 10);
  const e1 = g.add('me@x', { title: 'Rapat', allDay: false, start: day + 'T09:00', end: day + 'T10:00' });
  const e2 = g.add('me@x', { title: 'Cuti', allDay: true, start: day, end: new Date(Date.parse(day) + 2 * 864e5).toISOString().slice(0, 10) });
  g.add('mon', { title: 'Piket Malam', allDay: true, start: day, end: day, series: true });

  const cals = await gcal.calendars();
  assert.equal(cals.length, 2);
  const linked = gcal.setLinked(cals.map((c) => ({ id: c.id, name: c.name, writable: c.writable })));
  const [pri, mon] = linked.map((x) => x.app);
  assert.ok(db.get('calendars', pri).src === 'gcal:me@x');

  const evs = () => db.list('events', { where: { calendar_id: { in: [pri, mon] } } });
  let r = await gcal.syncNow({ quiet: true });
  assert.equal(r.error, null);
  assert.equal(r.pulled, 5, 'two events + three instances of the Monitoring series');
  const cuti = evs().find((e) => e.title === 'Cuti');
  assert.equal(cuti.end, new Date(Date.parse(day) + 864e5).toISOString().slice(0, 10), 'two-day all-day event, inclusive end');
  assert.equal(evs().filter((e) => e.calendar_id === mon).length, 3);
  r = await gcal.syncNow({ quiet: true });
  assert.deepEqual([r.pulled, r.pushed], [0, 0], 'nothing changed: nothing moves');

  // made in the app -> created in Google, once
  db.upsert('events', { id: 'mine', title: 'Gym', start: day + 'T18:00', end: day + 'T19:00', all_day: 0, calendar_id: pri, repeat: 'none' });
  r = await gcal.syncNow({ quiet: true });
  assert.equal(r.pushed, 1);
  assert.ok([...g.ev['me@x'].values()].some((e) => e.title === 'Gym'));
  r = await gcal.syncNow({ quiet: true });
  assert.deepEqual([r.pulled, r.pushed, evs().length], [0, 0, 6], 'the Google copy is recognised, no double');

  // edited in the app -> updated in Google; edited in Google -> updated in the app
  const rapat = evs().find((e) => e.title === 'Rapat');
  db.upsert('events', { id: rapat.id, title: 'Rapat tim' });
  g.touch('me@x', e2.id, { title: 'Cuti panjang' });
  r = await gcal.syncNow({ quiet: true });
  assert.equal(g.ev['me@x'].get(e1.id).title, 'Rapat tim');
  assert.equal(db.get('events', cuti.id).title, 'Cuti panjang');

  // both sides changed: the app wins
  db.upsert('events', { id: cuti.id, title: 'Cuti (app)' });
  g.touch('me@x', e2.id, { title: 'Cuti (google)' });
  await gcal.syncNow({ quiet: true });
  assert.equal(g.ev['me@x'].get(e2.id).title, 'Cuti (app)');
  assert.equal(db.get('events', cuti.id).title, 'Cuti (app)');

  // deleted in Google -> deleted in the app; deleted in the app -> deleted in Google
  g.ev['me@x'].delete(e1.id);
  db.remove('events', 'mine');
  r = await gcal.syncNow({ quiet: true });
  assert.equal(db.get('events', rapat.id), null);
  assert.ok(![...g.ev['me@x'].values()].some((e) => e.title === 'Gym'));
  r = await gcal.syncNow({ quiet: true });
  assert.deepEqual([r.pulled, r.pushed], [0, 0]);

  // a weekly event made in the app becomes a series in Google; its instances do not come back as copies
  db.upsert('events', { id: 'weekly', title: 'Lari', start: day + 'T06:00', end: day + 'T07:00', all_day: 0, calendar_id: pri, repeat: 'weekly' });
  await gcal.syncNow({ quiet: true });
  assert.ok([...g.ev['me@x'].values()].find((e) => e.title === 'Lari').series);
  r = await gcal.syncNow({ quiet: true });
  assert.equal(evs().filter((e) => e.title === 'Lari').length, 1);
  db.upsert('events', { id: 'weekly', title: 'Lari pagi' });
  await gcal.syncNow({ quiet: true });
  assert.deepEqual([...g.ev['me@x'].values()].filter((e) => e.series).map((e) => e.title), ['Lari pagi'], 'series recreated, not doubled');

  // read-only copies: an edit in the app is put back, nothing is written to Google
  const inst = evs().find((e) => e.calendar_id === mon);
  const before = g.writes.length;
  db.upsert('events', { id: inst.id, title: 'diubah' });
  await gcal.syncNow({ quiet: true });
  assert.equal(db.get('events', inst.id).title, 'Piket Malam');
  assert.equal(g.writes.length, before);

  // moved to an app-only calendar: removed from Google, stays in the app
  const own = db.list('calendars').find((c) => !c.src);
  db.upsert('events', { id: cuti.id, calendar_id: own.id });
  await gcal.syncNow({ quiet: true });
  assert.equal(g.ev['me@x'].has(e2.id), false);
  assert.ok(db.get('events', cuti.id));
  r = await gcal.syncNow({ quiet: true });
  assert.deepEqual([r.pulled, r.pushed], [0, 0]);

  // unlink Monitoring: its copies leave the app
  gcal.unlink(mon);
  gcal.stop();
  assert.equal(db.list('events', { where: { calendar_id: mon } }).length, 0);
  assert.equal(db.get('calendars', mon), null);
  db.closeDb();
  delete globalThis.__dsaFetch;
});
