import { useEffect, useRef, useState } from 'react';
import { fetchLeaderboard } from './api.js';

// Same rhythm as the live sections: load once, then refresh at most every five
// minutes while the tab is visible.
const REFRESH_MS = 5 * 60 * 1000;

// { status: 'loading' | 'ready' | 'error', rows } for `board`. Each board is
// kept once loaded, so switching back to a tab is instant (and refetches only
// if it's stale). A failed refresh keeps the last good rows, so a blip never
// empties the board.
export function useLeaderboard(board) {
  const [boards, setBoards] = useState({});
  const loadedAt = useRef({});

  useEffect(() => {
    let alive = true;
    let ctrl = null;
    let pending = false;

    async function load() {
      loadedAt.current[board] = Date.now();
      ctrl?.abort();
      ctrl = new AbortController();
      pending = true;
      let rows = null;
      try {
        rows = await fetchLeaderboard(board, ctrl.signal);
      } catch {
        // Handled below.
      }
      if (!alive) return;
      pending = false;
      setBoards((all) => {
        const prev = all[board];
        const next = rows ? { status: 'ready', rows } : prev?.rows ? prev : { status: 'error', rows: null };
        return { ...all, [board]: next };
      });
    }

    const stale = () => Date.now() - (loadedAt.current[board] || 0) >= REFRESH_MS;

    function tick() {
      if (document.visibilityState === 'visible' && stale()) load();
    }

    if (stale()) load();
    const timer = setInterval(tick, 30 * 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      alive = false;
      // Left mid-load (another tab picked): load it again next time it's opened.
      if (pending) delete loadedAt.current[board];
      ctrl?.abort();
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [board]);

  return boards[board] || { status: 'loading', rows: null };
}
