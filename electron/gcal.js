// Two-way Google Calendar sync through the same Apps Script web app as the Sheets import (see shared/gcal.js
// for the rules). Runs on the desktop, and in the Android app only when the phone is not paired with a laptop
// (otherwise the laptop syncs with Google and the phone gets the events through the local sync).
import * as db from './db.js';
import { callScript, connection } from './gsheet.js';
import { planSync, evHash } from '../shared/gcal.js';

const COLORS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'];
let timer = null, soon = null, running = null, last = null;
let notify = () => {}, canRun = () => true, quietUntil = 0;

const cfg = () => db.getSetting('gcal', null) || { cals: [], auto: true };
const tz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta'; } catch { return 'Asia/Jakarta'; } };
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const call = (params) => { const c = connection(); if (!c.url || !c.key) throw Object.assign(new Error('NOT_CONNECTED'), { code: 'NOT_CONNECTED' }); return callScript(c.url, c.key, params); };
const push = (q) => call({ action: 'push', p: btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ ...q, tz: tz() })))).replace(/\+/g, '-').replace(/\//g, '_') });

/** Google calendars of the connected account, with whether each is linked in the app. */
export async function calendars() {
  const j = await call({ action: 'cals' });
  if (!Array.isArray(j.calendars)) throw Object.assign(new Error('OLD_SCRIPT'), { code: 'OLD_SCRIPT' });
  const linked = new Map(cfg().cals.map((c) => [c.gid, c.app]));
  return j.calendars.map((c) => ({ ...c, linked: linked.has(c.id) }));
}

/**
 * Choose which Google calendars appear in the app. picked: [{ id, name, writable }].
 * A newly picked calendar becomes an app calendar; an unpicked one is removed with its events (not in Google).
 */
export function setLinked(picked) {
  const c = cfg();
  const keep = new Map(c.cals.map((x) => [x.gid, x]));
  const used = new Set(db.list('calendars').map((x) => x.color));
  const next = [];
  for (const p of picked) {
    const old = keep.get(p.id);
    if (old && db.get('calendars', old.app)) { next.push({ ...old, name: p.name, writable: p.writable !== false }); keep.delete(p.id); continue; }
    const app = 'gcal-' + Math.random().toString(36).slice(2, 10);
    const color = COLORS.find((k) => !used.has(k)) || COLORS[next.length % COLORS.length];
    used.add(color);
    db.upsert('calendars', { id: app, name: p.name, color, visible: 1, sort: 100 + next.length, src: 'gcal:' + p.id }, true);
    next.push({ app, gid: p.id, name: p.name, writable: p.writable !== false });
  }
  const st = state();
  for (const gone of keep.values()) { // unlinked: drop the app copy only
    for (const e of db.list('events', { where: { calendar_id: gone.app } })) { db.remove('events', e.id); delete st[e.id]; }
    db.remove('calendars', gone.app);
  }
  saveState(st);
  db.setSetting('gcal', { ...c, cals: next });
  db.touched(['calendars', 'events']);
  schedule(1500);
  return next;
}

/** Stop showing one Google calendar in the app (Google keeps it). */
export function unlink(appId) {
  const cur = cfg().cals.filter((x) => x.app !== appId).map((x) => ({ id: x.gid, name: x.name, writable: x.writable }));
  return setLinked(cur);
}

const state = () => db.getSetting('gcalState', null) || {};
const saveState = (s) => db.setSetting('gcalState', s, true);

/** One full round: read the linked calendars, apply Google's changes here and the app's changes there. */
export function syncNow({ quiet = false } = {}) {
  if (running) return running;
  running = (async () => {
    const c = cfg();
    const cals = c.cals.filter((x) => db.get('calendars', x.app));
    if (!cals.length || !connection().url) return null;
    const res = { at: Date.now(), pulled: 0, pushed: 0, error: null };
    try {
      const now = new Date();
      const window = { from: ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 120)), to: ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 400)) };
      const links = Object.fromEntries(cals.map((x) => [x.app, { gid: x.gid, writable: x.writable !== false }]));
      const remote = {};
      for (const x of cals) {
        const j = await call({ action: 'events', cal: x.gid, from: window.from, to: window.to, tz: tz() });
        if (!Array.isArray(j.events)) throw Object.assign(new Error('OLD_SCRIPT'), { code: 'OLD_SCRIPT' });
        remote[x.app] = j.events;
      }
      const st = state();
      const appCals = cals.map((x) => x.app);
      const locals = db.list('events', { where: { calendar_id: { in: appCals } } });
      for (const id of Object.keys(st)) if (!locals.some((e) => e.id === id)) { const e = db.get('events', id); if (e) locals.push(e); }
      const ops = planSync({ links, remote, locals, state: st, deleted: (id) => db.isDeleted('events', id), window });
      let pulled = 0;
      for (const o of ops) { // local side first: no network
        if (o.op === 'pull-add' || o.op === 'pull-update') {
          const old = db.get('events', o.id);
          db.upsert('events', { id: o.id, ...o.row, reminder_min: old ? old.reminder_min : -1, color: old ? old.color : null }, true);
          st[o.id] = o.st; pulled++;
        } else if (o.op === 'pull-delete') { db.remove('events', o.id); delete st[o.id]; pulled++; }
        else if (o.op === 'track') st[o.id] = o.st;
        else if (o.op === 'forget') delete st[o.id];
      }
      if (pulled) { quietUntil = Date.now() + 1500; db.touched(['events']); } // our own change: no new round
      saveState(st);
      for (const o of ops) {
        if (o.op === 'push-delete') { await push({ op: 'delete', cal: o.gid, id: o.eid }); delete st[o.id]; res.pushed++; }
        else if (o.op === 'push-create' || o.op === 'push-update') {
          const r = await push({ op: o.op === 'push-create' ? 'create' : 'update', cal: o.gid, id: o.eid, ev: o.ev });
          const l = db.get('events', o.id);
          if (l) st[o.id] = { eid: r.id, cal: o.gid, upd: r.updated, h: evHash(l), ro: 0 };
          res.pushed++;
        } else continue;
        saveState(st); // after each write: a failure halfway does not create doubles next time
      }
      res.pulled = pulled;
    } catch (e) {
      res.error = e.code || 'NETWORK';
      res.detail = e.detail || '';
    }
    last = res;
    if (!quiet || res.pulled || res.pushed || res.error) notify({ ...res, quiet });
    return res;
  })().finally(() => { running = null; });
  return running;
}

export const status = () => ({ ...cfg(), connected: !!connection().url, last, running: !!running, active: canRun() });

/** A change in the app: sync a few seconds later (several quick edits become one round). */
export function changed(tables) {
  if (!tables.includes('events') || !cfg().cals.length || Date.now() < quietUntil) return;
  schedule(8000);
}
function schedule(ms) {
  clearTimeout(soon);
  soon = setTimeout(() => { if (running) return schedule(ms); if (canRun() && cfg().auto !== false) syncNow({ quiet: true }); }, ms);
}

/** Every 3 minutes, first round shortly after start. */
export function start({ onEvent, active } = {}) {
  notify = onEvent || notify;
  canRun = active || canRun;
  clearInterval(timer);
  const tick = () => { if (canRun() && cfg().auto !== false && cfg().cals.length) syncNow({ quiet: true }); };
  setTimeout(tick, 12000);
  timer = setInterval(tick, 3 * 60000);
}

export function stop() { clearTimeout(soon); clearInterval(timer); }
