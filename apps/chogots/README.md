# chogots.com

The Chogots site, in `apps/chogots/` of this repo: a landing page with live chogots, community totals and a game overview, plus a Chogots privacy policy. Vite + React 18 + React Router. Paths below are relative to this folder.

## Develop locally

```shell
cd apps/chogots
npm install
npm run dev
```

## Build

```shell
npm run build
```

Outputs static files to `dist/`, which the chogots.com Azure Static Web App deploys (`app_location: apps/chogots`, `output_location: dist`).

## Routes

| Path | Page |
|---|---|
| `/` | Hero, the live yard (`#live`), community totals (`#totals`), game overview (`#game`), get it (`#get`) |
| `/privacy` | Chogots privacy policy |

Any other path shows the home page. `staticwebapp.config.json` serves `index.html` for routes on a direct load.

## Live data

The yard and totals come from the game's Supabase backend. The site can't read any table: it only calls two read-only Postgres functions with the public publishable key (`.env`, committed on purpose):

- `get_showcase_chogots(p_limit)`: a random sample (up to 200) of active chogots: `species`, `life_stage`, `level`, `age_days`. Never names or IDs.
- `get_site_stats()`: community totals as one JSON object.

Both are defined and migrated in the chogots game repo (`backend/supabase/migrations/`), not here. Send only the `apikey` header (the publishable key isn't a JWT). Never use the secret key here.

`src/lib/useLiveData.js` fetches on load and at most every 5 minutes while the tab is visible, keeping the last good data if a refresh fails. Unknown species or stages are drawn as Mochi (`src/lib/species.js`).

### Previewing with mock data

Add a query flag to any URL, locally or on a deploy:

| Flag | Shows |
|---|---|
| `?mock` | 48 active chogots, totals to match |
| `?mock=300` | More than fit: a random sample and the total |
| `?mock=3` | Tiny early numbers |
| `?mock=0` | Empty states |
| `?mock=error` | Backend down: the fallbacks |
| `?mock=loading` | Stuck loading |

## Files

| File | Purpose |
|---|---|
| `src/pages/Home.jsx` | Landing page sections and copy |
| `src/pages/Privacy.jsx` | Chogots privacy policy |
| `src/components/Layout.jsx` | Header, footer, scroll-to-section |
| `src/components/Yard.jsx` | Live yard: caption, canvas, hover/tap label |
| `src/lib/yard.js` | Canvas engine: sampling, wandering, animation, hit testing |
| `src/components/Stats.jsx` | Community totals tiles |
| `src/lib/api.js`, `src/lib/useLiveData.js` | Supabase calls, validation, refresh |
| `src/lib/mock.js` | `?mock` fixtures |
| `src/lib/species.js` | Game enums → names and sprite sheets |
| `src/lib/pixelfield.js`, `src/components/PixelBackground.jsx` | Floating pixel-art hero background (copied from games.squalr.us) |
| `src/lib/analytics.js` | Google Analytics, when `VITE_GA_ID` is set |
| `public/chogots/` | Game sprites, copied from games.squalr.us (source of truth: the chogots repo) |
| `public/icon.png`, `public/og-image.png` | App icon and store feature graphic |
