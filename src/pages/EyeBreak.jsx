// The small always-on-top window shown when a 20-20-20 eye break is due (electron/eyebreak.js).
import { useEffect, useRef, useState } from 'react';
import { api } from '../lib/api.js';
import { T } from '../lib/i18n.js';

export default function EyeBreak() {
  const [total, setTotal] = useState(20);
  const [left, setLeft] = useState(null);
  const sent = useRef(false);
  const finish = (kind, min) => { if (sent.current) return; sent.current = true; api('eye:finish', kind, min); };
  useEffect(() => { api('eye:status').then((s) => { setTotal(s.duration); setLeft(s.duration); }); }, []);
  useEffect(() => {
    if (left == null) return undefined;
    if (left <= 0) { const t = setTimeout(() => finish('done'), 1200); return () => clearTimeout(t); }
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]); // eslint-disable-line react-hooks/exhaustive-deps
  const R = 34, C = 2 * Math.PI * R, prog = left == null ? 0 : 1 - left / total;
  return (
    <div className="win-small eye-win drag">
      <div className="row" style={{ gap: 18, alignItems: 'center' }}>
        <div style={{ position: 'relative', width: 84, height: 84, flex: 'none' }}>
          <svg viewBox="0 0 80 80" style={{ width: 84, height: 84, transform: 'rotate(-90deg)' }} aria-hidden="true">
            <circle cx="40" cy="40" r={R} style={{ fill: 'none', stroke: 'var(--surface2)', strokeWidth: 7 }} />
            <circle cx="40" cy="40" r={R} style={{ fill: 'none', stroke: 'var(--pos)', strokeWidth: 7, strokeLinecap: 'round', strokeDasharray: C, strokeDashoffset: C * (1 - prog), transition: 'stroke-dashoffset 1s linear' }} />
          </svg>
          <span className="num" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800 }}>{left ?? ''}</span>
        </div>
        <div className="col" style={{ gap: 4, minWidth: 0 }}>
          <strong style={{ fontSize: 17 }}>{left === 0 ? T('Selesai, mata sudah istirahat') : T('Istirahatkan mata')}</strong>
          <span className="mut" style={{ fontSize: 13, lineHeight: 1.45 }}>{T('Lihat benda yang jauh, sekitar 6 meter, sampai hitungan selesai. Kedipkan mata beberapa kali.')}</span>
        </div>
      </div>
      <div className="row nodrag" style={{ gap: 8, marginTop: 'auto' }}>
        <button className="btn sm" onClick={() => finish('snooze', 5)}>{T('Tunda 5 menit')}</button>
        <span className="grow" />
        <button className="btn sm ghost" onClick={() => finish('skipped')}>{T('Lewati')}</button>
      </div>
    </div>
  );
}
