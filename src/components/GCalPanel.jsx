// Settings → Google: pick which Google calendars appear in the Calendar page (two-way sync through the same
// Apps Script connection as the Sheets import).
import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { Switch } from './ui.jsx';
import { api, on, useApp } from '../lib/api.js';
import { timeAgo } from '../lib/format.js';
import { T } from '../lib/i18n.js';
import { gsheetError } from './GSheetPanel.jsx';

export const gcalError = (e) => {
  const msg = String(e?.message || e || '').replace(/^Error invoking remote method '[^']+': (Error: )?/, '');
  if (msg.startsWith('NOT_CONNECTED')) return T('Hubungkan dulu lewat kode koneksi di bagian Google Sheets di atas.');
  if (msg.startsWith('OLD_SCRIPT')) return T('Skrip di sheet masih versi lama. Salin kode Apps Script terbaru, tempel di Apps Script, lalu Deploy → Manage deployments → ikon pensil → Version: New version → Deploy.');
  if (/authoriz|permission|izin/i.test(msg) || /calendar/i.test(msg)) return T('Google belum mengizinkan akses Kalender. Di Apps Script: Deploy → Manage deployments → New version → Deploy, lalu izinkan akses.');
  return gsheetError(e);
};

function Row({ title, desc, children }) {
  return (
    <div className="row wrap" style={{ padding: '12px 0', borderBottom: '1px solid var(--border)', gap: 16 }}>
      <div className="col grow" style={{ gap: 2, minWidth: 220 }}><strong style={{ fontSize: 14 }}>{title}</strong>{desc && <span className="mut" style={{ fontSize: 13 }}>{desc}</span>}</div>
      <div className="row wrap">{children}</div>
    </div>
  );
}

export default function GCalPanel() {
  const app = useApp();
  const [st, setSt] = useState(null);
  const [list, setList] = useState(null); // Google calendars, with .on = picked
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const load = () => api('gcal:status').then(setSt);
  useEffect(() => { load(); return on('gcal:event', load); }, []);

  const fetchList = async () => {
    setBusy('list'); setErr('');
    try { setList((await api('gcal:calendars')).filter((c) => !c.hidden || c.linked).map((c) => ({ ...c, on: c.linked }))); }
    catch (e) { setErr(gcalError(e)); }
    finally { setBusy(''); }
  };
  const save = async () => {
    setBusy('save');
    try { await api('gcal:link', list.filter((c) => c.on).map((c) => ({ id: c.id, name: c.name, writable: c.writable }))); app.toast(T('Kalender Google disimpan. Acaranya muncul di Kalender sebentar lagi.')); setList(null); load(); }
    finally { setBusy(''); }
  };
  const syncNow = async () => { setBusy('sync'); try { const r = await api('gcal:sync'); if (r?.error) setErr(gcalError(r.detail || r.error)); else setErr(''); } finally { setBusy(''); load(); } };

  const last = st?.last;
  const linked = st?.cals || [];
  return (
    <>
      <Row title={T('Google Calendar')} desc={T('Acara dari kalender Google yang kamu pilih tampil di Kalender, dan acara yang kamu buat, ubah, atau hapus di kalender itu ikut berubah di Google. Memakai koneksi Apps Script yang sama dengan Google Sheets.')} />
      {st && !st.connected && <Row title={T('Belum terhubung')} desc={T('Hubungkan dulu lewat kode koneksi di bagian Google Sheets di atas.')} />}
      {st?.connected && (
        <div className="col" style={{ gap: 10, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
          <div className="row wrap">
            <span className="grow" style={{ fontSize: 13 }}>{linked.length ? T('Tersambung: {n}', { n: linked.map((c) => c.name).join(', ') }) : T('Belum ada kalender Google yang dipilih.')}</span>
            <button className="btn" disabled={!!busy} onClick={fetchList}><Icon name={busy === 'list' ? 'refresh' : 'cal'} size="sm" className={busy === 'list' ? 'spin' : ''} />{T('Pilih kalender')}</button>
            {linked.length > 0 && <button className="btn" disabled={!!busy || !st.active} onClick={syncNow}><Icon name="refresh" size="sm" className={busy === 'sync' ? 'spin' : ''} />{T('Sinkron sekarang')}</button>}
          </div>
          {list && (
            <div className="col" style={{ gap: 4 }}>
              {list.map((c) => (
                <label key={c.id} className="row" style={{ gap: 10, fontSize: 13, minHeight: 34 }}>
                  <Switch on={c.on} onChange={(v) => setList(list.map((x) => (x.id === c.id ? { ...x, on: v } : x)))} label={c.name} />
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: c.color || 'var(--accent)', flex: 'none' }} />
                  <span className="grow">{c.name}</span>
                  {c.primary && <span className="chip">{T('utama')}</span>}
                  {!c.writable && <span className="chip" title={T('Kalender ini milik orang lain atau langganan: acaranya hanya bisa dibaca.')}>{T('hanya baca')}</span>}
                </label>
              ))}
              <div className="row"><button className="btn pri" disabled={!!busy} onClick={save}>{T('Simpan pilihan')}</button><button className="btn" onClick={() => setList(null)}>{T('Batal')}</button></div>
              <span className="mut" style={{ fontSize: 12 }}>{T('Mematikan kalender hanya menghapus salinannya di aplikasi; di Google tetap ada.')}</span>
            </div>
          )}
          {err && <span style={{ color: 'var(--neg)', fontSize: 13 }}>{err}</span>}
          {linked.length > 0 && (
            <label className="row" style={{ gap: 8, fontSize: 13 }}>
              <Switch on={st.auto !== false} onChange={async (v) => { await api('gcal:auto', v); load(); }} label={T('Sinkron otomatis')} />{T('Otomatis: saat aplikasi dibuka, tiap 3 menit, dan beberapa detik setelah kamu mengubah acara')}
            </label>
          )}
          {!st.active && <span className="mut" style={{ fontSize: 12 }}>{T('HP ini terhubung ke laptop: laptop yang menyinkronkan dengan Google, HP mendapat acaranya lewat sinkron HP.')}</span>}
        </div>
      )}
      {linked.length > 0 && <Row title={T('Sinkron terakhir')} desc={!last ? T('Belum pernah.') : last.error ? `${timeAgo(last.at)} · ${gcalError(last.detail || last.error)}` : `${timeAgo(last.at)} · ${T('{a} dari Google, {b} ke Google', { a: last.pulled, b: last.pushed })}`} />}
      {linked.length > 0 && <Row title={T('Aturan sinkron')} desc={T('Perubahan terbaru di aplikasi menang bila acara diubah di dua tempat. Acara berulang yang dibuat di Google tampil per kejadian dan hanya bisa diubah di Google. Acara berulang yang dibuat di aplikasi dibuat sebagai seri di Google. Pengingat aplikasi untuk acara dari Google mati secara bawaan; Google sudah mengingatkan.')} />}
    </>
  );
}
