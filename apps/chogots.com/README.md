# chogots.com

The Chogots site, in `apps/chogots.com/` of this repo: a landing page with live chogots, community totals and a game overview, an opt-in leaderboard, and a Chogots privacy policy. Vite + React 18 + React Router. Paths below are relative to this folder.

## Develop locally

```shell
cd apps/chogots.com
npm install
npm run dev
```

## Build

```shell
npm run build
```

Outputs static files to `dist/`, which the chogots.com Azure Static Web App deploys (`app_location: apps/chogots.com`, `output_location: dist`).

## Routes

| Path | Page |
|---|---|
| `/` | Hero, the live yard (`#live`), community totals (`#totals`), game overview (`#game`), get it (`#get`) |
| `/leaderboard` | Opt-in leaderboard, in tabs: by level (default), challenges, Gem Match, Gem Breaker (`?board=challenges` and so on) |
| `/privacy` | Chogots privacy policy |

Any other path shows the home page. `staticwebapp.config.json` serves `index.html` for routes on a direct load.

## Live data

The yard and totals come from the game's Supabase backend. The site can't read any table: it only calls three read-only Postgres functions with the public publishable key (`.env`, committed on purpose):

- `get_showcase_chogots(p_limit)`: a random sample (up to 200) of active chogots: `species`, `life_stage`, `level`, `age_days`, and `name`: the chogot's name if its player is on the leaderboard, else null (player-written: drawn only as canvas or React text). Never IDs. Needs the chogots repo's `20261213000000_showcase_names.sql`; without it the yard just has no names.
- `get_site_stats()`: community totals as one JSON object.
- `get_leaderboard(p_limit, p_board)`: players who turned on Settings → Leaderboard in the app, already ranked for one board (ties share a rank): `level` (default; level, then care score), `challenges`, `gem_match` (best Endless round, then wins) or `gem_breaker` (best Endless wall, then wins). The last three list only players with something to rank. Each row: the chogot's `name` (player-written: rendered only as text), `species`, `life_stage` (3 = passed), `level`, `age_days`, `life_score`, and the player's all-chogot `coins_collected`, `minigames_played`, `challenges_completed`, `gem_match_best_round`, `gem_match_wins`, `gem_match_matches`, `gem_breaker_best_wall`, `gem_breaker_wins`, `gem_breaker_bricks`. The page asks for 100 per board, one board per tab. Boards need the chogots repo's `20261214000000_leaderboard_boards.sql`.

All three are defined and migrated in the chogots game repo (`backend/supabase/migrations/`), not here. Send only the `apikey` header (the publishable key isn't a JWT). Never use the secret key here.

`src/lib/useLiveData.js` (and `src/lib/useLeaderboard.js` for the leaderboard) fetches on load and at most every 5 minutes while the tab is visible, keeping the last good data if a refresh fails. Unknown species or stages are drawn as Mochi (`src/lib/species.js`).

### Previewing with mock data

Add a query flag to any URL, locally or on a deploy:

| Flag | Shows |
|---|---|
| `?mock` | 48 active chogots, totals to match; 48 leaderboard entries, with odd names (blank, markup, very long, emoji, right-to-left) and some hatchlings and passed chogots |
| `?mock=300` | More than fit: a random sample and the total (the leaderboard stops at 100) |
| `?mock=3` | Tiny early numbers |
| `?mock=0` | Empty states |
| `?mock=error` | Backend down: the fallbacks |
| `?mock=loading` | Stuck loading |

## Files

| File | Purpose |
|---|---|
| `src/pages/Home.jsx` | Landing page sections and copy |
| `src/pages/Leaderboard.jsx` | Leaderboard page: join line, board tabs, table (a compact two-number table on phones), loading, empty and error states |
| `src/pages/Privacy.jsx` | Chogots privacy policy |
| `src/components/Layout.jsx` | Header, footer, scroll-to-section |
| `src/components/Yard.jsx` | Live yard: caption, canvas, details on hover (mouse) or tap toggle (touch) |
| `src/lib/yard.js` | Canvas engine: sampling (named first), wandering, animation, name bubbles, hit testing |
| `src/components/Stats.jsx` | Community totals tiles |
| `src/lib/api.js`, `src/lib/useLiveData.js`, `src/lib/useLeaderboard.js` | Supabase calls, validation, refresh |
| `src/lib/mock.js` | `?mock` fixtures |
| `src/lib/species.js` | Game enums → names and sprite sheets |
| `src/lib/pixelfield.js`, `src/components/PixelBackground.jsx` | Floating pixel-art hero background (copied from games.squalr.us) |
| `src/lib/analytics.js` | Google Analytics (GA4 property `G-7709QEGGX2`, set as `VITE_GA_ID` in `.env`), production builds only |
| `public/chogots/` | Game sprites, copied from games.squalr.us (source of truth: the chogots repo) |
| `public/icon.png`, `public/og-image.png` | App icon and store feature graphic |
