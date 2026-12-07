import { isMoneyHidden, onMoneyHidden } from './format.js';
import { useEffect, useRef, useState, useCallback, createContext, useContext } from 'react';

// window.dsa: the Electron preload on desktop, src/android/bridge.js in the Android app
export const api = (name, ...args) => window.dsa.invoke(name, ...args);
export const on = (event, cb) => window.dsa.on(event, cb);
export const platform = () => window.dsa?.platform || 'desktop';
export const isAndroid = () => platform() === 'android';

/** Phone layout: the Android app, or a narrow window. */
const MOBILE_Q = '(max-width: 760px)';
export function useMobile() {
  const [m, setM] = useState(() => isAndroid() || matchMedia(MOBILE_Q).matches);
  useEffect(() => {
    if (isAndroid()) return undefined;
    const q = matchMedia(MOBILE_Q);
    const f = () => setM(q.matches);
    q.addEventListener('change', f);
    return () => q.removeEventListener('change', f);
  }, []);
  return m;
}

/** True while the media query matches (desktop only: always false in the Android app). */
export function useMedia(query) {
  const [m, setM] = useState(() => !isAndroid() && matchMedia(query).matches);
  useEffect(() => {
    if (isAndroid()) return undefined;
    const q = matchMedia(query);
    const f = () => setM(q.matches);
    f();
    q.addEventListener('change', f);
    return () => q.removeEventListener('change', f);
  }, [query]);
  return m;
}

/** Re-render when money amounts are hidden or revealed (see setMoneyHidden in format.js). */
export function useMoneyHidden() {
  const [h, setH] = useState(isMoneyHidden());
  useEffect(() => onMoneyHidden(setH), []);
  return h;
}

export const DB = {
  list: (t, o) => api('db:list', t, o),
  get: (t, id) => api('db:get', t, id),
  save: (t, row) => api('db:upsert', t, row),
  remove: (t, id) => api('db:remove', t, id),
  removeWhere: (t, w) => api('db:removeWhere', t, w)
};

/** Run an async loader and re-run it whenever one of `tables` changes in the DB. */
export function useQuery(loader, deps = [], tables = []) {
  const [state, setState] = useState({ data: undefined, loading: true, error: null });
  const ref = useRef(loader);
  ref.current = loader;
  const run = useCallback(() => {
    let alive = true;
    Promise.resolve(ref.current()).then(
      (data) => alive && setState({ data, loading: false, error: null }),
      (error) => alive && setState((s) => ({ data: s.data, loading: false, error }))
    );
    return () => { alive = false; };
  }, []);
  useEffect(() => run(), deps); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!tables.length) return undefined;
    return on('db:changed', (changed) => { if (changed.some((t) => tables.includes(t))) run(); });
  }, [tables.join(',')]); // eslint-disable-line react-hooks/exhaustive-deps
  return { ...state, reload: run };
}

/** Live clock. Re-syncs on resume / visibility so it always matches the system clock. */
export function useNow(resolution = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let t;
    const tick = () => {
      setNow(new Date());
      const ms = Date.now();
      t = setTimeout(tick, resolution - (ms % resolution) + 5);
    };
    tick();
    const off = on('power:resume', () => { clearTimeout(t); tick(); });
    const vis = () => { if (!document.hidden) { clearTimeout(t); tick(); } };
    document.addEventListener('visibilitychange', vis);
    return () => { clearTimeout(t); off(); document.removeEventListener('visibilitychange', vis); };
  }, [resolution]);
  return now;
}

export function useDebounced(fn, ms) {
  const t = useRef();
  const f = useRef(fn);
  f.current = fn;
  useEffect(() => () => clearTimeout(t.current), []);
  return useCallback((...a) => { clearTimeout(t.current); t.current = setTimeout(() => f.current(...a), ms); }, [ms]);
}

// ---------- app-wide context (settings, toasts, navigation) ----------
export const AppCtx = createContext(null);
export const useApp = () => useContext(AppCtx);

/** Resolve theme CSS variables to real colors (needed for canvas/SVG chart libraries). */
export function themeColors() {
  const cs = getComputedStyle(document.documentElement);
  const g = (n) => cs.getPropertyValue('--' + n).trim();
  // c: chart/category colors, ordered so neighbouring entries contrast
  return { pos: g('pos'), neg: g('neg'), accent: g('accent'), text: g('text'), muted: g('muted'), border: g('border'), surface: g('surface'), surface2: g('surface2'), bg: g('bg'), c: [g('c1'), g('c4'), g('c3'), g('c2'), g('c7'), g('c6'), g('c8'), g('c5')] };
}
