import { useEffect, useState } from 'react';
import { fetchLive } from './api.js';

// Refresh at most this often, and only while the tab is visible.
const REFRESH_MS = 5 * 60 * 1000;

// Each part is { status: 'loading' | 'ready' | 'error', data }. A failed refresh
// keeps the last good data, so a blip never empties the page.
export function useLiveData() {
  const [chogots, setChogots] = useState({ status: 'loading', data: null });
  const [stats, setStats] = useState({ status: 'loading', data: null });

  useEffect(() => {
    let alive = true;
    let ctrl = null;
    let lastLoad = 0;

    const settle = (setter, value) =>
      setter((prev) => (value ? { status: 'ready', data: value } : prev.data ? prev : { status: 'error', data: null }));

    async function load() {
      lastLoad = Date.now();
      ctrl?.abort();
      ctrl = new AbortController();
      let result = { chogots: null, stats: null };
      try {
        result = await fetchLive(ctrl.signal);
      } catch {
        // Both parts failed; handled below.
      }
      if (!alive) return;
      settle(setChogots, result.chogots);
      settle(setStats, result.stats);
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

  return { chogots, stats };
}
