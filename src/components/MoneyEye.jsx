// The eye button that shows or hides money amounts everywhere (ATM style, see setMoneyHidden in lib/format.js).
import Icon from './Icon.jsx';
import { useMoneyHidden } from '../lib/api.js';
import { setMoneyHidden } from '../lib/format.js';
import { T } from '../lib/i18n.js';

export default function MoneyEye({ className = 'icb', size }) {
  const hidden = useMoneyHidden();
  const label = hidden ? T('Tampilkan nominal') : T('Sembunyikan nominal');
  return (
    <button className={className} aria-pressed={!hidden} aria-label={label} title={label} onClick={() => setMoneyHidden(!hidden)}>
      <Icon name={hidden ? 'eye' : 'eyeoff'} size={size} />
    </button>
  );
}
