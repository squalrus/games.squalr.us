// Preview the live sections and the leaderboard without the backend, in dev or on any deploy:
//   ?mock          48 active chogots, totals to match, and 48 leaderboard players
//                  (each board tab ranks the same players; some haven't played a gem game)
//   ?mock=300      that many (more than the yard holds, so it samples; the leaderboard stops at 100)
//   ?mock=0        nobody playing: the empty states
//   ?mock=error    the backend is down: the fallbacks
//   ?mock=loading  stuck loading

export function mockParam() {
  if (typeof window === 'undefined') return null;
  const p = new URLSearchParams(window.location.search);
  if (!p.has('mock')) return null;
  const v = p.get('mock');
  if (v === 'error' || v === 'loading') return { mode: v };
  const n = v === '' ? 48 : Math.max(0, Math.min(5000, parseInt(v, 10) || 0));
  return { mode: 'data', count: n };
}

function rnd(n) { return Math.floor(Math.random() * n); }

// Names that test the page: blank, markup (must show as text), very long,
// accents, emoji, and a right-to-left override (must not flip the row).
const NAMES = [
  'PIP', 'MOCHI', 'BEANS', 'SPROUT', 'GUS', 'NOODLE', 'TOAST', 'BISCUIT', 'MOSS', 'PICKLE', 'ZOË', 'KIWI',
  '', '<b>BOLD</b>', 'MR WIGGLESWORTH THE THIRD OF HOPLINGTON', 'DOT 🐸', '‮SPIL', 'O’MALLEY', 'X', 'LUMPY',
];

export function mockLive({ mode, count }) {
  if (mode === 'loading') return new Promise(() => {});
  if (mode === 'error') return new Promise((_, reject) => setTimeout(() => reject(new Error('mock error')), 600));

  const shown = Math.min(count, 200);
  const chogots = Array.from({ length: shown }, () => {
    const hatchling = Math.random() < 0.3;
    const ageDays = hatchling ? 1 + rnd(3) : 3 + rnd(40);
    return {
      species: rnd(8) === 7 ? 9 : rnd(7), // the odd unknown species, to exercise the fallback
      lifeStage: hatchling ? 2 : 0,
      level: hatchling ? 1 + rnd(4) : 4 + rnd(20),
      ageDays,
      // About a quarter are on the leaderboard, so they're named in the yard.
      name: Math.random() < 0.25 ? NAMES[rnd(NAMES.length)] || null : null,
    };
  });
  const k = count;
  const stats = {
    updatedAt: new Date().toISOString(),
    active_chogots: count,
    chogots_hatched: Math.round(k * 1.5),
    coins_collected: k * 1450 + rnd(900),
    minigames_played: k * 31 + rnd(30),
    foods_eaten: k * 22 + rnd(20),
    messes_made: k * 9 + 7,
    messes_cleaned: k * 8 + 2,
    pets: k * 54 + rnd(50),
    toy_plays: k * 4 + rnd(5),
    baths: k * 2 + rnd(3),
  };
  return new Promise((resolve) => setTimeout(() => resolve({ chogots, stats }), 400));
}

// What each board ranks by (k1, then k2) and who it lists, like get_leaderboard's p_board.
const BOARD_KEYS = {
  level: { k: (r) => [r.level, r.life_score], keep: () => true },
  challenges: { k: (r) => [r.challenges_completed, r.level], keep: (r) => r.challenges_completed > 0 },
  gem_match: { k: (r) => [r.gem_match_best_round, r.gem_match_wins], keep: (r) => r.gem_match_best_round > 0 || r.gem_match_wins > 0 },
  gem_breaker: { k: (r) => [r.gem_breaker_best_wall, r.gem_breaker_wins], keep: (r) => r.gem_breaker_best_wall > 0 || r.gem_breaker_wins > 0 },
};

// The same players every time a tab is opened, so switching tabs compares like with like.
let mockPlayers = null;

export function mockLeaderboard({ mode, count }, board = 'level') {
  if (mode === 'loading') return new Promise(() => {});
  if (mode === 'error') return new Promise((_, reject) => setTimeout(() => reject(new Error('mock error')), 600));

  if (!mockPlayers || mockPlayers.length !== Math.min(count, 100)) mockPlayers = makePlayers(count);
  const { k, keep } = BOARD_KEYS[board] || BOARD_KEYS.level;
  // Ranked like the server: k1, then k2; ties share a rank (1, 2, 2, 4).
  const rows = mockPlayers.filter(keep).map((r) => ({ ...r }));
  rows.sort((a, b) => k(b)[0] - k(a)[0] || k(b)[1] - k(a)[1]);
  rows.forEach((row, i) => {
    const prev = rows[i - 1];
    const same = prev && k(prev)[0] === k(row)[0] && k(prev)[1] === k(row)[1];
    row.rank = same ? prev.rank : i + 1;
  });
  return new Promise((resolve) => setTimeout(() => resolve(rows), 400));
}

function makePlayers(count) {
  return Array.from({ length: Math.min(count, 100) }, (_, i) => {
    const r = Math.random();
    const lifeStage = r < 0.15 ? 2 : r < 0.25 ? 3 : 0; // some hatchlings, some passed
    const level = lifeStage === 2 ? 1 + rnd(4) : 4 + rnd(16);
    const pastLives = rnd(3);
    return {
      name: NAMES[i % NAMES.length],
      species: rnd(10) === 9 ? 9 : rnd(7), // the odd unknown species, drawn as Mochi
      life_stage: lifeStage,
      level,
      age_days: lifeStage === 2 ? 1 + rnd(3) : level * 2 + rnd(10),
      // Coarse scores, so equal levels sometimes tie and share a rank.
      life_score: rnd(4) * 10 + 55 + (rnd(2) ? 0.5 : 0),
      coins_collected: level * 900 + pastLives * 12000 + rnd(800),
      minigames_played: level * 3 + pastLives * 40 + rnd(10),
      // Some have never done a challenge; plenty haven't touched one gem game or the other.
      challenges_completed: rnd(6) === 0 ? 0 : level * 2 + pastLives * 25 + rnd(5),
      // Coarse, so ties happen.
      gem_match_best_round: rnd(3) === 0 ? 0 : 1 + rnd(12),
      gem_match_wins: rnd(4) === 0 ? 0 : rnd(5) * 4,
      gem_match_matches: 40 + rnd(3000),
      gem_breaker_best_wall: rnd(2) === 0 ? 0 : 1 + rnd(9),
      gem_breaker_wins: rnd(3) === 0 ? 0 : rnd(4) * 3,
      gem_breaker_bricks: 20 + rnd(5000),
    };
  });
}
