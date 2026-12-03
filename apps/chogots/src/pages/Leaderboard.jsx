import { Link } from 'react-router-dom';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import Sprite from '../components/Sprite.jsx';
import { LEADERBOARD_LIMIT } from '../lib/api.js';
import { useLeaderboard } from '../lib/useLeaderboard.js';
import { isPassed, sheetFor, speciesInfo, stageName } from '../lib/species.js';
import { formatCount, plural } from '../lib/format.js';
import { useSeo } from '../lib/seo.js';

const num = (n) => (n === null || n === undefined ? '—' : formatCount(n));

// The species sprite, as the showcase draws it: frame 0 of the sheet, idling.
// A passed chogot shows its grown-up sprite, greyed and still.
function ChogotSprite({ species, lifeStage, delay }) {
  const passed = isPassed(lifeStage);
  const sheet = sheetFor(species, lifeStage);
  return (
    <span className="board-sprite-box" aria-hidden="true">
      <span
        className={`species-sprite board-sprite${passed ? ' board-sprite--passed' : ''}`}
        style={{ '--cell': `${sheet.frame * 3}px`, backgroundImage: `url(${sheet.src})`, animationDelay: `${delay}s` }}
      ></span>
    </span>
  );
}

function Row({ row, index }) {
  const passed = isPassed(row.lifeStage);
  const species = speciesInfo(row.species).name;
  const medal = row.rank <= 3 ? ` board-rank--${row.rank}` : '';
  return (
    <tr className={passed ? 'board-row--passed' : undefined}>
      <td className={`board-rank${medal}`}>
        <span>{row.rank}</span>
      </td>
      <th scope="row" className="board-chogot">
        <div className="board-chogot-inner">
          <ChogotSprite species={row.species} lifeStage={row.lifeStage} delay={(index * -0.37) % 2.5} />
          <span className="board-who">
            {/* Player-written: rendered as text only, isolated so it can't reorder the row. */}
            {row.name
              ? <bdi className="board-name" title={row.name}>{row.name}</bdi>
              : <span className="board-name board-name--none">unnamed</span>}
            <span className="board-kind">
              {species} · {passed ? <span className="board-passed">passed</span> : stageName(row.lifeStage).toLowerCase()}
            </span>
          </span>
        </div>
      </th>
      <td className="board-stat" data-label="Level">LV {num(row.level)}</td>
      <td className="board-stat" data-label="Age">
        {row.ageDays === null ? '—' : `${formatCount(row.ageDays)} ${plural(row.ageDays, 'day', 'days')}`}
      </td>
      <td className="board-stat" data-label="Care">{num(row.care)}</td>
      {/* Phones only: heads the player's totals once the row becomes a card. */}
      <td className="board-player-label" aria-hidden="true">Its player, every chogot</td>
      <td className="board-stat board-stat--player" data-label="Coins">{num(row.coins)}</td>
      <td className="board-stat board-stat--player" data-label="Minigames">{num(row.minigames)}</td>
      <td className="board-stat board-stat--player" data-label="Challenges">{num(row.challenges)}</td>
    </tr>
  );
}

function State({ egg, title, children }) {
  return (
    <div className="board-state" role="status">
      <span className={`yard-egg board-egg${egg === 'wobble' ? ' yard-egg--wobble' : ''}`} aria-hidden="true"></span>
      <p className="board-state-title">{title}</p>
      {children && <p className="board-state-sub">{children}</p>}
    </div>
  );
}

function Board() {
  const { status, rows } = useLeaderboard();

  if (status === 'loading') return <State egg="wobble" title="Checking the standings…" />;
  if (status === 'error') {
    return (
      <State title="Couldn’t load the leaderboard just now.">
        The chogots are probably fine. Try again in a bit.
      </State>
    );
  }
  if (!rows.length) {
    return (
      <State title="Nobody’s on it yet.">
        Be the first: turn on <strong>Leaderboard</strong> in the app’s Settings.
      </State>
    );
  }

  return (
    <>
      <div className="board-wrap">
        <table className="board">
          <caption className="sr-only">
            Chogots ranked by level, then care score. Coins, minigames and challenges are the player’s totals
            across every chogot they’ve raised.
          </caption>
          <thead>
            <tr className="board-groups">
              <td></td>
              <th scope="colgroup" colSpan={4}>The chogot</th>
              <th scope="colgroup" colSpan={3} className="board-stat--player">Its player, every chogot</th>
            </tr>
            <tr>
              <th scope="col" className="board-rank">#</th>
              <th scope="col">Name</th>
              <th scope="col" className="board-stat">Level</th>
              <th scope="col" className="board-stat">Age</th>
              <th scope="col" className="board-stat">Care</th>
              <th scope="col" className="board-stat board-stat--player">Coins</th>
              <th scope="col" className="board-stat board-stat--player">Minigames</th>
              <th scope="col" className="board-stat board-stat--player">Challenges</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => <Row key={i} row={row} index={i} />)}
          </tbody>
        </table>
      </div>
      <p className="fine-print">
        Ranked by level, then care score; ties share a place. Coins, minigames and challenges count every chogot
        the player has raised.
        {rows.length >= LEADERBOARD_LIMIT && ` Showing the top ${LEADERBOARD_LIMIT}.`}
      </p>
    </>
  );
}

export default function Leaderboard() {
  useSeo({
    title: 'Leaderboard — Chogots',
    description: 'The highest-level chogots, from players who chose to show theirs off: level, age, care score, and their player’s coins, minigames and challenges.',
    path: '/leaderboard',
  });

  return (
    <section className="section board-page" aria-labelledby="board-title">
      <div className="section-head">
        <h1 id="board-title">Leaderboard</h1>
        <p className="section-sub">
          The highest-level chogots, from players who chose to show theirs off. Updated every few minutes.
        </p>
      </div>

      <div className="board-join">
        <span className="board-join-icon"><Sprite name="item_gem" w={8} scale={5} /></span>
        <p>
          <strong>Want yours up here?</strong> In the app, open Settings and turn on <strong>Leaderboard</strong>.
          It needs Online on. Turn it off any time and your chogot’s gone the next time this page loads.{' '}
          <Link to="/privacy">Privacy</Link>
        </p>
      </div>

      <ErrorBoundary
        fallback={<State title="Couldn’t show the leaderboard just now.">The chogots are probably fine. Try again in a bit.</State>}
      >
        <Board />
      </ErrorBoundary>
    </section>
  );
}
