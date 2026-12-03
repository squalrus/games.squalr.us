import PixelBackground from '../components/PixelBackground.jsx';
import PlayButtons from '../components/PlayButtons.jsx';
import Yard from '../components/Yard.jsx';
import Stats from '../components/Stats.jsx';
import Sprite from '../components/Sprite.jsx';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import { Link } from 'react-router-dom';
import { SPECIES } from '../lib/species.js';
import { useLiveData } from '../lib/useLiveData.js';
import { useSeo } from '../lib/seo.js';

const FEATURES = [
  {
    icon: { name: 'egg_idle_a', w: 16, h: 21, scale: 3 },
    title: 'Hatch an egg',
    body: 'Tap it until it hatches. What comes out is one of seven species, picked at random, and every egg looks the same. Name it whatever you want.',
  },
  {
    icon: { name: 'item_apple', scale: 3 },
    title: 'Keep it going',
    body: 'Five needs: food, joy, rest, hygiene and love. Feed it, pet it, bathe it, toss it a toy, clean up after it. It has favorite foods, and some it won’t touch. Sometimes it gets sick. There’s medicine.',
  },
  {
    icon: { name: 'gem_drop', w: 32, scale: 2 },
    title: 'Two minigames',
    body: 'Gem Match and Gem Breaker pay for all of it. Each has Easy, Hard and Endless, and daily and weekly challenges hand out bonus XP.',
  },
  {
    // The fish tank's four frames (row 3 of the interactive furnishings sheet): the fish swim.
    icon: { name: 'furnishings_interactive', w: 32, scale: 2, cols: 8, rows: 5, row: 3, className: 'sprite--fishtank' },
    title: 'A room of its own',
    body: 'Level-ups drop loot and the occasional blue coin. Spend those on furniture, wall and floor patterns, and skills. It actually sits on the furniture.',
  },
  {
    icon: { name: 'furnishing_small_bed', w: 32, scale: 2 },
    title: 'Leave it be',
    body: 'Close the app and it carries on without you. A notification nudges you if a need is about to run out. When you come back, it has something to say about it.',
  },
];

export default function Home() {
  useSeo({
    title: 'Chogots — It’s probably fine.',
    description: 'Chogots is a pixel-art creature-care game for Android with a deadpan sense of humor. See every chogot being looked after right now, and what they’ve all been up to.',
    path: '/',
  });
  const { chogots, stats } = useLiveData();

  return (
    <>
      <section className="hero">
        <PixelBackground />
        <div className="hero-inner">
          <div className="kicker">Pixel-art creature care · Android</div>
          <h1 className="title">Chogots</h1>
          <p className="tagline">It’s probably fine.</p>
          <p className="lede">
            A pocket creature-care game with a deadpan sense of humor. Hatch an egg, find out which species
            you got, then feed it, pet it, clean up after it and furnish its room. Check back later. It’ll still
            be there, mostly fine.
          </p>
          <PlayButtons />
        </div>
      </section>

      <section className="section section--live" id="live" aria-labelledby="live-title">
        <div className="section-head">
          <h2 id="live-title">Out and about</h2>
        </div>
        <ErrorBoundary>
          <Yard chogots={chogots} stats={stats} />
        </ErrorBoundary>
        <p className="fine-print section-foot">
          Every chogot played in the last two weeks, live from the game. Point at one to see who it is: species,
          stage, level and age. Never names. <Link to="/privacy">Privacy</Link>
          <Link to="/leaderboard" className="live-link">Who’s highest? See the leaderboard ›</Link>
        </p>
      </section>

      {stats.status !== 'error' && (
        <ErrorBoundary>
          <section className="section section--totals" id="totals" aria-labelledby="totals-title">
            <div className="section-head">
              <h2 id="totals-title">Since launch</h2>
              <p className="section-sub">Everything every chogot has been up to, added up.</p>
            </div>
            <Stats stats={stats} />
            <p className="fine-print">
              <Link to="/leaderboard" className="live-link">The top chogots, by name: see the leaderboard ›</Link>
            </p>
          </section>
        </ErrorBoundary>
      )}

      <section className="section section--game" id="game" aria-labelledby="game-title">
        <div className="section-head">
          <h2 id="game-title">The game</h2>
          <p className="section-sub">
            Tamagotchi-adjacent, but dry about it. Status lines read flat and mildly funny, not cute or urgent.
          </p>
        </div>

        <ul className="species" aria-label="The seven chogot species">
          {SPECIES.map(({ key, name, trait }, i) => (
            <li key={key} className="species-item">
              <span
                className="species-sprite"
                style={{ backgroundImage: `url(/chogots/${key === 'mochi' ? 'creature_sprout_stage2' : `creature_${key}_stage2`}.png)`, animationDelay: `${i * -0.37}s` }}
                role="img"
                aria-label={`${name}, ${trait}`}
              ></span>
              <span className="species-name">{name}</span>
            </li>
          ))}
        </ul>

        <ul className="features">
          {FEATURES.map((f) => (
            <li key={f.title} className="feature">
              <span className="feature-icon"><Sprite {...f.icon} /></span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--get" id="get" aria-labelledby="get-title">
        <h2 id="get-title">Hatch one.</h2>
        <p className="section-sub">No ads. No purchases. Just a chogot, and whatever you make of it.</p>
        <PlayButtons dark />
      </section>
    </>
  );
}
