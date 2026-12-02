// Live data from the Chogots backend (Supabase). The site can't read any table:
// it only calls two read-only Postgres functions with the public publishable key.
// Send the key as `apikey` only; it isn't a JWT, so it never goes in Authorization.

import { mockParam, mockLive } from './mock.js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const TIMEOUT_MS = 10000;

// Most chogots the backend returns per call (a random sample when there are more).
export const SHOWCASE_LIMIT = 200;

async function rpc(name, body, signal) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  const onAbort = () => ctrl.abort();
  signal?.addEventListener('abort', onAbort);
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

const int = (v) => (Number.isFinite(Number(v)) && v !== null && v !== '' ? Math.trunc(Number(v)) : null);

// Keep only well-formed rows, so odd data can't break the page.
function cleanChogots(rows) {
  if (!Array.isArray(rows)) throw new Error('showcase: not an array');
  return rows
    .map((r) => ({ species: int(r?.species), lifeStage: int(r?.life_stage), level: int(r?.level), ageDays: int(r?.age_days) }))
    .filter((r) => r.species !== null && r.lifeStage !== null);
}

export const STAT_KEYS = [
  'active_chogots', 'chogots_hatched', 'coins_collected', 'minigames_played', 'foods_eaten',
  'messes_made', 'messes_cleaned', 'pets', 'toy_plays', 'baths',
];

function cleanStats(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('stats: not an object');
  const out = { updatedAt: obj.updated_at || null };
  STAT_KEYS.forEach((k) => { out[k] = int(obj[k]); });
  return out;
}

// Fetches both parts independently: one failing still returns the other (as null on failure).
export async function fetchLive(signal) {
  const mock = mockParam();
  if (mock) return mockLive(mock);

  const [chogots, stats] = await Promise.allSettled([
    rpc('get_showcase_chogots', { p_limit: SHOWCASE_LIMIT }, signal).then(cleanChogots),
    rpc('get_site_stats', {}, signal).then(cleanStats),
  ]);
  return {
    chogots: chogots.status === 'fulfilled' ? chogots.value : null,
    stats: stats.status === 'fulfilled' ? stats.value : null,
  };
}
