import './lib/i18n.js';
import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './App.jsx';
import Quick from './pages/Quick.jsx';
import Widget from './pages/Widget.jsx';
import Sticky from './pages/Sticky.jsx';
import Print from './pages/Print.jsx';
import EyeBreak from './pages/EyeBreak.jsx';
import ContextMenuHost from './components/ContextMenu.jsx';
import { api, on } from './lib/api.js';

const route = location.hash.replace(/^#/, '');
const applyTheme = (t) => document.documentElement.classList.toggle('dark', !!t?.dark);

async function boot() {
  // Android: no Electron preload, the backend runs in this page (left out of the desktop build)
  if (__ANDROID__ && !window.dsa) await (await import('./android/bridge.js')).install();
  if (window.dsa?.platform === 'android') document.documentElement.classList.add('android');
  if (!route.startsWith('/print/')) { api('theme:get').then(applyTheme); on('theme:changed', applyTheme); }
  const Root = route === '/quick' ? Quick : route === '/widget' ? Widget : route.startsWith('/sticky/') ? Sticky : route.startsWith('/print/') ? Print : route === '/eye' ? EyeBreak : App;
  // every window gets the right-click menu host, except the hidden PDF print window
  createRoot(document.getElementById('root')).render(route.startsWith('/print/') ? <Root /> : <><Root /><ContextMenuHost /></>);
}
boot().catch((e) => {
  console.error(e);
  document.getElementById('root').textContent = "D'Super App gagal dibuka: " + (e?.message || e);
});
