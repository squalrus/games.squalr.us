import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import LiveSqualrus from './LiveSqualrus.jsx';
import { playCoin, playMove, playSelect } from '../lib/arcadeSounds.js';

const GAMES = [
  { to: '/#spored', name: 'Spored', platforms: 'Web · Live beta' },
  { to: '/#chogots', name: 'Chogots', platforms: 'Android · Testing' },
  { to: '/#infinity-space', name: 'Infinity Space', platforms: 'Android · Xbox · Steam' },
  { to: '/#num-decode', name: 'Num Decode', platforms: 'Web · Bonus stage' },
];

const MAX_CREDITS = 99;

// Neon letters: each stutters once every 36–65 seconds, spread out so it's one letter every few
// seconds and never the whole word. `seed` keeps two words from sharing the same timings.
function FlickerText({ text, seed = 0 }) {
  return [...text].map((letter, i) => {
    const n = i + seed;
    const seconds = 36 + ((n * 37) % 30);
    const style = { animationDuration: `${seconds}s`, animationDelay: `${(-((n * 0.618) % 1) * seconds).toFixed(2)}s` };
    return <span key={i} className="flicker" style={style} aria-hidden="true">{letter}</span>;
  });
}

// The homepage's arcade title screen: HUD, logo and game menu behind a CRT effect.
export default function TitleScreen() {
  const [selected, setSelected] = useState(0);
  const [credits, setCredits] = useState(2);
  const panelRef = useRef(null);
  const itemRefs = useRef([]);

  // Up/down move through the menu and Enter picks a game, but only while the title screen is what
  // you're looking at. Further down the page, or with focus elsewhere, the keys keep their usual jobs.
  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const panel = panelRef.current;
      const focused = document.activeElement;
      const nothingFocused = !focused || focused === document.body;
      if (window.scrollY > panel.offsetHeight / 2 || !(nothingFocused || panel.contains(focused))) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const step = e.key === 'ArrowDown' ? 1 : -1;
        itemRefs.current[(selected + step + GAMES.length) % GAMES.length].focus({ preventScroll: true });
      } else if (e.key === 'Enter' && nothingFocused) {
        itemRefs.current[selected].click();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const moveTo = (i) => {
    if (i === selected) return;
    setSelected(i);
    playMove();
  };

  const insertCoin = () => {
    setCredits((c) => Math.min(c + 1, MAX_CREDITS));
    playCoin();
  };

  return (
    <section ref={panelRef} className="panel panel--brand dots" aria-label="Intro">
      <div className="glow" aria-hidden="true"></div>

      <div className="hud" aria-hidden="true">
        <span><b>1UP</b> 000000</span>
        <span><b>Hi-score</b> 0133742</span>
        {/* Easter egg: insert a coin. Kept out of the tab order, like the rest of this decoration. */}
        <button type="button" tabIndex={-1} className="hud-credit" onClick={insertCoin}>
          <b>Credit</b> {String(credits).padStart(2, '0')}
        </button>
      </div>

      <div className="panel-content">
        <LiveSqualrus className="hero-mark" />

        <h1 className="hero-title" aria-label="Squalrus"><FlickerText text="Squalrus" /></h1>
        <div className="hero-sub" aria-hidden="true">
          <span className="rule"></span>
          <span className="hero-games"><FlickerText text="Games" seed={8} /></span>
          <span className="rule"></span>
        </div>

        <p className="hero-tagline">Small games, taken too far.</p>
        <p className="subhead">We make small games, then keep adding things nobody asked for, just because they make us happy. Pick one below.</p>

        <div className="select-frame px">
          <nav className="select-menu px" aria-label="Games">
            <div className="select-title">— Select game —</div>
            {GAMES.map(({ to, name, platforms }, i) => (
              <Link
                key={to}
                to={to}
                ref={(el) => { itemRefs.current[i] = el; }}
                className={`select-item${i === selected ? ' selected' : ''}`}
                onMouseEnter={() => moveTo(i)}
                onFocus={() => moveTo(i)}
                onClick={playSelect}
              >
                <span className="select-name">
                  <span className="cursor blink" aria-hidden="true">▶</span>{name}
                </span>
                <span className="select-platforms">{platforms}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <Link to="/#spored" className="press-start blink">▼ Press start ▼</Link>
      <div className="crt" aria-hidden="true"><i></i></div>
    </section>
  );
}
