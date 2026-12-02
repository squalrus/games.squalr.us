// Preview the live sections without the backend, in dev or on any deploy:
//   ?mock          48 active chogots, totals to match
//   ?mock=300      that many (more than the yard holds, so it samples)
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
