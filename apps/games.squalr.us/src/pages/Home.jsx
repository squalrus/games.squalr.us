import { Link } from 'react-router-dom';
import StarfieldBackground from '../components/StarfieldBackground.jsx';
import PixelBackground from '../components/PixelBackground.jsx';
import SqualrusMark from '../components/SqualrusMark.jsx';
import SporedBackground from '../components/SporedBackground.jsx';
import PhoneFrame from '../components/PhoneFrame.jsx';
import { useSeo } from '../lib/seo.js';

const GAMES = [
  { to: '/#spored', name: 'Spored', platforms: 'Web · Live beta' },
  { to: '/#chogots', name: 'Chogots', platforms: 'Android · Testing' },
  { to: '/#infinity-space', name: 'Infinity Space', platforms: 'Android · Xbox · Steam' },
];

const SPORED_URL = 'https://tryspored.com/';
const SPORED_NEIGHBORHOODS_URL = 'https://app.tryspored.com/neighborhoods';

// Real app screens, copied from the Spored repo (blockwise/apps/marketing/src/screenshots). Members'
// names in them are made up; keep it that way in any retake (blockwise/docs/screenshots/README.md).
const SPORED_SCREENS = [
  { id: 'neighborhood', top: 'header', title: 'Your neighborhood', alt: 'The Phinneywood page in Spored, with counts of businesses, members and check-ins above recent activity' },
  { id: 'check-in', top: 'header', title: 'Check in', alt: 'The check-in screen, listing the closest places with a slider to check in at the first one' },
  { id: 'challenges', title: 'Challenges', alt: 'Challenges in progress, such as a coffee crawl and a bakery tour, with a progress bar for each' },
  { id: 'collection', title: 'Collection', alt: 'A collection of mushroom species, each card naming the place where it was found' },
  { id: 'leaderboard', title: 'Leaderboard', alt: 'The Phinneywood leaderboard, ranking neighbors and places by check-ins' },
];

// Mochi is the original pink chogot; every egg now hatches as one of the other six, at random
// (chogots/docs/systems/SPECIES_SYSTEM.md). Mochi's sheet predates the species naming.
const SPECIES = [
  { id: 'mochi', sheet: 'creature_sprout_stage2', name: 'Mochi', trait: 'the original' },
  { id: 'sprig', name: 'Sprig', trait: 'leaf sprout' },
  { id: 'hopli', name: 'Hopli', trait: 'long ears' },
  { id: 'floof', name: 'Floof', trait: 'fur tuft' },
  { id: 'dotti', name: 'Dotti', trait: 'antenna and spots' },
  { id: 'flit', name: 'Flit', trait: 'wings' },
  { id: 'tabbo', name: 'Tabbo', trait: 'cat ears and stripes' },
];

// Open testing on Google Play. On Android the store listing opens the Play app and offers the
// test build directly; elsewhere the web opt-in page lets people join with their Google account.
const CHOGOTS_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.SqualrusGames.Chogots';
const CHOGOTS_TESTING_URL = 'https://play.google.com/apps/testing/com.SqualrusGames.Chogots';

const isAndroid = typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent);

export default function Home() {
  useSeo({
    title: 'Squalrus Games',
    description: 'Squalrus Games makes small, focused games: Spored, a neighborhood check-in game; Chogots, a pixel-art creature-care game for Android; and Infinity Space, a top-down survival space shooter.',
    path: '/',
  });

  return (
    <div className="panels">
      <section className="panel panel--brand dots" aria-label="Intro">
        <div className="glow" aria-hidden="true"></div>

        <div className="hud" aria-hidden="true">
          <span><b>1UP</b> 000000</span>
          <span><b>Hi-score</b> 0133742</span>
          <span className="hud-credit"><b>Credit</b> 02</span>
        </div>

        <div className="panel-content">
          <SqualrusMark size={176} className="hero-mark" />

          <h1 className="hero-title">Squalrus</h1>
          <div className="hero-sub" aria-hidden="true">
            <span className="rule"></span>
            <span className="hero-games">Games</span>
            <span className="rule"></span>
          </div>

          <p className="hero-tagline">Small, focused games.</p>
          <p className="subhead">We make small games and finish them. Pick one below to see what we're working on.</p>

          <div className="select-frame px">
            <nav className="select-menu px" aria-label="Games">
              <div className="select-title">— Select game —</div>
              {GAMES.map(({ to, name, platforms }) => (
                <Link key={to} to={to} className="select-item">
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
        <div className="scan" aria-hidden="true"></div>
      </section>

      <section className="panel panel--spored" id="spored">
        <SporedBackground />
        <div className="game-tag px">Game 01</div>

        <div className="panel-content">
          <div className="kicker">Neighborhood check-in game · Web</div>

          <h2 className="headline headline--icon">
            <img src="/spored/icon.svg" alt="" className="headline-icon" width="80" height="80" />
            Spored
          </h2>

          <p className="tagline">Your neighborhood is a network. Grow it.</p>

          <p className="subhead">
            Exploring your neighborhood, as a game. Check in at local cafés, shops and parks to earn
            points and badges, and collect the mushroom that grows at each one. Then take on
            challenges and climb the leaderboard with your neighbors.
          </p>

          {/* Focusable so the row can be scrolled by keyboard where it overflows. */}
          <div className="screens" role="region" aria-label="Spored screenshots" tabIndex={0}>
            <ul className="screens-row">
              {SPORED_SCREENS.map(({ id, title, alt, top }) => (
                <li key={id} className="screen">
                  <PhoneFrame src={`/spored/${id}.webp`} alt={alt} top={top} />
                  <span className="screen-title">{title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cta-row">
            <a className="px-btn px" href={SPORED_NEIGHBORHOODS_URL} target="_blank" rel="noopener noreferrer">
              Find Your Neighborhood
            </a>
            <a className="px-btn px-btn--outline px" href={SPORED_URL} target="_blank" rel="noopener noreferrer">
              <span className="px">Visit tryspored.com</span>
            </a>
          </div>

          <p className="cta-note">
            Plays in your browser, and you can add it to your phone's home screen. Browse without an
            account; sign up free to check in.
          </p>

          <div className="stats">
            <div className="stat">
              <div className="stat-value">12</div>
              <div className="stat-label">Seattle neighborhoods</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value">Free</div>
              <div className="stat-label">To play</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value">Web</div>
              <div className="stat-label">Live beta</div>
            </div>
          </div>
        </div>
      </section>

      <section className="panel panel--chogots" id="chogots">
        <PixelBackground />
        <div className="game-tag px">Game 02</div>

        <div className="panel-content">
          <div className="kicker">Pixel-art creature care · Android</div>

          <h2 className="headline headline--icon">
            <img src="/press/chogots-app-icon.png" alt="" className="headline-icon px" width="80" height="80" />
            Chogots
          </h2>

          <p className="tagline">It's probably fine.</p>

          <p className="subhead">
            A pocket creature-care game with a deadpan sense of humor. Hatch an egg, find out which
            species you got, then feed it, pet it, clean up after it and furnish its room.
            Gem Match pays for all of it. Check back later — it'll still be there, mostly fine.
          </p>

          <ul className="species" aria-label="The chogot species">
            {SPECIES.map(({ id, sheet, name, trait }, i) => (
              <li key={id} className="species-item">
                <span
                  className="species-sprite"
                  style={{ backgroundImage: `url(/chogots/${sheet || `creature_${id}_stage2`}.png)`, animationDelay: `${i * -0.37}s` }}
                  role="img"
                  aria-label={`${name}, ${trait}`}
                ></span>
                <span className="species-name">{name}</span>
              </li>
            ))}
          </ul>

          <div className="cta-row">
            <a
              className="px-btn px"
              href={isAndroid ? CHOGOTS_PLAY_URL : CHOGOTS_TESTING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isAndroid ? 'Get it on Google Play' : 'Join the Test'}
            </a>
            <a
              className="px-btn px-btn--outline px"
              href={isAndroid ? CHOGOTS_TESTING_URL : CHOGOTS_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="px">{isAndroid ? 'Join on the Web' : 'View on Google Play'}</span>
            </a>
          </div>

          <p className="cta-note">
            {isAndroid
              ? 'Open testing on Android. Install it from Google Play — anyone can join.'
              : 'Open testing on Android. Join with your Google account, then install it on your phone.'}
          </p>

          <div className="stats">
            <div className="stat">
              <div className="stat-value">7</div>
              <div className="stat-label">Chogot species</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value">3</div>
              <div className="stat-label">Gem Match modes</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value">Android</div>
              <div className="stat-label">Open testing</div>
            </div>
          </div>
        </div>
      </section>

      <section className="panel panel--infinity-space" id="infinity-space">
        <StarfieldBackground />
        <div className="game-tag px">Game 03</div>

        <div className="panel-content">
          <div className="kicker">Procedurally generated · Top-down · Survival shooter</div>

          <h2 className="headline">Infinity Space</h2>

          <p className="tagline">Worlds that never end.</p>

          <p className="subhead">
            A top-down survival space shooter coming to Android, Xbox, and Steam (all TBD). Fight
            through procedurally generated sectors, scavenge ship parts to stay fueled and armed,
            and push as deep as you can before the next sector ends you.
          </p>

          <div className="cta-row">
            <div className="px-btn px">Coming Soon</div>
          </div>

          <div className="stats">
            <div className="stat">
              <div className="stat-value">∞</div>
              <div className="stat-label">Procedural sectors</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value">2D</div>
              <div className="stat-label">Top-down survival</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value">TBD</div>
              <div className="stat-label">Android · Xbox · Steam</div>
            </div>
          </div>
        </div>

        <div className="hint drag-hint">
          <span aria-hidden="true">✥</span>
          <span>Drag to explore</span>
        </div>
      </section>
    </div>
  );
}
