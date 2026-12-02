import Sprite from './Sprite.jsx';
import { formatCount } from '../lib/format.js';

// Save-based totals count every chogot since each player installed. Event-based
// ones (care actions) only count from the update that added analytics.
const TILES = [
  { key: 'chogots_hatched', label: 'chogots hatched', icon: { name: 'creature_egg', w: 16, h: 21, scale: 2 } },
  { key: 'coins_collected', label: 'coins collected', icon: { name: 'item_coin', w: 8, scale: 5 } },
  { key: 'minigames_played', label: 'minigames played', icon: { name: 'item_gem', w: 8, scale: 5 } },
  { key: 'foods_eaten', label: 'foods eaten', icon: { name: 'item_apple' } },
  { key: 'pets', label: 'pets', icon: { name: 'creature_hatchling' } },
  { key: 'messes_made', label: 'messes made', sub: (s) => (s.messes_cleaned != null ? `${formatCount(s.messes_cleaned)} cleaned up` : null), icon: { name: 'item_sponge' } },
  { key: 'toy_plays', label: 'toys played with', icon: { name: 'toy_tennis_ball', cols: 3 } },
  { key: 'baths', label: 'baths', icon: { name: 'item_soap_bar' } },
];

export default function Stats({ stats }) {
  const s = stats.data;
  const loading = stats.status === 'loading';
  const tiles = loading ? TILES : TILES.filter((t) => s?.[t.key] != null);
  const allZero = !loading && tiles.every((t) => !s[t.key]);

  if (!loading && allZero) {
    return (
      <div className="totals-empty">
        <Sprite name="creature_egg" w={16} h={21} scale={3} />
        <p>Counting starts now. Check back once a few chogots have been fed.</p>
      </div>
    );
  }

  return (
    <>
      <ul className={`totals${loading ? ' totals--loading' : ''}`} aria-busy={loading}>
        {tiles.map((t) => (
          <li key={t.key} className="total">
            <span className="total-icon"><Sprite {...t.icon} /></span>
            <span className="total-value">{loading ? '—' : formatCount(s[t.key])}</span>
            <span className="total-label">{t.label}</span>
            {!loading && t.sub?.(s) && <span className="total-sub">{t.sub(s)}</span>}
          </li>
        ))}
      </ul>
      <p className="fine-print">
        Hatched, coins and minigames count every chogot since day one. Care totals started counting with the
        online update, so they’re catching up.
      </p>
    </>
  );
}
