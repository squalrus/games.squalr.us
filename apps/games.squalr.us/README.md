# Squalrus Games — games.squalr.us

The studio site for games.squalr.us, in `apps/games.squalr.us/` of this repo. Paths below are relative to this folder. It's the marketing site for Squalrus Games' titles, built as a small React + React Router single-page app (Vite). A single homepage with a section per game — currently Spored, Chogots and Infinity Space, plus Num Decode as a smaller "bonus stage" — plus shared Privacy/Support pages covering every title.

The animated starfield background is generated entirely on `<canvas>` at load time (`src/lib/starfield.js`) — no image assets to ship. Drag to pan; it idles with a slow auto-drift otherwise. It only mounts on the landing page, which scrolls independently over the fixed background (`.home-page` in `src/style.css`) so more game sections can be added without needing their own routes.

## Routes

| Path | Page |
|---|---|
| `/` | Homepage — a Squalrus Games header, then one section per game |
| `/about` | Studio about page, including the team roster (headshots in `public/team/`, set per role via `photo` in `About.jsx`) |
| `/careers` | Careers page — no openings, open to collaboration via email |
| `/press` | Press kit and brand guide — studio facts, game fact sheets, logo SVG downloads (`public/press/`), colors, type. Linked from the footer |
| `/privacy` | Generic studio privacy policy. Links to Spored's (tryspored.com/privacy), Chogots' (chogots.com/privacy) and Num Decode's (numdeco.de/privacy) own policies, and covers Infinity Space and this website directly — hosted here for store listing submission (Google Play, Microsoft Partner Center, Steamworks, Nintendo Developer Portal all require a public URL) |
| `/support` | Support/contact page, covering every title — hosted here for the same store listing requirement |

React Router renders these as clean paths (no `.html`, no hash). Azure Static Web Apps needs `staticwebapp.config.json`'s `navigationFallback` to serve `index.html` for any of these paths on a direct load/refresh, since there's no server-side route for them.

## Adding a new game to the homepage

Add a `<section className="game-section" id="...">` block to `src/pages/Home.jsx` (kicker, headline, tagline, subhead, CTA pill, optional `.stats` row — copy the Chogots section as a template), separated from the previous section by a `<div className="section-divider">`. No routing changes needed — everything lives on `/`. Add the game to the "Our Games" list on Privacy; if it collects data, give it its own policy and link to that rather than describing it here.

## Develop locally

```shell
cd apps/games.squalr.us
npm install
npm run dev
```

## Build

```shell
cd apps/games.squalr.us
npm run build
```

Outputs static files to `dist/`. The Azure Static Web Apps deploy workflow (`.github/workflows/azure-static-web-apps-jolly-cliff-050e71a1e.yml` at the repo root) builds this folder (`app_location: apps/games.squalr.us`) and uploads `dist/`. It only runs when something under `apps/games.squalr.us/` or the workflow itself changes.

## Files

| File | Purpose |
|---|---|
| `src/pages/Home.jsx` | Homepage structure and copy — Squalrus Games header plus one section per game |
| `src/pages/About.jsx` | About route — studio blurb and team roster |
| `src/pages/Careers.jsx` | Careers route — collaboration contact |
| `src/pages/Privacy.jsx` | Privacy policy route: generic, links to each game's own policy |
| `src/pages/Support.jsx` | Support/contact route, covering all games |
| `src/pages/Press.jsx` | Press kit route — studio/game fact sheets, logo downloads, palette, type |
| `src/components/SqualrusMark.jsx` | The 16×16 pixel squalrus mark (full color, light-ground, and mono variants) |
| `src/components/DocPage.jsx` | Shared subpage template — dotted title band, breadcrumb, meta line |
| `public/favicon.svg`, `public/press/*.svg` | Favicon (swaps to the light-ground palette in light browser chrome) and downloadable logo marks |
| `src/components/StarfieldBackground.jsx` | Mounts the procedural starfield canvas behind the homepage |
| `src/components/SiteHeader.jsx` | Fixed header — brand mark plus nav (homepage section deep links, About, Careers) |
| `src/components/SiteFooter.jsx` | Shared arcade footer — lockup, legal line, Privacy/Support/Press Kit/email links, 88×31 badges |
| `src/components/TitleScreen.jsx` | The homepage's arcade title screen: HUD, logo, game menu (arrow keys work) and CRT effect. Its game list is separate from the header's |
| `src/components/LiveSqualrus.jsx` | The title screen's squalrus, with idle animations and a click reaction |
| `src/lib/arcadeSounds.js` | The title screen's synthesized sounds: menu move, select, coin drop and squalrus |
| `src/components/PhoneFrame.jsx` | An app screenshot inside a phone shell, used in the Spored section |
| `src/components/SporedBackground.jsx` | The hill and mushrooms behind the Spored section |
| `public/spored/` | Spored's icon and app screenshots, copied from the Spored repo (`blockwise/apps/marketing/src/`) |
| `public/num-decode/` | Num Decode's icon, copied from its repo (`numdeco.de/public/favicon.svg`) |
| `src/lib/starfield.js` | Procedural nebula/galaxy canvas generator + parallax drag/drift camera |
| `src/lib/seo.js` | `useSeo()` hook — sets per-route title, meta description, OG/Twitter description, and canonical URL |
| `src/style.css` | Brand tokens (`:root`), layout, pixel primitives, typography, animations |
| `staticwebapp.config.json` | Azure Static Web Apps SPA fallback so React Router routes survive a hard refresh |
| `public/robots.txt` | Allows all crawlers, points to `sitemap.xml` |
| `public/sitemap.xml` | Static sitemap listing `/`, `/about`, `/careers`, `/press`, `/privacy`, `/support`. Update by hand if routes change — not generated at build time |

## SEO

- `index.html` carries the global `<meta>`/Open Graph/Twitter Card defaults (an `Organization` JSON-LD block for Squalrus Games, plus one `VideoGame` JSON-LD block per game; Spored's and Num Decode's are also a `WebApplication`); `src/lib/seo.js`'s `useSeo()` hook overrides title/description/canonical per route on top of that baseline.
- No `og:image`/social preview image exists yet — neither game has shipped key art. Infinity Space has a tracked backlog item for this (see [Logo and Icon Design](https://github.com/squalrus/infinity-space/blob/main/BACKLOG.md#logo-and-icon-design) in its own repo); Chogots doesn't yet. Add `og:image`/`twitter:image` meta tags once art ships for a game.
- `public/robots.txt` and `public/sitemap.xml` are static files served as-is by Vite/Azure Static Web Apps — `staticwebapp.config.json`'s SPA fallback explicitly excludes `.txt`/`.xml` so they aren't rewritten to `index.html`.
