const full = new Intl.NumberFormat('en-US');
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });

// 12,345 up to a million, then 1.2M.
export function formatCount(n) {
  if (n === null || n === undefined) return '—';
  return n >= 1e6 ? compact.format(n) : full.format(n);
}

export function plural(n, one, many) {
  return n === 1 ? one : many;
}

// Game's day/night: Day from 7am to 7pm, local time.
export function isNight(date = new Date()) {
  const hr = date.getHours();
  return hr < 7 || hr >= 19;
}
