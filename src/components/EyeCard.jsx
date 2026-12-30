// Fokus & Tugas → "Istirahat mata 20-20-20" (desktop): settings, time to the next break, today's count.
import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { Switch } from './ui.jsx';
import { api, on, useApp } from '../lib/api.js';
import { T } from '../lib/i18n.js';
import { mmss } from '../lib/focus.js';
import { DEFAULTS } from '../../shared/eyebreak.js';

const SOURCE = 'https://pubmed.ncbi.nlm.nih.gov/35963776/';

export default function EyeCard() {
  const app = useApp();
  const [st, setSt] = useState(null);
  const [left, setLeft] = useState(null);
  const load = () => api('eye:status').then((s) => { setSt(s); setLeft(s.left); });
  useEffect(() => { load(); const off = on('eye:changed', load); const t = setInterval(load, 15000); return () => { off(); clearInterval(t); }; }, []);
  useEffect(() => { const t = setInterval(() => setLeft((l) => (l > 0 && st?.on ? l - 1 : l)), 1000); return () => clearInterval(t); }, [st]);
  if (!st) return null;
  const c = { ...DEFAULTS, ...(app.settings.eyeBreak || {}) };
  const set = (k, v) => app.setSetting('eyeBreak', { ...c, [k]: v });
  const week = Object.entries(st.stats || {}).sort().slice(-7).reduce((a, [, v]) => ({ done: a.done + (v.done || 0), skipped: a.skipped + (v.skipped || 0) }), { done: 0, skipped: 0 });
  return (
    <section className="card pad col" style={{ flex: '1 1 380px', gap: 12 }}>
      <div className="row wrap" style={{ gap: 8 }}>
        <h2 className="h2 grow">{T('Istirahat mata 20-20-20')}</h2>
        <label className="row" style={{ gap: 8, fontSize: 13 }}><Switch on={c.on} onChange={(v) => set('on', v)} label={T('Pengingat istirahat mata')} />{c.on ? T('Aktif') : T('Mati')}</label>
      </div>
      <span className="mut" style={{ fontSize: 13, lineHeight: 1.5 }}>{T('Tiap 20 menit menatap layar, lihat benda sejauh sekitar 6 meter (20 kaki) selama 20 detik. Jendela kecil dengan hitung mundur muncul di atas aplikasi lain; meninggalkan laptop 5 menit atau mengunci layar dihitung sebagai istirahat.')}</span>
      <div className="row wrap" style={{ gap: 24 }}>
        <div className="col" style={{ gap: 0 }}><span className="lbl">{T('Istirahat berikutnya')}</span><span className="num" style={{ fontSize: 22, fontWeight: 800 }}>{!c.on ? '—' : st.showing ? T('sekarang') : mmss((left ?? st.left) * 1000)}</span></div>
        <div className="col" style={{ gap: 0 }}><span className="lbl">{T('Hari ini')}</span><span className="num" style={{ fontSize: 22, fontWeight: 800 }}>{st.today.done}<span className="mut" style={{ fontSize: 13, fontWeight: 600 }}> {T('selesai')}{st.today.skipped ? ` · ${st.today.skipped} ${T('dilewati')}` : ''}</span></span></div>
        <div className="col" style={{ gap: 0 }}><span className="lbl">{T('7 hari')}</span><span className="num" style={{ fontSize: 22, fontWeight: 800 }}>{week.done}<span className="mut" style={{ fontSize: 13, fontWeight: 600 }}> {T('selesai')}</span></span></div>
      </div>
      <div className="row wrap" style={{ gap: 12 }}>
        <label className="row" style={{ gap: 6, fontSize: 13 }}>{T('Setiap')}
          <select className="field" value={c.interval} onChange={(e) => set('interval', Number(e.target.value))} style={{ width: 130 }}>
            {[15, 20, 30, 45, 60].map((m) => <option key={m} value={m}>{T('{n} menit', { n: m })}</option>)}
          </select>
        </label>
        <label className="row" style={{ gap: 6, fontSize: 13 }}>{T('Selama')}
          <select className="field" value={c.duration} onChange={(e) => set('duration', Number(e.target.value))} style={{ width: 130 }}>
            {[20, 30, 60].map((s) => <option key={s} value={s}>{T('{n} detik', { n: s })}</option>)}
          </select>
        </label>
        <span className="grow" />
        <button className="btn" disabled={!c.on || st.showing} onClick={() => api('eye:now')}><Icon name="play" size="sm" />{T('Istirahat sekarang')}</button>
      </div>
      <button className="btn sm ghost" style={{ alignSelf: 'flex-start' }} onClick={() => api('shell:open', SOURCE)}><Icon name="external" size="sm" />{T('Dasar penelitian (Talens-Estarelles dkk., 2023)')}</button>
    </section>
  );
}
