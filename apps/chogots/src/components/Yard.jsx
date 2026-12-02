import { useEffect, useMemo, useRef, useState } from 'react';
import { startYard } from '../lib/yard.js';
import { SHOWCASE_LIMIT } from '../lib/api.js';
import { speciesInfo, stageName, SPECIES } from '../lib/species.js';
import { formatCount, isNight, plural } from '../lib/format.js';

function caption(status, total, shown) {
  if (status === 'loading') return { main: 'Checking who’s out…' };
  if (status === 'error') return { main: 'Couldn’t reach the yard just now.', sub: 'The chogots are probably fine. Try again in a bit.' };
  if (total === 0) return { main: 'Nobody’s out right now.', sub: 'It’s probably fine. Hatch one and it’ll wander in here.' };
  const totalText = total === null ? `${SHOWCASE_LIMIT}+` : formatCount(total);
  return {
    main: `${totalText} ${plural(total, 'chogot is', 'chogots are')} out right now.`,
    sub: total === null || shown < total ? `Showing ${shown} at random.` : null,
  };
}

// Screen-reader summary of who's in the yard, by species.
function summary(list) {
  const counts = new Map();
  list.forEach((c) => {
    const name = speciesInfo(c.species).name;
    counts.set(name, (counts.get(name) || 0) + 1);
  });
  return SPECIES.filter((s) => counts.has(s.name)).map((s) => `${counts.get(s.name)} ${s.name}`).join(', ');
}

export default function Yard({ chogots, stats }) {
  const yardRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const hoverRef = useRef(null);
  const [night] = useState(isNight);
  const [shown, setShown] = useState(0);
  const [tip, setTip] = useState(null);

  useEffect(() => {
    const engine = startYard(canvasRef.current, { night, onSample: setShown });
    engineRef.current = engine;
    return () => engine.destroy();
  }, [night]);

  const list = chogots.data;
  useEffect(() => {
    engineRef.current?.setChogots(list || []);
    hoverRef.current = null;
    setTip(null);
  }, [list]);

  // Total from the stats call when we have it; otherwise what the sample says (unknown past the limit).
  let total = null;
  if (stats.data?.active_chogots != null) total = Math.max(stats.data.active_chogots, list?.length || 0);
  else if (list && list.length < SHOWCASE_LIMIT) total = list.length;
  const status = chogots.status === 'ready' && list ? 'ready' : chogots.status;
  const cap = caption(status, status === 'ready' ? total : 0, shown);
  const empty = status !== 'ready' || !list?.length;
  const who = useMemo(() => (list?.length ? summary(list) : ''), [list]);

  function point(ev) {
    const engine = engineRef.current;
    if (!engine) return;
    const rect = yardRef.current.getBoundingClientRect();
    const hit = engine.hitTest(ev.clientX - rect.left, ev.clientY - rect.top);
    if (hit === hoverRef.current) return;
    hoverRef.current = hit;
    const at = engine.setHover(hit);
    setTip(hit ? { x: Math.max(70, Math.min(rect.width - 70, at.x)), y: at.y, data: hit.data } : null);
  }

  function leave() {
    hoverRef.current = null;
    engineRef.current?.setHover(null);
    setTip(null);
  }

  return (
    <div className="yard-wrap">
      <p className="yard-caption" aria-live="polite">
        <span className="yard-caption-main">{cap.main}</span>
        {cap.sub && <span className="yard-caption-sub"> {cap.sub}</span>}
      </p>

      <div
        ref={yardRef}
        className={`yard${night ? ' yard--night' : ''}`}
        onPointerMove={point}
        onPointerDown={point}
        onPointerLeave={leave}
      >
        <canvas ref={canvasRef} className="yard-canvas" aria-hidden="true"></canvas>
        {empty && (
          <img className={`yard-egg${status === 'loading' ? ' yard-egg--wobble' : ''}`} src="/chogots/creature_egg.png" alt="" />
        )}
        {tip && (
          <div className="yard-tip" style={{ left: tip.x, top: tip.y }} role="status">
            <b>{speciesInfo(tip.data.species).name}</b>
            <span>
              {stageName(tip.data.lifeStage)}
              {tip.data.level != null && <> · LV {tip.data.level}</>}
              {tip.data.ageDays != null && <> · Day {tip.data.ageDays}</>}
            </span>
          </div>
        )}
        {who && <p className="sr-only">In the yard: {who}.</p>}
      </div>
    </div>
  );
}
