import { useEffect, useState } from 'react';
import { fetchLeaderboard } from './api.js';

// Same rhythm as the live sections: load once, then refresh at most every five
// minutes while the tab is visible.
const REFRESH_MS = 5 * 60 * 1000;

// { status: 'loading' | 'ready' | 'error', rows }. A failed refresh keeps the
// last good rows, so a blip never empties the board.
export function useLeaderboard() {
  const [board, setBoard] = useState({ status: 'loading', rows: null });

  useEffect(() => {
    let alive = true;
    let ctrl = null;
    let lastLoad = 0;

    async function load() {
      lastLoad = Date.now();
      ctrl?.abort();
      ctrl = new AbortController();
      let rows = null;
      try {
        rows = await fetchLeaderboard(ctrl.signal);
      } catch {
        // Handled below.
      }
      if (!alive) return;
      setBoard((prev) => (rows ? { status: 'ready', rows } : prev.rows ? prev : { status: 'error', rows: null }));
    }

    function tick() {
      if (document.visibilityState === 'visible' && Date.now() - lastLoad >= REFRESH_MS) load();
    }

    load();
    const timer = setInterval(tick, 30 * 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      alive = false;
      ctrl?.abort();
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  return board;
}
