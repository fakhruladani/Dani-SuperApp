// Two-way Google Calendar sync: pure logic (mapping and the sync plan). Network and database: electron/gcal.js.
//
// A linked Google calendar is an app calendar whose src is "gcal:<google calendar id>". Its events are normal
// app events. Per event the syncing device keeps { eid: Google event id, cal: Google calendar id,
// upd: Google lastUpdated, h: hash of the app fields at the last sync, ro: read-only } (setting gcalState),
// so it can tell who changed what:
// - changed in the app (hash differs)          -> written to Google (the app wins when both changed)
// - changed in Google (lastUpdated differs)     -> written to the app
// - new in Google / deleted in Google           -> added / deleted in the app (unless changed in the app)
// - new in the app / deleted in the app         -> created / deleted in Google
// Instances of recurring Google events are read-only copies (Apps Script cannot read their rule); recurring
// events made in the app are created in Google as a series and their instances are not copied back.

const fnv = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

export const FIELDS = ['title', 'description', 'location', 'start', 'end', 'all_day', 'repeat', 'repeat_until', 'calendar_id'];
export const evHash = (e) => fnv(FIELDS.map((k) => (k === 'all_day' ? (e.all_day ? 1 : 0) : k === 'repeat' ? e.repeat || 'none' : e[k] ?? '')).join('\u0001'));

/** Stable app ids for events that come from Google. */
export const eventId = (cal, eid) => 'gc-' + fnv(cal + '|' + eid) + fnv(eid + '|' + cal).slice(0, 3);
export const instanceId = (cal, eid, start) => 'gcr-' + fnv(cal + '|' + eid + '|' + start) + fnv(start + eid).slice(0, 3);

const pad = (n) => String(n).padStart(2, '0');
const shiftDay = (ymd, n) => { const [y, m, d] = ymd.split('-').map(Number); const x = new Date(y, m - 1, d + n); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`; };

/** Google event -> app event fields (all-day end is exclusive in Google, inclusive in the app). */
export function fromRemote(r, appCal) {
  const start = r.allDay ? r.start.slice(0, 10) : r.start.slice(0, 16);
  let end = r.allDay ? shiftDay(r.end.slice(0, 10), -1) : r.end.slice(0, 16);
  if (r.allDay && end < start) end = start;
  return { title: r.title || '(tanpa judul)', description: r.description || '', location: r.location || '', start, end, all_day: r.allDay ? 1 : 0, repeat: 'none', repeat_until: null, calendar_id: appCal };
}

/** App event -> what the Apps Script writes. */
export function toRemote(e) {
  const allDay = !!e.all_day;
  const start = allDay ? String(e.start).slice(0, 10) : String(e.start).slice(0, 16);
  let end = allDay ? shiftDay(String(e.end || e.start).slice(0, 10), 1) : String(e.end || '').slice(0, 16);
  if (!allDay && (!end || end <= start)) { const d = new Date(start); d.setHours(d.getHours() + 1); end = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; }
  return { title: e.title || '', description: String(e.description || '').slice(0, 1500), location: String(e.location || '').slice(0, 300), allDay, start, end, repeat: e.repeat || 'none', until: e.repeat_until || null };
}

/**
 * The sync plan.
 * links: { appCalId: { gid, writable } } for linked calendars whose events were fetched
 * remote: { appCalId: [Google events] } (only for fetched calendars)
 * locals: app events that are in a linked calendar or have a state entry
 * state: { appEventId: { eid, cal, upd, h, ro } }
 * deleted(id): the app has a tombstone for this event; window: { from, to } dates that were fetched
 * Returns ops: { op, id, ... } with op in pull-add | pull-update | pull-delete | push-create | push-update | push-delete | forget
 */
export function planSync({ links, remote, locals, state, deleted = () => false, window }) {
  const ops = [];
  const local = new Map(locals.map((e) => [e.id, e]));
  const gidOf = (appCal) => links[appCal]?.gid;
  const owner = new Map(); // "gid|eid" -> app event id (events this device already maps)
  for (const [id, st] of Object.entries(state)) if (!st.ro && st.eid) owner.set(st.cal + '|' + st.eid, id);
  const seen = new Set();

  for (const [appCal, list] of Object.entries(remote)) {
    const gid = gidOf(appCal);
    if (!gid) continue;
    const writable = links[appCal].writable !== false;
    for (const r of list) {
      const own = owner.get(gid + '|' + r.id);
      if (r.recurring && !own) { // an instance of a Google series: read-only copy
        const id = instanceId(gid, r.id, r.start);
        seen.add(id);
        if (deleted(id)) continue;
        const want = fromRemote(r, appCal);
        const l = local.get(id);
        if (!l) ops.push({ op: 'pull-add', id, row: want, st: { eid: r.id, cal: gid, upd: r.updated, h: evHash(want), ro: 1 } });
        else if (evHash(l) !== evHash(want)) ops.push({ op: 'pull-update', id, row: want, st: { eid: r.id, cal: gid, upd: r.updated, h: evHash(want), ro: 1 } });
        continue;
      }
      const id = own || eventId(gid, r.id);
      if (seen.has(id)) continue; // another instance of an app-made series
      seen.add(id);
      if (r.recurring) { // app-made series: the app event is the source, only its changes travel
        const l = local.get(id), st = state[id];
        if (l && st && l.calendar_id === appCal && writable && evHash(l) !== st.h) ops.push({ op: 'push-update', id, gid, eid: r.id, ev: toRemote(l) });
        continue;
      }
      const l = local.get(id), st = state[id];
      const want = fromRemote(r, appCal);
      if (!l) {
        if (!deleted(id) && !st) ops.push({ op: 'pull-add', id, row: want, st: { eid: r.id, cal: gid, upd: r.updated, h: evHash(want), ro: writable ? 0 : 1 } });
        continue; // deleted in the app: the push-delete below handles it
      }
      if (!st) { // the app has it (e.g. synced from the phone) but this device never synced it
        ops.push(evHash(l) === evHash(want) ? { op: 'track', id, st: { eid: r.id, cal: gid, upd: r.updated, h: evHash(l), ro: writable ? 0 : 1 } } : { op: 'pull-update', id, row: want, st: { eid: r.id, cal: gid, upd: r.updated, h: evHash(want), ro: writable ? 0 : 1 } });
        continue;
      }
      if (l.calendar_id !== appCal) continue; // moved to another calendar: handled below
      const appChanged = evHash(l) !== st.h, googleChanged = r.updated !== st.upd;
      if (appChanged && writable && !st.ro) ops.push({ op: 'push-update', id, gid, eid: r.id, ev: toRemote(l) });
      else if (googleChanged || appChanged) ops.push({ op: 'pull-update', id, row: want, st: { ...st, upd: r.updated, h: evHash(want) } });
    }
  }

  const inWindow = (e) => String(e.start).slice(0, 10) <= window.to && String(e.end || e.start).slice(0, 10) >= window.from;
  for (const l of locals) {
    const st = state[l.id];
    const gid = gidOf(l.calendar_id);
    if (st && st.cal !== gid) { // moved out of (or between) Google calendars
      if (!st.ro) ops.push({ op: 'push-delete', id: l.id, gid: st.cal, eid: st.eid, keep: true });
      else ops.push({ op: 'forget', id: l.id });
      if (gid && links[l.calendar_id].writable !== false) ops.push({ op: 'push-create', id: l.id, gid, ev: toRemote(l) });
      continue;
    }
    if (!gid || seen.has(l.id) || !(l.calendar_id in remote)) continue;
    if (!st) { if (links[l.calendar_id].writable !== false) ops.push({ op: 'push-create', id: l.id, gid, ev: toRemote(l) }); continue; }
    if (!inWindow(l)) continue; // not fetched, nothing to compare with
    // gone from Google
    if (st.ro || evHash(l) === st.h) ops.push({ op: 'pull-delete', id: l.id });
    else ops.push({ op: 'push-create', id: l.id, gid, ev: toRemote(l) }); // changed in the app meanwhile: put it back
  }

  for (const [id, st] of Object.entries(state)) {
    if (local.has(id)) continue;
    if (!st.ro && deleted(id)) ops.push({ op: 'push-delete', id, gid: st.cal, eid: st.eid });
    else ops.push({ op: 'forget', id });
  }
  return ops;
}
