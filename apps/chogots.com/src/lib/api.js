// Live data from the Chogots backend (Supabase). The site can't read any table:
// it only calls three read-only Postgres functions with the public publishable key.
// Send the key as `apikey` only; it isn't a JWT, so it never goes in Authorization.

import { mockParam, mockLive, mockLeaderboard } from './mock.js';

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

// Longest name drawn. The game limits names, but this doesn't rely on it.
const NAME_MAX = 40;

// Player-written names stay plain strings: they're only ever rendered as
// React text or canvas text, never as HTML.
const cleanName = (v) => Array.from(typeof v === 'string' ? v.trim() : '').slice(0, NAME_MAX).join('');

// Keep only well-formed rows, so odd data can't break the page. `name` is
// set only for chogots whose players are on the leaderboard; else null.
function cleanChogots(rows) {
  if (!Array.isArray(rows)) throw new Error('showcase: not an array');
  return rows
    .map((r) => ({
      species: int(r?.species),
      lifeStage: int(r?.life_stage),
      level: int(r?.level),
      ageDays: int(r?.age_days),
      name: cleanName(r?.name) || null,
    }))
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

// How many leaderboard rows to ask for, per board (the function allows up to 500).
export const LEADERBOARD_LIMIT = 100;

const count = (v) => Math.max(0, int(v) ?? 0);

// Leaderboard rows, in the server's order.
function cleanLeaderboard(rows) {
  if (!Array.isArray(rows)) throw new Error('leaderboard: not an array');
  return rows
    .filter((r) => r && typeof r === 'object')
    .map((r, i) => {
      const score = Number(r.life_score);
      return {
        rank: int(r.rank) ?? i + 1,
        name: cleanName(r.name),
        species: int(r.species) ?? 0,
        lifeStage: int(r.life_stage),
        level: int(r.level),
        ageDays: int(r.age_days),
        care: Number.isFinite(score) ? Math.round(score) : null,
        coins: count(r.coins_collected),
        minigames: count(r.minigames_played),
        challenges: count(r.challenges_completed),
        gemMatchBest: count(r.gem_match_best_round),
        gemMatchWins: count(r.gem_match_wins),
        gemMatchMatches: count(r.gem_match_matches),
        gemBreakerBest: count(r.gem_breaker_best_wall),
        gemBreakerWins: count(r.gem_breaker_wins),
        gemBreakerBricks: count(r.gem_breaker_bricks),
      };
    });
}

// The leaderboard's tabs: what get_leaderboard's p_board ranks by. The first is the default.
export const BOARDS = ['level', 'challenges', 'gem_match', 'gem_breaker'];

export async function fetchLeaderboard(board, signal) {
  const mock = mockParam();
  const rows = mock
    ? await mockLeaderboard(mock, board)
    // The default board sends no p_board, so it also works against the older one-argument function.
    : await rpc('get_leaderboard', board === BOARDS[0] ? { p_limit: LEADERBOARD_LIMIT } : { p_limit: LEADERBOARD_LIMIT, p_board: board }, signal);
  return cleanLeaderboard(rows);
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
