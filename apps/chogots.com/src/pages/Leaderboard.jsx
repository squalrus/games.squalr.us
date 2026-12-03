import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import Sprite from '../components/Sprite.jsx';
import { BOARDS, LEADERBOARD_LIMIT } from '../lib/api.js';
import { useLeaderboard } from '../lib/useLeaderboard.js';
import { isPassed, sheetFor, speciesInfo, stageName } from '../lib/species.js';
import { formatCount, plural } from '../lib/format.js';
import { useSeo } from '../lib/seo.js';

const num = (n) => (n === null || n === undefined ? '—' : formatCount(n));

// Columns. Every board shows the same three about the chogot, then three about
// its player (every chogot they've raised), led by the one the board ranks by.
const COL = {
  level: { label: 'Level', cell: (r) => `LV ${num(r.level)}` },
  age: { label: 'Age', cell: (r) => (r.ageDays === null ? '—' : `${formatCount(r.ageDays)} ${plural(r.ageDays, 'day', 'days')}`) },
  care: { label: 'Care', cell: (r) => num(r.care) },
  coins: { label: 'Coins', cell: (r) => num(r.coins) },
  minigames: { label: 'Minigames', cell: (r) => num(r.minigames) },
  challenges: { label: 'Challenges', cell: (r) => num(r.challenges) },
  gmBest: { label: 'Endless best', cell: (r) => `Round ${num(r.gemMatchBest)}` },
  gmWins: { label: 'Wins', cell: (r) => num(r.gemMatchWins) },
  gmMatches: { label: 'Matches', cell: (r) => num(r.gemMatchMatches) },
  gbBest: { label: 'Endless best', cell: (r) => `Wall ${num(r.gemBreakerBest)}` },
  gbWins: { label: 'Wins', cell: (r) => num(r.gemBreakerWins) },
  gbBricks: { label: 'Bricks', cell: (r) => num(r.gemBreakerBricks) },
};
const CHOGOT_COLS = ['level', 'age', 'care'];

const BOARD = {
  level: {
    tab: 'Level',
    key: 'level',
    group: 'Its player, every chogot',
    player: ['coins', 'minigames', 'challenges'],
    rule: 'Ranked by level, then care score; ties share a place. Coins, minigames and challenges count every chogot the player has raised.',
    empty: ['Nobody’s on it yet.', <>Be the first: turn on <strong>Leaderboard</strong> in the app’s Settings.</>],
  },
  challenges: {
    tab: 'Challenges',
    key: 'challenges',
    group: 'Its player, every chogot',
    player: ['challenges', 'coins', 'minigames'],
    rule: 'Ranked by daily and weekly challenges completed across every chogot the player has raised, then level; ties share a place.',
    empty: ['No challenges done yet.', <>Finish a daily or weekly challenge in the app, with <strong>Leaderboard</strong> on.</>],
  },
  gem_match: {
    tab: 'Gem Match',
    key: 'gmBest',
    group: 'Its player’s Gem Match, every chogot',
    player: ['gmBest', 'gmWins', 'gmMatches'],
    rule: 'Ranked by the furthest Endless round reached, then wins on Easy and Hard; ties share a place. Counts every chogot the player has raised.',
    empty: ['No Gem Match scores yet.', <>Win a game or play Endless in the app, with <strong>Leaderboard</strong> on.</>],
  },
  gem_breaker: {
    tab: 'Gem Breaker',
    key: 'gbBest',
    group: 'Its player’s Gem Breaker, every chogot',
    player: ['gbBest', 'gbWins', 'gbBricks'],
    rule: 'Ranked by the furthest Endless wall reached, then wins on Easy and Hard; ties share a place. Counts every chogot the player has raised.',
    empty: ['No Gem Breaker scores yet.', <>Win a game or play Endless in the app, with <strong>Leaderboard</strong> on.</>],
  },
};

// What a phone keeps of each board: its ranked number and one more. The rest hide.
const PHONE = {
  level: ['level', 'care'],
  challenges: ['challenges', 'level'],
  gem_match: ['gmBest', 'gmWins'],
  gem_breaker: ['gbBest', 'gbWins'],
};
Object.entries(PHONE).forEach(([id, cols]) => { BOARD[id].phone = cols; });

function statClass(id, board, extra = '') {
  const key = id === board.key ? ' board-stat--key' : '';
  const wide = board.phone.includes(id) ? '' : ' board-col--wide';
  return `board-stat${extra}${key}${wide}`;
}

// The species sprite, as the showcase draws it: frame 0 of the sheet, idling.
// A passed chogot shows its grown-up sprite, greyed and still.
function ChogotSprite({ species, lifeStage, delay }) {
  const passed = isPassed(lifeStage);
  const sheet = sheetFor(species, lifeStage);
  return (
    <span className="board-sprite-box" aria-hidden="true">
      <span
        className={`species-sprite board-sprite${passed ? ' board-sprite--passed' : ''}`}
        style={{ '--frame': sheet.frame, backgroundImage: `url(${sheet.src})`, animationDelay: `${delay}s` }}
      ></span>
    </span>
  );
}

function Row({ row, index, board }) {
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
      {CHOGOT_COLS.map((id) => (
        <td key={id} className={statClass(id, board)}>{COL[id].cell(row)}</td>
      ))}
      {board.player.map((id, i) => (
        <td key={id} className={statClass(id, board, ` board-stat--player${i === 0 ? ' board-stat--split' : ''}`)}>
          {COL[id].cell(row)}
        </td>
      ))}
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

function Board({ id, status, rows }) {
  const board = BOARD[id];

  if (status === 'loading') return <State egg="wobble" title="Checking the standings…" />;
  if (status === 'error') {
    return (
      <State title="Couldn’t load the leaderboard just now.">
        The chogots are probably fine. Try again in a bit.
      </State>
    );
  }
  if (!rows.length) return <State title={board.empty[0]}>{board.empty[1]}</State>;

  return (
    <>
      <div className="board-wrap">
        <table className="board">
          <caption className="sr-only">{board.tab}: {board.rule}</caption>
          <thead>
            <tr className="board-groups">
              <td></td>
              <th scope="colgroup" colSpan={4}>The chogot</th>
              <th scope="colgroup" colSpan={3} className="board-stat--player">{board.group}</th>
            </tr>
            <tr>
              <th scope="col" className="board-rank">#</th>
              <th scope="col">Name</th>
              {CHOGOT_COLS.map((c) => <th key={c} scope="col" className={statClass(c, board)}>{COL[c].label}</th>)}
              {board.player.map((c, i) => (
                <th key={c} scope="col" className={statClass(c, board, ` board-stat--player${i === 0 ? ' board-stat--split' : ''}`)}>{COL[c].label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => <Row key={i} row={row} index={i} board={board} />)}
          </tbody>
        </table>
      </div>
      <p className="fine-print">
        {board.rule}
        {rows.length >= LEADERBOARD_LIMIT && ` Showing the top ${LEADERBOARD_LIMIT}.`}
      </p>
    </>
  );
}

// The board tabs. The pick lives in the URL (?board=gem_match), so a tab can be linked to.
function Tabs({ current, onPick }) {
  const refs = useRef({});

  function onKeyDown(e) {
    const i = BOARDS.indexOf(current);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: BOARDS.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const id = BOARDS[(next + BOARDS.length) % BOARDS.length];
    onPick(id);
    refs.current[id]?.focus();
  }

  return (
    <div className="board-tabs" role="tablist" aria-label="Leaderboards" onKeyDown={onKeyDown}>
      {BOARDS.map((id) => (
        <button
          key={id}
          ref={(el) => { refs.current[id] = el; }}
          type="button"
          role="tab"
          id={`board-tab-${id}`}
          aria-selected={id === current}
          aria-controls="board-panel"
          tabIndex={id === current ? 0 : -1}
          className="board-tab"
          onClick={() => onPick(id)}
        >
          {BOARD[id].tab}
        </button>
      ))}
    </div>
  );
}

export default function Leaderboard() {
  useSeo({
    title: 'Leaderboard — Chogots',
    description: 'The top chogots and their players, from those who chose to show theirs off: ranked by level, challenges completed, Gem Match and Gem Breaker.',
    path: '/leaderboard',
  });

  const [params, setParams] = useSearchParams();
  const asked = params.get('board');
  const current = BOARDS.includes(asked) ? asked : BOARDS[0];
  // Here, not in Board, so each board's rows survive switching tabs.
  const { status, rows } = useLeaderboard(current);

  function pick(id) {
    if (id === current) return;
    // Keep any other params (like ?mock); the default board needs none. keepScroll: Layout leaves the page where it is.
    const next = new URLSearchParams(params);
    if (id === BOARDS[0]) next.delete('board'); else next.set('board', id);
    setParams(next, { replace: true, state: { keepScroll: true } });
  }

  return (
    <section className="section board-page" aria-labelledby="board-title">
      <div className="section-head">
        <h1 id="board-title">Leaderboard</h1>
        <p className="section-sub">
          The top chogots and their players, from those who chose to show theirs off. Updated every few minutes.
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

      <Tabs current={current} onPick={pick} />

      <div id="board-panel" role="tabpanel" aria-labelledby={`board-tab-${current}`}>
        <ErrorBoundary
          key={current}
          fallback={<State title="Couldn’t show the leaderboard just now.">The chogots are probably fine. Try again in a bit.</State>}
        >
          <Board id={current} status={status} rows={rows} />
        </ErrorBoundary>
      </div>
    </section>
  );
}
