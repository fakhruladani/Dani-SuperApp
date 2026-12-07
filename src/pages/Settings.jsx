import { useEffect, useState } from 'react';
import { setMoneyHidden } from '../lib/format.js';
import Icon from '../components/Icon.jsx';
import { Switch, Seg, Field, Modal, Spinner } from '../components/ui.jsx';
import { api, on, useApp, useQuery } from '../lib/api.js';
import { timeAgo } from '../lib/format.js';
import { T, lang } from '../lib/i18n.js';
import SyncPanel from '../components/SyncPanel.jsx';
import GSheetPanel from '../components/GSheetPanel.jsx';
import GCalPanel from '../components/GCalPanel.jsx';

function Row({ title, desc, children }) {
  return (
    <div className="row wrap" style={{ padding: '12px 0', borderBottom: '1px solid var(--border)', gap: 16 }}>
      <div className="col grow" style={{ gap: 2, minWidth: 240 }}><strong style={{ fontSize: 14 }}>{title}</strong>{desc && <span className="mut" style={{ fontSize: 13 }}>{desc}</span>}</div>
      <div className="row wrap">{children}</div>
    </div>
  );
}

function Updates() {
  const app = useApp();
  const [st, setSt] = useState(null);
  useEffect(() => { api('update:status').then(setSt); return on('update:status', setSt); }, []);
  if (!st) return null;
  const text = {
    dev: T('Mode pengembangan: pembaruan otomatis nonaktif'),
    idle: T('Belum dicek'),
    checking: T('Mengecek…'),
    none: T('Sudah versi terbaru') + (st.checkedAt ? ` · ${T('dicek')} ${timeAgo(st.checkedAt)}` : ''),
    downloading: T('Mengunduh versi {v}… {p}%', { v: st.version || '', p: st.percent || 0 }),
    ready: T('Versi {v} siap dipasang', { v: st.version }),
    error: T('Gagal mengecek: {e}', { e: st.error || '' })
  }[st.state] || '';
  return (
    <Row title={T('Pembaruan aplikasi')} desc={`${T('Versi')} ${st.current} · ${text}`}>
      {st.state === 'ready' ? (
        <button className="btn pri" onClick={() => api('update:install')}><Icon name={app.android ? 'download' : 'refresh'} size="sm" />{app.android ? T('Unduh APK {v}', { v: st.version }) : T('Pasang & mulai ulang')}</button>
      ) : (
        <button className="btn" disabled={['dev', 'checking', 'downloading'].includes(st.state)} onClick={() => api('update:check').then(setSt)}>
          <Icon name="refresh" size="sm" className={st.state === 'checking' || st.state === 'downloading' ? 'spin' : ''} />{T('Cek sekarang')}
        </button>
      )}
      <label className="row" style={{ gap: 8, fontSize: 13 }}><Switch on={app.settings.autoUpdate !== false} onChange={(v) => app.setSetting('autoUpdate', v)} label={T('Cek otomatis')} />{T('Cek otomatis')}</label>
    </Row>
  );
}

function Location() {
  const app = useApp();
  const loc = app.settings.location || {};
  const [q, setQ] = useState('');
  const [res, setRes] = useState([]);
  const [busy, setBusy] = useState('');
  useEffect(() => {
    if (q.trim().length < 2) { setRes([]); return undefined; }
    const t = setTimeout(() => api('place:search', q).then(setRes, () => setRes([])), 350);
    return () => clearTimeout(t);
  }, [q]);
  const pick = (p) => { app.setSetting('location', { name: p.name, lat: p.lat, lon: p.lon, manual: true }); setQ(''); setRes([]); app.toast(T("Lokasi diperbarui")); };
  const detect = async () => {
    setBusy('gps');
    const viaGps = () => new Promise((resolve, reject) => navigator.geolocation.getCurrentPosition((p) => resolve(p.coords), reject, { timeout: 9000, maximumAge: 300000 }));
    try {
      const c = await viaGps();
      const name = await api('place:reverse', c.latitude, c.longitude);
      app.setSetting('location', { name, lat: c.latitude, lon: c.longitude, manual: false });
      app.toast(T('Lokasi terdeteksi:') + ' ' + name);
    } catch {
      try {
        const ip = await api('place:ip');
        app.setSetting('location', { ...ip, manual: false });
        app.toast(T('Lokasi Windows tidak tersedia — memakai perkiraan dari IP:') + ' ' + ip.name);
      } catch { app.toast({ text: T("Gagal mendeteksi lokasi"), error: true }); }
    }
    setBusy('');
  };
  return (
    <Row title={T("Lokasi untuk cuaca")} desc={`${T('Sekarang:')} ${loc.name || T('perkiraan dari alamat IP')}${loc.manual === false ? ' ' + T('(terdeteksi otomatis)') : ''}`}>
      <div className="col" style={{ gap: 6, position: 'relative' }}>
        <div className="row">
          <label className="sr" htmlFor="loc-q">{T("Cari kota/kecamatan")}</label>
          <input id="loc-q" className="field" placeholder={T("Cari kota / kecamatan…")} value={q} onChange={(e) => setQ(e.target.value)} style={{ width: 260 }} />
          <button className="btn" onClick={detect} disabled={!!busy}>{busy ? <Spinner /> : <Icon name="pin" size="sm" />}{T("Deteksi")}</button>
        </div>
        {res.length > 0 && (
          <div className="card col" style={{ position: 'absolute', top: 44, left: 0, width: 360, zIndex: 5, padding: 6, gap: 2, boxShadow: 'var(--shadow-lg)' }}>
            {res.map((p, i) => <button key={i} className="pal-item" onClick={() => pick(p)}><Icon name="pin" size="sm" /><span className="col" style={{ gap: 0 }}><strong>{p.name}</strong><span className="mut" style={{ fontSize: 12 }}>{p.detail}</span></span></button>)}
          </div>
        )}
      </div>
    </Row>
  );
}

function Security() {
  const app = useApp();
  const [modal, setModal] = useState(null);
  const [f, setF] = useState({ old: '', pin: '', pin2: '' });
  const [key, setKey] = useState('');
  const [err, setErr] = useState('');
  const savePin = async () => {
    setErr('');
    if (modal === 'set' && (f.pin !== f.pin2)) { setErr(T('PIN konfirmasi tidak sama')); return; }
    try { await api('pin:set', f.old, modal === 'remove' ? '' : f.pin); app.toast(modal === 'remove' ? T('PIN dihapus') : T('PIN disimpan')); setModal(null); setF({ old: '', pin: '', pin2: '' }); }
    catch (e) { setErr(e.message.replace(/^Error invoking remote method 'invoke': Error: /, '')); }
  };
  const showKey = async () => {
    setErr('');
    try { setKey(await api('recovery:key', f.old)); } catch (e) { setErr(e.message.replace(/^Error invoking remote method 'invoke': Error: /, '')); }
  };
  return (
    <>
      <Row title={T("Kunci aplikasi dengan PIN")} desc={app.pinSet && app.android ? T("PIN aktif. Aplikasi terkunci saat dibuka dan setelah tidak aktif.") : app.pinSet ? T(
        "PIN aktif. Aplikasi terkunci saat dibuka, saat Windows dikunci, dan setelah tidak aktif."
      ) : T("Belum ada PIN.")}>
        {app.pinSet ? <><button className="btn" onClick={() => setModal('set')}>{T("Ganti PIN")}</button><button className="btn danger" onClick={() => setModal('remove')}>{T("Hapus PIN")}</button></> : <button className="btn pri" onClick={() => setModal('set')}><Icon name="lock" size="sm" />{T("Pasang PIN")}</button>}
      </Row>
      <Row title={T("Sembunyikan nominal keuangan")} desc={T("Saat aplikasi dibuka dan setiap kali terkunci, angka di Keuangan, Total Wealth, dan Beranda tampil sebagai Rp ••••••. Tombol mata menampilkannya.")}>
        <Switch on={app.settings.hideMoney !== false} onChange={(v) => { app.setSetting('hideMoney', v); setMoneyHidden(v); }} label={T("Sembunyikan nominal keuangan")} />
      </Row>
      {app.pinSet && (
        <Row title={T("Kunci otomatis setelah tidak aktif")}>
          <select className="field" aria-label={T("Kunci otomatis")} value={app.settings.lockAfterMin || 0} onChange={(e) => app.setSetting('lockAfterMin', Number(e.target.value))} style={{ width: 180 }}>
            <option value={0}>{T("Tidak pernah")}</option><option value={5}>{T("5 menit")}</option><option value={15}>{T("15 menit")}</option><option value={30}>{T("30 menit")}</option><option value={60}>{T("1 jam")}</option>
          </select>
        </Row>
      )}
      {app.android ? (
        <Row title={T("Enkripsi data")} desc={T("Data di HP ini dienkripsi AES-256 dengan kunci yang dibuat dan disimpan di HP ini, di penyimpanan pribadi aplikasi. Cadangannya adalah laptop yang tersinkron.")} />
      ) : (
      <Row title={T("Kunci pemulihan")} desc={T(
        "Data dienkripsi AES-256 dan kuncinya dilindungi akun Windows (DPAPI). Simpan kunci pemulihan ini di tempat aman untuk memulihkan backup di laptop/akun Windows lain."
      )}>
        <button className="btn" onClick={() => { setKey(''); setModal('key'); }}><Icon name="key" size="sm" />{T("Tampilkan kunci")}</button>
      </Row>
      )}
      {modal && (
        <Modal title={modal === 'key' ? T("Kunci pemulihan") : modal === 'remove' ? T("Hapus PIN") : T("Atur PIN")} width={440} onClose={() => { setModal(null); setKey(''); setErr(''); }} footer={modal !== 'key' ? <button className="btn pri" onClick={savePin}>{T("Simpan")}</button> : !key ? <button className="btn pri" onClick={showKey}>{T("Tampilkan")}</button> : null}>
          {(app.pinSet) && !key && <Field label={T("PIN sekarang")}><input className="field" type="password" inputMode="numeric" value={f.old} onChange={(e) => setF({ ...f, old: e.target.value })} /></Field>}
          {modal === 'set' && <>
            <Field label={T("PIN baru (4–8 angka)")}><input className="field" type="password" inputMode="numeric" value={f.pin} onChange={(e) => setF({ ...f, pin: e.target.value.replace(/\D/g, '').slice(0, 8) })} /></Field>
            <Field label={T("Ulangi PIN baru")}><input className="field" type="password" inputMode="numeric" value={f.pin2} onChange={(e) => setF({ ...f, pin2: e.target.value.replace(/\D/g, '').slice(0, 8) })} /></Field>
            <span className="mut" style={{ fontSize: 12 }}>{T(
              "PIN mengunci tampilan aplikasi. Pengingat tetap berjalan walau aplikasi terkunci."
            )}</span>
          </>}
          {modal === 'key' && key && <>
            <code style={{ display: 'block', padding: 14, background: 'var(--surface2)', borderRadius: 10, fontSize: 14, wordBreak: 'break-all', lineHeight: 1.7 }}>{key}</code>
            <button className="btn" onClick={() => { api('clipboard:write', key); app.toast(T("Kunci disalin")); }}><Icon name="copy" size="sm" />{T("Salin")}</button>
            <span className="mut" style={{ fontSize: 12 }}>{T(
              "Siapa pun yang memegang kunci ini dan file backup bisa membuka datamu. Jangan bagikan."
            )}</span>
          </>}
          {modal === 'key' && !key && !app.pinSet && <span className="mut">{T("Klik Tampilkan untuk melihat kunci.")}</span>}
          {err && <span className="dn" style={{ fontWeight: 600 }}>{err}</span>}
        </Modal>
      )}
    </>
  );
}

function Backup() {
  const app = useApp();
  const info = useQuery(() => api('app:info'), []);
  const list = useQuery(() => api('backup:list'), [], ['settings']);
  const [need, setNeed] = useState(null);
  const [key, setKey] = useState('');
  const restore = async (path, k) => {
    if (!k && !(await app.confirm(T(
      "Pulihkan data dari backup ini? Data sekarang akan diganti (backup otomatis dibuat dulu)."
    ), { ok: T("Pulihkan"), danger: true }))) return;
    const r = await api('backup:restore', path || null, k || null);
    if (r.needKey) { setNeed(r.path); return; }
    if (r.error) { app.toast({ text: r.error, error: true }); return; }
    if (r.ok) { setNeed(null); app.toast(T("Data dipulihkan")); app.reloadSettings(); }
  };
  return (
    <>
      <Row title={T("Backup otomatis harian")} desc={`${T('Folder:')} ${info.data?.backupDir || '…'} · ${T('menyimpan {n} file terakhir', { n: app.settings.backupKeep || 14 })}${app.settings['backup.last'] ? ` · ${T('terakhir')} ${timeAgo(new Date(app.settings['backup.last']).getTime())}` : ''}`}>
        <button className="btn" onClick={async () => { await api('backup:now'); list.reload(); app.toast(T("Backup dibuat")); app.reloadSettings(); }}><Icon name="download" size="sm" />{T("Backup sekarang")}</button>
        <button className="btn" onClick={async () => { const d = await api('backup:chooseDir'); if (d) { info.reload(); list.reload(); } }}><Icon name="folder" size="sm" />{T("Ganti folder")}</button>
        <button className="btn ghost" onClick={() => api('backup:openDir')}>{T("Buka folder")}</button>
      </Row>
      <Row title={T("Jumlah backup disimpan")}>
        <select className="field" aria-label={T("Jumlah backup")} value={app.settings.backupKeep || 14} onChange={(e) => app.setSetting('backupKeep', Number(e.target.value))} style={{ width: 140 }}>{[7, 14, 30, 60].map((n) => <option key={n} value={n}>{T('{n} file', { n })}</option>)}</select>
      </Row>
      <Row title={T("Pulihkan dari backup")} desc={T('{n} backup tersedia. Saran: arahkan folder backup ke OneDrive/Google Drive atau flashdisk.', { n: (list.data || []).length })}>
        <button className="btn" onClick={() => restore(null)}><Icon name="upload" size="sm" />{T("Pilih file…")}</button>
      </Row>
      {(list.data || []).slice(0, 5).map((b) => (
        <div key={b.path} className="row" style={{ padding: '6px 0', fontSize: 13 }}>
          <Icon name="folder" size="sm" className="mut" /><span className="grow num">{b.name}</span><span className="mut">{Math.round(b.size / 1024)} {T("KB ·")} {timeAgo(b.mtime)}</span>
          <button className="btn sm" onClick={() => restore(b.path)}>{T("Pulihkan")}</button>
        </div>
      ))}
      {need && (
        <Modal title={T("Butuh kunci pemulihan")} width={460} onClose={() => setNeed(null)} footer={<button className="btn pri" onClick={() => restore(need, key)}>{T("Pulihkan")}</button>}>
          <span>{T(
            "Backup ini dibuat di laptop/akun Windows lain. Masukkan kunci pemulihan dari Pengaturan → Keamanan di perangkat asal."
          )}</span>
          <input className="field" value={key} onChange={(e) => setKey(e.target.value)} placeholder={T("xxxxxxxx-xxxxxxxx-…")} aria-label={T("Kunci pemulihan")} />
        </Modal>
      )}
    </>
  );
}

function Feeds() {
  const app = useApp();
  const feeds = useQuery(() => api('news:feeds'), [], ['settings']);
  const [nf, setNf] = useState({ name: '', url: '', cat: 'fin' });
  const save = (list) => app.setSetting('feeds', list);
  const list = feeds.data || [];
  return (
    <>
      {['fin', 'id'].map((cat) => (
        <div key={cat} className="col" style={{ gap: 4, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
          <strong>{cat === 'fin' ? T("Berita finance") : T("Berita Indonesia")}</strong>
          {list.filter((f) => f.cat === cat).map((f) => (
            <div key={f.id} className="row" style={{ fontSize: 13 }}>
              <Switch on={f.on} onChange={(v) => save(list.map((x) => (x.id === f.id ? { ...x, on: v } : x)))} label={f.name} />
              <span className="grow"><strong>{f.name}</strong> <span className="mut">{f.url}</span></span>
              {f.custom && <button className="icb sm" aria-label={T('Hapus') + ' ' + f.name} onClick={() => save(list.filter((x) => x.id !== f.id))}><Icon name="trash" size="sm" /></button>}
            </div>
          ))}
        </div>
      ))}
      <div className="row wrap" style={{ paddingTop: 10 }}>
        <input className="field" placeholder={T("Nama sumber")} aria-label={T("Nama sumber")} value={nf.name} onChange={(e) => setNf({ ...nf, name: e.target.value })} style={{ width: 170 }} />
        <input className="field" placeholder="https://…/rss" aria-label={T("URL RSS")} value={nf.url} onChange={(e) => setNf({ ...nf, url: e.target.value })} style={{ width: 280 }} />
        <select className="field" aria-label={T("Kategori")} value={nf.cat} onChange={(e) => setNf({ ...nf, cat: e.target.value })} style={{ width: 130 }}><option value="fin">{T("Finance")}</option><option value="id">{T("Indonesia")}</option></select>
        <button className="btn" onClick={() => { if (!/^https?:\/\//.test(nf.url) || !nf.name) return; save([...list, { ...nf, id: 'c' + Date.now(), on: true, custom: true }]); setNf({ name: '', url: '', cat: nf.cat }); }}><Icon name="plus" size="sm" />{T("Tambah RSS")}</button>
        <button className="btn ghost" onClick={async () => save(await api('news:defaultFeeds'))}>{T("Kembalikan default")}</button>
      </div>
    </>
  );
}

export default function Settings() {
  const app = useApp();
  const s = app.settings;
  const info = useQuery(() => api('app:info'), []);
  const [tab, setTab] = useState(['sync', 'gsheet'].includes(app.params.tab) ? app.params.tab : 'umum');
  return (
    <div className="page" style={{ maxWidth: 980 }}>
      <Seg label={T("Bagian pengaturan")} value={tab} onChange={setTab} options={[{ value: 'umum', label: T("Umum") }, { value: 'sync', label: app.android ? T("Sinkron") : T("Sinkron HP") }, { value: 'gsheet', label: 'Google' }, { value: 'notif', label: T("Pengingat & fokus") }, { value: 'keamanan', label: T("Keamanan") }, ...(app.android ? [] : [{ value: 'backup', label: T("Backup & data") }]), { value: 'berita', label: T("Berita & market") }]} />
      <section className="card pad">
        {tab === 'umum' && <>
          <Updates />
          <Row title="Bahasa / Language" desc={T("Semua jendela dimuat ulang saat bahasa diganti.")}><Seg label="Bahasa / Language" value={lang()} onChange={(v) => app.setSetting('lang', v)} options={[{ value: 'id', label: 'Indonesia' }, { value: 'en', label: 'English' }]} /></Row>
          <Row title={T("Tema")} desc={app.android ? T("Ikuti HP, atau paksa terang/gelap.") : T("Ikuti Windows, atau paksa terang/gelap.")}><Seg label={T("Tema")} value={s.theme || 'system'} onChange={(v) => app.setSetting('theme', v)} options={[{ value: 'system', label: T("Ikuti sistem") }, { value: 'light', label: T("Terang") }, { value: 'dark', label: T("Gelap") }]} /></Row>
          {!app.android && <>
          <Row title={T("Jalankan saat Windows menyala")} desc={T("Aplikasi mulai tersembunyi di tray, pengingat langsung aktif.")}><Switch on={s.autostart !== false} onChange={(v) => app.setSetting('autostart', v)} label={T("Auto-start")} /></Row>
          <Row title={T("Tutup ke tray")} desc={T(
            "Tombol × menyembunyikan jendela; aplikasi tetap berjalan untuk pengingat. Keluar penuh lewat ikon tray."
          )}><Switch on={s.closeToTray !== false} onChange={(v) => app.setSetting('closeToTray', v)} label={T("Tutup ke tray")} /></Row>
          </>}
          <Location />
          {!app.android && <>
          <Row title={T("Pintasan catatan cepat")} desc={T(
            "Membuka jendela kecil dari mana saja untuk mencatat tugas/catatan/transaksi."
          )}>
            <select className="field" aria-label={T("Pintasan")} value={s.quickShortcut} onChange={(e) => app.setSetting('quickShortcut', e.target.value)} style={{ width: 240 }}>
              {['CommandOrControl+Shift+Space', 'CommandOrControl+Alt+N', 'CommandOrControl+Shift+Q', 'Alt+Space'].map((k) => <option key={k} value={k}>{k.replace('CommandOrControl', 'Ctrl')}</option>)}
            </select>
          </Row>
          <Row title={T("Pintasan keyboard")} desc={T(
            "Ctrl+K cari & perintah · Ctrl+1–8 pindah menu · Ctrl+, pengaturan · Ctrl+L kunci · di catatan: Ctrl+B/I/U, Ctrl+Shift+S coret, Ctrl+± zoom"
          )} />
          </>}
          {app.android && <Row title={T("Versi")} desc={`D'Super App ${info.data?.version || ''} · Android`} />}
        </>}
        {tab === 'sync' && <SyncPanel />}
        {tab === 'gsheet' && <><GSheetPanel /><div style={{ height: 18 }} /><GCalPanel /></>}
        {tab === 'notif' && <>
          <Row title={T("Pengingat default acara baru")}>
            <select className="field" aria-label={T("Pengingat default")} value={s.reminderDefault ?? 30} onChange={(e) => app.setSetting('reminderDefault', Number(e.target.value))} style={{ width: 200 }}>
              {[[-1, 'Tanpa pengingat'], [0, 'Saat dimulai'], [10, '10 menit sebelum'], [15, '15 menit sebelum'], [30, '30 menit sebelum'], [60, '1 jam sebelum']].map(([v, l]) => <option key={v} value={v}>{T(l)}</option>)}
            </select>
          </Row>
          <Row title={T("Ringkasan pagi")} desc={app.android ? T("Notifikasi berisi jumlah agenda dan tugas hari itu, pada jam yang dipilih.") : T(
            "Notifikasi berisi agenda, tugas, cuaca, dan sisa anggaran. Muncul sekali sehari saat laptop aktif (sampai jam 12.00)."
          )}>
            <Switch on={s.briefEnabled !== false} onChange={(v) => app.setSetting('briefEnabled', v)} label={T("Ringkasan pagi")} />
            <input type="time" className="field" aria-label={T("Jam ringkasan")} value={s.briefTime || '07:00'} onChange={(e) => app.setSetting('briefTime', e.target.value)} style={{ width: 120 }} />
          </Row>
          <Row title={T("Durasi Pomodoro (menit)")} desc={T("Fokus · istirahat pendek · istirahat panjang (setiap 4 sesi)")}>
            {[['focusMin', 25], ['shortMin', 5], ['longMin', 15]].map(([k, d]) => <input key={k} type="number" min={1} max={180} className="field num" aria-label={k} value={s[k] || d} onChange={(e) => app.setSetting(k, Math.max(1, Number(e.target.value) || d))} style={{ width: 80 }} />)}
          </Row>
          <Row title={T("Tes notifikasi")} desc={app.android ? T("Izinkan notifikasi untuk D'Super App di pengaturan Android. Agar pengingat tepat waktu, matikan juga optimasi baterai untuk aplikasi ini.") : T(
            "Pastikan Windows mengizinkan notifikasi dari D'Super App (Pengaturan Windows → Sistem → Notifikasi) dan Focus Assist / Jangan Ganggu tidak aktif."
          )}>
            <button className="btn" onClick={() => { if (app.android) { api('notify:test').catch((e) => app.toast({ text: String(e?.message || e), error: true })); return; } try { new Notification('Tes notifikasi', { body: T("Notifikasi D'Super App berfungsi.") }); } catch { app.toast({ text: T("Notifikasi tidak didukung"), error: true }); } }}><Icon name="bell" size="sm" />{T("Kirim tes")}</button>
          </Row>
        </>}
        {tab === 'keamanan' && <Security />}
        {tab === 'backup' && <>
          <Backup />
          <Row title={T("Lokasi data")} desc={`${info.data?.dataDir || ''} · ${T('enkripsi kunci via Windows:')} ${info.data?.encrypted ? T('aktif') : T('tidak tersedia')}`} />
          <Row title={T("Versi")} desc={`D'Super App ${info.data?.version || ''}`} />
        </>}
        {tab === 'berita' && <>
          <Row title={T("Interval pembaruan market & alert harga")}>
            <select className="field" aria-label={T("Interval market")} value={s.marketRefreshSec || 120} onChange={(e) => app.setSetting('marketRefreshSec', Number(e.target.value))} style={{ width: 160 }}>{[[60, '1 menit'], [120, '2 menit'], [300, '5 menit'], [900, '15 menit']].map(([v, l]) => <option key={v} value={v}>{T(l)}</option>)}</select>
          </Row>
          <Feeds />
        </>}
      </section>
    </div>
  );
}
