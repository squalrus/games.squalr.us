import { useCallback, useEffect, useRef, useState } from 'react';
import { MARK_PATHS, PALETTES } from './SqualrusMark.jsx';
import { playSqualrus } from '../lib/arcadeSounds.js';

// The squalrus on the title screen, alive: now and then he blinks, looks around, twitches an ear, or
// wiggles his tail or nose, and clicking him gets one of those and a noise. Everything moves in whole pixels
// of the mark's 16×16 grid, and at rest he's identical to SqualrusMark.

const REST = { eyes: 'ahead', ear: false, tail: 0, nose: 0 };

// Each action is a list of [pose, milliseconds]; he goes back to REST after the last one.
// eyes: where he's looking, or 'shut'. There's no 'left': it would put an eye on the edge of his face.
// tail: which way the top leans. nose: which way it's scrunched.
const ACTIONS = {
  blink: [[{ eyes: 'shut' }, 130], [{}, 140], [{ eyes: 'shut' }, 110]],
  look: [[{ eyes: 'right' }, 750], [{}, 140], [{ eyes: 'up' }, 650]],
  ear: [[{ ear: true }, 90], [{}, 90], [{ ear: true }, 90], [{}, 220], [{ ear: true }, 90]],
  tail: [[{ tail: -1 }, 120], [{}, 90], [{ tail: 1 }, 120], [{}, 90], [{ tail: -1 }, 120], [{}, 90], [{ tail: 1 }, 120]],
  nose: [[{ nose: -1 }, 100], [{}, 70], [{ nose: 1 }, 100], [{}, 70], [{ nose: -1 }, 100], [{}, 70], [{ nose: 1 }, 100]],
};
const EYE_SHIFT = { ahead: '0 0', shut: '0 0', right: '1 0', up: '0 -1' };
const NAMES = Object.keys(ACTIONS);
const TAIL_BEND_ROW = 6;

// Split a mark path into the pixel runs above the tail's bend and those from it down.
function splitAtBend(path) {
  const runs = path.match(/M[^M]+/g);
  const row = (run) => Number(run.match(/^M\d+ (\d+)/)[1]);
  return [
    runs.filter((run) => row(run) < TAIL_BEND_ROW).join(''),
    runs.filter((run) => row(run) >= TAIL_BEND_ROW).join(''),
  ];
}

const [TAIL_TOP, TAIL_BASE] = splitAtBend(MARK_PATHS.tail);
// The only shade above the bend is the curl inside the tail, so it moves with it.
const [SHADE_TOP, SHADE_BASE] = splitAtBend(MARK_PATHS.shade);
const EAR_TIP = 'M5 2h1v1h-1z';
const EAR_TIP_FLICKED = 'M6 3h1v1h-1z';
const BODY = MARK_PATHS.body.replace(EAR_TIP, '');

const colors = PALETTES.dark;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function LiveSqualrus({ className }) {
  const [pose, setPose] = useState(REST);
  const timer = useRef(0);
  const last = useRef(null);

  const act = useCallback((name) => {
    clearTimeout(timer.current);
    last.current = name;
    const frames = ACTIONS[name];
    const show = (i) => {
      if (i < frames.length) {
        setPose({ ...REST, ...frames[i][0] });
        timer.current = setTimeout(show, frames[i][1], i + 1);
        return;
      }
      setPose(REST);
      if (prefersReducedMotion()) return;
      // Blinks are the most common idle, as they would be.
      const next = Math.random() < 0.4 ? 'blink' : NAMES[Math.floor(Math.random() * NAMES.length)];
      timer.current = setTimeout(act, 2500 + Math.random() * 3500, next);
    };
    show(0);
  }, []);

  useEffect(() => {
    if (!prefersReducedMotion()) timer.current = setTimeout(act, 2500, 'blink');
    return () => clearTimeout(timer.current);
  }, [act]);

  const poke = () => {
    const others = NAMES.filter((name) => name !== last.current);
    act(others[Math.floor(Math.random() * others.length)]);
    playSqualrus();
  };

  return (
    <button type="button" tabIndex={-1} aria-hidden="true" className={`squalrus-button ${className}`} onClick={poke}>
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
        <path fill={colors.body} d={BODY + MARK_PATHS.eye + (pose.ear ? EAR_TIP_FLICKED : EAR_TIP)} />
        <path fill={colors.tail} d={TAIL_BASE} />
        <path fill={colors.shade} d={SHADE_BASE} />
        <g transform={`translate(${pose.tail} 0)`}>
          <path fill={colors.tail} d={TAIL_TOP} />
          <path fill={colors.shade} d={SHADE_TOP} />
        </g>
        <path fill={colors.snout} d={MARK_PATHS.snout + MARK_PATHS.nose} />
        <path
          fill={pose.eyes === 'shut' ? colors.shade : colors.eye}
          d={MARK_PATHS.eye}
          transform={`translate(${EYE_SHIFT[pose.eyes]})`}
        />
        <path fill={colors.nose} d={MARK_PATHS.nose} transform={`translate(${pose.nose} 0)`} />
        <path fill={colors.tusk} d={MARK_PATHS.tusk} />
      </svg>
    </button>
  );
}
