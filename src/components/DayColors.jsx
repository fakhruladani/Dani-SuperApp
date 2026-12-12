// Fokus & Tugas → "Warna hari": color each day with how it felt (year in pixels). Month view on the card,
// a whole year in a dialog, palette colors and labels editable (setting dayPalette, synced to the phone).
import { useMemo, useState } from 'react';
import Icon from './Icon.jsx';
import { Modal } from './ui.jsx';
import { DB, useApp, useQuery } from '../lib/api.js';
import { T } from '../lib/i18n.js';
import { DOW_ID, MONTH_ID, MONTH_SHORT, fmtDateLong, parseLocal } from '../../shared/recur.js';
import { paletteOf, DEFAULT_PALETTE, newKey, inkOn, counts, monthWeeks } from '../../shared/daycolors.js';

function usePalette() {
  const app = useApp();
  const pal = paletteOf(app.settings.dayPalette).map((p) => ({ ...p, label: p.builtIn ? T(p.label) : p.label }));
  const byKey = Object.fromEntries(pal.map((p) => [p.key, p]));
  return { pal, byKey, save: (list) => app.setSetting('dayPalette', list.map(({ key, color, label }) => ({ key, color, label }))) };
}

const tip = (date, p, note) => [fmtDateLong(parseLocal(date)), p ? p.label : T('belum diwarnai'), note].filter(Boolean).join(' · ');

export default function DayColors({ today }) {
  const { pal, byKey } = usePalette();
  const [off, setOff] = useState(0); // months from the current one
  const [edit, setEdit] = useState(null); // date being colored
  const [year, setYear] = useState(false);
  const [palEdit, setPalEdit] = useState(false);
  const t = parseLocal(today);
  const cur = new Date(t.getFullYear(), t.getMonth() + off, 1);
  const y = cur.getFullYear(), m = cur.getMonth() + 1;
  const ym = `${y}-${String(m).padStart(2, '0')}`;
  const rows = useQuery(() => DB.list('day_colors', { where: { id: { prefix: ym } } }), [ym], ['day_colors']);
  const map = useMemo(() => Object.fromEntries((rows.data || []).map((r) => [r.id, r])), [rows.data]);
  const c = counts(rows.data || []);
  const weeks = monthWeeks(y, m);
  return (
    <section className="card pad col" style={{ flex: '1 1 380px', gap: 10 }}>
      <div className="row wrap" style={{ gap: 6 }}>
        <h2 className="h2 grow">{T('Warna hari')}</h2>
        <button className="btn sm" onClick={() => setYear(true)}><Icon name="calcheck" size="sm" />{T('Setahun')}</button>
        <button className="btn sm" onClick={() => setPalEdit(true)}><Icon name="brush" size="sm" />{T('Atur warna')}</button>
      </div>
      <div className="row" style={{ gap: 6 }}>
        <button className="icb sm" aria-label={T('Bulan sebelumnya')} onClick={() => setOff(off - 1)}><Icon name="left" size="sm" /></button>
        <strong style={{ minWidth: 130, textAlign: 'center' }}>{MONTH_ID[m - 1]} {y}</strong>
        <button className="icb sm" aria-label={T('Bulan berikutnya')} disabled={off >= 0} onClick={() => setOff(off + 1)}><Icon name="right" size="sm" /></button>
        {off !== 0 && <button className="btn sm ghost" onClick={() => setOff(0)}>{T('Bulan ini')}</button>}
        <span className="mut grow" style={{ fontSize: 12, textAlign: 'right' }}>{T('{n} hari diwarnai', { n: c.total })}</span>
      </div>
      <div className="dc-body">
      <div className="dc-month">
        {[1, 2, 3, 4, 5, 6, 0].map((d) => <span key={d} className="dc-dow">{DOW_ID[d].slice(0, 3)}</span>)}
        {weeks.flat().map((d, i) => {
          if (!d) return <span key={'x' + i} />;
          const r = map[d], p = r && byKey[r.color];
          const future = d > today;
          return (
            <button key={d} className={`dc-day ${d === today ? 'today' : ''} ${p ? 'on' : ''}`} disabled={future}
              style={p ? { background: p.color, color: inkOn(p.color) } : undefined}
              title={tip(d, p, r?.note)} aria-label={tip(d, p, r?.note)} onClick={() => setEdit(d)}>
              {Number(d.slice(8))}{r?.note ? <i className="dc-dot" /> : null}
            </button>
          );
        })}
      </div>
      <div className="dc-legend">
        {pal.map((p) => (
          <span key={p.key} className="dc-leg" title={p.label}>
            <i style={{ background: p.color }} />{p.label}{c.by[p.key] ? <b className="num">{c.by[p.key]}</b> : null}
          </span>
        ))}
      </div>
      </div>
      {edit && <DayEditor date={edit} row={map[edit]} pal={pal} onClose={() => setEdit(null)} />}
      {year && <YearPixels today={today} pal={pal} byKey={byKey} onClose={() => setYear(false)} />}
      {palEdit && <PaletteEditor onClose={() => setPalEdit(false)} />}
    </section>
  );
}

/** Pick a color (saved at once) and an optional one-line note for one day. */
function DayEditor({ date, row, pal, onClose }) {
  const [color, setColor] = useState(row?.color || '');
  const [note, setNote] = useState(row?.note || '');
  const save = (c = color, n = note) => (c ? DB.save('day_colors', { id: date, color: c, note: n.trim() }) : null);
  const pick = (k) => { setColor(k); save(k, note); };
  const clear = async () => { await DB.remove('day_colors', date); onClose(); };
  return (
    <Modal title={fmtDateLong(parseLocal(date))} width={460} onClose={() => { save(); onClose(); }} footer={<>
      {row && <button className="btn danger" style={{ marginRight: 'auto' }} onClick={clear}>{T('Hapus warna')}</button>}
      <button className="btn pri" onClick={() => { save(); onClose(); }}>{T('Selesai')}</button>
    </>}>
      <span className="mut" style={{ fontSize: 13 }}>{T('Hari ini rasanya seperti apa?')}</span>
      <div className="dc-pick">
        {pal.map((p) => (
          <button key={p.key} className={`dc-swatch ${color === p.key ? 'on' : ''}`} onClick={() => pick(p.key)} aria-pressed={color === p.key}>
            <i style={{ background: p.color }} /><span>{p.label}</span>
          </button>
        ))}
      </div>
      <input className="field" placeholder={T('Catatan singkat (opsional)')} maxLength={140} value={note}
        onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { save(); onClose(); } }} disabled={!color} />
      {!color && <span className="mut" style={{ fontSize: 12 }}>{T('Pilih warna dulu, lalu tulis catatan bila perlu.')}</span>}
    </Modal>
  );
}

/** The whole year: 12 rows (months) by 31 columns (days), plus how often each color was used. */
function YearPixels({ today, pal, byKey, onClose }) {
  const [y, setY] = useState(Number(today.slice(0, 4)));
  const [edit, setEdit] = useState(null);
  const rows = useQuery(() => DB.list('day_colors', { where: { id: { prefix: String(y) } } }), [y], ['day_colors']);
  const map = useMemo(() => Object.fromEntries((rows.data || []).map((r) => [r.id, r])), [rows.data]);
  const c = counts(rows.data || []);
  const pad = (n) => String(n).padStart(2, '0');
  const max = Math.max(1, ...Object.values(c.by));
  return (
    <Modal title={T('Warna hari setahun')} width={980} onClose={onClose}>
      <div className="row" style={{ gap: 6 }}>
        <button className="icb" aria-label={T('Tahun sebelumnya')} onClick={() => setY(y - 1)}><Icon name="left" /></button>
        <span className="num" style={{ fontSize: 18, fontWeight: 800, minWidth: 56, textAlign: 'center' }}>{y}</span>
        <button className="icb" aria-label={T('Tahun berikutnya')} disabled={y >= Number(today.slice(0, 4))} onClick={() => setY(y + 1)}><Icon name="right" /></button>
        <span className="mut grow" style={{ fontSize: 12, textAlign: 'right' }}>{T('{n} hari diwarnai', { n: c.total })} · {T('Klik kotak untuk mewarnai.')}</span>
      </div>
      <div className="dc-year-scroll">
        <div className="dc-year">
          <span />
          {Array.from({ length: 31 }, (_, i) => <span key={i} className="dc-num">{i + 1}</span>)}
          {MONTH_SHORT.map((mn, mi) => {
            const days = new Date(y, mi + 1, 0).getDate();
            return [
              <span key={'m' + mi} className="dc-mon">{mn}</span>,
              ...Array.from({ length: 31 }, (_, di) => {
                if (di >= days) return <span key={mi + '-' + di} />;
                const d = `${y}-${pad(mi + 1)}-${pad(di + 1)}`;
                const r = map[d], p = r && byKey[r.color];
                return <button key={d} className={`dc-px ${d === today ? 'today' : ''}`} disabled={d > today} style={p ? { background: p.color } : undefined}
                  title={tip(d, p, r?.note)} aria-label={tip(d, p, r?.note)} onClick={() => setEdit(d)} />;
              })
            ];
          })}
        </div>
      </div>
      <div className="col" style={{ gap: 6 }}>
        {pal.map((p) => (
          <div key={p.key} className="row" style={{ gap: 10, fontSize: 13 }}>
            <i style={{ width: 12, height: 12, borderRadius: 3, background: p.color, flex: 'none' }} />
            <span style={{ width: 130, flex: 'none' }} className="ellipsis">{p.label}</span>
            <div className="grow" style={{ height: 8, borderRadius: 4, background: 'var(--surface2)' }}><div style={{ width: `${((c.by[p.key] || 0) / max) * 100}%`, height: '100%', borderRadius: 4, background: p.color }} /></div>
            <span className="num mut" style={{ width: 90, textAlign: 'right' }}>{T('{n} hari', { n: c.by[p.key] || 0 })}{c.total ? ` · ${Math.round(((c.by[p.key] || 0) / c.total) * 100)}%` : ''}</span>
          </div>
        ))}
      </div>
      {edit && <DayEditor date={edit} row={map[edit]} pal={pal} onClose={() => setEdit(null)} />}
    </Modal>
  );
}

/** Change the colors and their meaning; add or remove colors. */
function PaletteEditor({ onClose }) {
  const app = useApp();
  const { pal, save } = usePalette();
  const [list, setList] = useState(pal);
  const set = (i, k, v) => setList(list.map((p, j) => (j === i ? { ...p, [k]: v } : p)));
  const done = async () => { await save(list.filter((p) => p.label.trim()).map((p) => ({ ...p, label: p.label.trim() }))); onClose(); };
  return (
    <Modal title={T('Atur warna hari')} width={520} onClose={onClose} footer={<>
      <button className="btn" style={{ marginRight: 'auto' }} onClick={async () => { if (await app.confirm(T('Kembalikan ke warna bawaan? Hari yang memakai warna tambahanmu jadi tanpa warna.'), { ok: T('Kembalikan') })) { await app.setSetting('dayPalette', null); onClose(); } }}>{T('Bawaan')}</button>
      <button className="btn" onClick={onClose}>{T('Batal')}</button>
      <button className="btn pri" onClick={done}>{T('Simpan')}</button>
    </>}>
      <span className="mut" style={{ fontSize: 13 }}>{T('Ubah warna atau artinya kapan saja; hari yang sudah diwarnai ikut berubah.')}</span>
      <div className="col" style={{ gap: 6, maxHeight: '55vh', overflow: 'auto' }}>
        {list.map((p, i) => (
          <div key={p.key} className="row" style={{ gap: 8 }}>
            <input type="color" className="dc-color" value={p.color} onChange={(e) => set(i, 'color', e.target.value)} aria-label={T('Warna untuk {t}', { t: p.label })} />
            <input className="field grow" value={p.label} maxLength={40} onChange={(e) => set(i, 'label', e.target.value)} aria-label={T('Arti warna')} />
            <button className="icb sm" aria-label={T('Hapus warna {t}', { t: p.label })} disabled={list.length <= 2} onClick={() => setList(list.filter((_, j) => j !== i))}><Icon name="trash" size="sm" /></button>
          </div>
        ))}
      </div>
      <button className="btn sm" style={{ alignSelf: 'flex-start' }} onClick={() => setList([...list, { key: newKey(list), color: '#6366f1', label: T('Warna baru') }])}><Icon name="plus" size="sm" />{T('Tambah warna')}</button>
      <span className="mut" style={{ fontSize: 12 }}>{T('{n} warna bawaan bisa dipakai lagi lewat tombol Bawaan.', { n: DEFAULT_PALETTE.length })}</span>
    </Modal>
  );
}
