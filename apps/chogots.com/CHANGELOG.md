# Changelog — chogots.com

User-visible changes, newest first. Follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format and [semver](https://semver.org/) versioning.

## [0.5.1] — 2026-12-03

### Changed

- **Privacy policy: inactive players and email deletion.** When Chogots hasn't connected for 180 days, everything stored under the player's anonymous ID is deleted, including the ID itself; the anonymous share of community totals is kept. A declined friend request is now deleted after 14 days, like an unanswered one. Deleting by email asks for the short ID shown in Settings, and says that without it the data is still deleted 180 days after the game last connected. The reinstalling note now points to the 180-day rule. (`src/pages/Privacy.jsx`)

## [0.5.0] — 2026-12-03

### Added

- **Leaderboard tabs.** Four boards: **Level** (the default, as before), **Challenges** (daily and weekly challenges completed across every chogot, then level), **Gem Match** (best Endless round, then wins on Easy and Hard) and **Gem Breaker** (best Endless wall, then wins). The last three list only players with something to rank, with their own empty states. Every board shows the chogot's level, age and care, then three player numbers led by the one it ranks by, which is highlighted: Gem Match shows best round, wins and matches; Gem Breaker shows best wall, wins and bricks. The pick is in the URL (`/leaderboard?board=gem_match`), so a board can be linked to. Tabs work with arrow keys, Home and End, and sit in two rows on phones. Each board loads when first opened and is kept, so switching back is instant; switching tabs doesn't scroll the page. `?mock` ranks the same players on every board. Needs the chogots repo's `20261214000000_leaderboard_boards.sql`, which adds `p_board` and the gem columns to `get_leaderboard`. (`src/pages/Leaderboard.jsx`, `src/lib/useLeaderboard.js`, `src/lib/api.js`, `src/lib/mock.js`, `src/components/Layout.jsx`, `src/style.css`, `README.md`)
- **Google Analytics.** chogots.com's own GA4 property (`G-7709QEGGX2`) is set in `.env`, so production builds load it. GA4's enhanced measurement records page changes. (`.env`, `README.md`)

### Changed

- **The leaderboard stays a table on phones** (760px and narrower), instead of turning each row into a card. It's tighter: rank, the chogot (a 2x sprite, name, species and stage), and the board's two key numbers. Level shows level and care; Challenges shows challenges and level; Gem Match shows best round and wins; Gem Breaker shows best wall and wins. The other columns and the group headings hide. (`src/pages/Leaderboard.jsx`, `src/style.css`)
- **Privacy policy:** the leaderboard's list of what's shown now includes Gem Match and Gem Breaker results. (`src/pages/Privacy.jsx`)

### Checked

- **The live sections against real data** (the backlog item). On 2026-12-03 all three functions returned well-formed data with the names migration applied: 4 active chogots, all named (on the leaderboard), species 0 and 1, grown-ups and a hatchling; site totals with `active_chogots` 4; and 4 leaderboard entries with distinct ranks. The shapes match what `src/lib/api.js` expects. Still to check by eye on the deployed site: tile sizes and the phone layout.

### Removed

- **`BACKLOG.md`.** Both open items shipped above, and chogots.com's work is now asked for directly. The repo's `CLAUDE.md` says so.

## [0.4.0] — 2026-12-03

### Added

- **Leaderboard players' names in the live yard.** A chogot whose player has turned on Settings → Leaderboard wears a pixel speech bubble with its name, always shown above it (cut to 12 characters; the details show the full name). Named chogots are put on screen first when the yard samples. Their details lead with the name, then species, stage, level and day. Names are drawn only as text. Screen readers hear up to ten of them after the species counts. Needs the chogots repo's `20261213000000_showcase_names.sql`, which adds `name` to `get_showcase_chogots` (null unless the player is on the leaderboard and not hidden); until it's applied the yard looks as before. `?mock` names about a quarter of the yard, awkward names included. (`src/lib/yard.js`, `src/components/Yard.jsx`, `src/lib/api.js`, `src/lib/mock.js`, `src/style.css`, `README.md`)

### Changed

- **Privacy policy:** the leaderboard opt-in now also shows the chogot's name over it in the live yard. (`src/pages/Privacy.jsx`)

### Fixed

- **Tapping a chogot in the yard keeps its details open.** On touch screens they used to vanish as soon as your finger lifted. A tap now toggles them: tap the same chogot or the grass to close, or another chogot to switch. Mouse hover works as before.
- **Mobile menu.** On phones (640px and narrower) the header nav was hidden with no way to reach it. A menu button now sits next to "Get it" and opens the nav (Out now, Totals, Leaderboard, The game) as a full-width sheet under the header. It closes on picking a link, navigating, tapping the button again, or Escape. (`src/components/Layout.jsx`, `src/style.css`)

## [0.3.1] — 2026-12-02

### Changed

- **The site's folder is now `apps/chogots.com/`** (was `apps/chogots/`), named after its domain. Nothing visible changes. The deploy workflow builds and watches the new path; the README points at it too. File paths in earlier entries are relative to this folder. (`.github/workflows/azure-static-web-apps-ashy-cliff-0112c861e.yml`, `README.md`)

## [0.3.0] — 2026-12-02

### Added

- **Leaderboard** at `/leaderboard`, for players who turn on Settings → Leaderboard in Chogots 0.61.0 (it needs Online on). Chogots are ranked by level, then care score, with ties sharing a place and the top three marked gold, silver and bronze. Each row shows the chogot's name, species sprite (idling, like the species row on the home page), stage, level, age and care score, and its player's coins, minigames and challenges across every chogot they've raised. A chogot that has passed shows its grown-up sprite, greyed, still, and tagged "passed". On phones each row becomes a card. Names are shown only as text, isolated so right-to-left characters can't reorder the row, and blank names show as "unnamed". A line at the top explains how to join and leave. Friendly states for loading, nobody on it yet ("Be the first: turn on Leaderboard in the app's Settings") and a failed request; a failure never breaks the page. It loads once and refreshes at most every five minutes while the tab is visible, like the live sections. (`src/pages/Leaderboard.jsx`, `src/lib/useLeaderboard.js`, `src/lib/api.js`, `src/lib/species.js`, `src/style.css`)
- **`?mock` works on the leaderboard too**, with awkward names (blank, markup, very long, emoji, right-to-left), hatchlings, passed chogots and shared ranks. `?mock=0`, `?mock=error` and `?mock=loading` show the other states. (`src/lib/mock.js`)
- **Links to it** in the header nav and under the live yard and the totals. It's in `sitemap.xml`. (`src/components/Layout.jsx`, `src/pages/Home.jsx`, `public/sitemap.xml`)

 — 2026-12-02

### Changed

- **Privacy policy updated for Chogots' online release (0.61.0).** It now covers the Settings → Online switch (on by default; turning it off stops all uploads and deletes the player's online data, keeping only their anonymous share of community totals), friends (codes and requests, what friends see, read-only room visits, pre-written messages, gifts, removing and blocking), the opt-in leaderboard on this site (the chogot's name and stats, shown publicly only after the player turns it on), retention for messages, gifts and friend requests, deletion in the app or by email with the short ID the app shows, and the game's 13+ rating. The URL stays `/privacy`. (`src/pages/Privacy.jsx`)

## [0.2.0] — 2026-12-02

### Added

- **Version in the footer.** The footer's copyright line now ends with the site's version ("v0.2.0"), read from `package.json` at build time. (`src/components/Layout.jsx`, `vite.config.js`, `src/style.css`)
- **More of the game's art, ready to use.** The egg's hatch frames (idle, tilt, crack, split, peek, open, and the two shell halves), a mess, a fly, the junk pile, trash bag and box, the petting hand, the wall clock, the interactive furnishings sheet, and the bed and pillow icons. The rest stay available for later icon changes. (`public/chogots/`)
- **Truer icons for the totals and game cards.** "Chogots hatched" shows a chogot peeking out of its egg, "pets" the game's petting hand, "messes made" an actual mess, and "minigames played" and the "Two minigames" card one of the new gems. The "A room of its own" card shows the fish tank, with its fish swimming (still when reduced motion is on). (`src/components/Stats.jsx`, `src/pages/Home.jsx`, `src/style.css`)

### Changed

- **Chogots art synced with the game.** The Gem Match gems are the game's current, brighter versions, and the egg is the game's new speckled egg everywhere: the "chogots hatched" total, the "Hatch an egg" card, the floating hero background and the empty yard. (`public/chogots/`, `src/components/Stats.jsx`, `src/pages/Home.jsx`, `src/lib/pixelfield.js`)
- **The yard's egg rocks with the game's own frames.** While the yard loads, the egg tilts left and right using the game's tilt frames instead of a CSS rotation, and it idles between its two idle frames when nobody's out. (`src/components/Yard.jsx`, `src/style.css`)

## [0.1.1] — 2026-12-02

### Changed

- **Deploys only when chogots.com changes.** The Azure Static Web Apps workflow now runs only when something under `apps/chogots/` or the workflow itself changes, so games.squalr.us-only changes no longer rebuild this site. It's renamed "chogots.com deploy" to tell it apart from the games.squalr.us workflow, and uses `actions/checkout@v4` like that one. (`.github/workflows/azure-static-web-apps-ashy-cliff-0112c861e.yml`)

## [0.1.0] — 2026-12-02

### Added

- **chogots.com.** A new site just for Chogots, separate from games.squalr.us: a hero with the game's tagline and device-aware Google Play links (the Play listing on Android, the open-testing opt-in elsewhere), a game overview with all seven species and what you do in the game (current to Chogots v0.60), and a "Hatch one." call to action. It uses the game's look and type: cream and bark-brown ink, Silkscreen and Chivo, and the floating pixel-art background from games.squalr.us. (`src/pages/Home.jsx`, `src/components/`, `src/style.css`, `public/chogots/`)
- **Live chogots in the yard.** Every chogot played in the last two weeks wanders a patch of grass, drawn from its species' sprite sheet and animated in JavaScript: idling, walking, hopping and napping. Point at or tap one to see its species, stage, level and age (never its name). If more are active than fit, a random sample is shown with the total. The yard turns to night from 7pm to 7am local time, when more of them nap. (`src/components/Yard.jsx`, `src/lib/yard.js`, `src/lib/species.js`)
- **Community totals.** Chogots hatched, coins collected, minigames played, foods eaten, pets, messes made (and cleaned up), toys played with and baths, added up across every player "since launch". (`src/components/Stats.jsx`)
- **Live data from the game's backend.** Both sections call two read-only Supabase functions with the public key, once on load and at most every five minutes while the tab is visible. Loading, empty ("Nobody's out right now") and failure states are friendly, and a failure never breaks the page: the totals hide, and the yard says it couldn't reach the chogots. (`src/lib/api.js`, `src/lib/useLiveData.js`, `.env`)
- **Mock data for previews.** Add `?mock` (48 chogots), `?mock=300`, `?mock=0`, `?mock=error` or `?mock=loading` to any URL to see each state without the backend. (`src/lib/mock.js`)
- **Privacy policy for Chogots** at `/privacy`: what the game and this site collect, why, how long it's kept, and how to have it deleted. (`src/pages/Privacy.jsx`)
- **Search and sharing.** Title, description, canonical URL, a VideoGame JSON-LD block, the store feature graphic as the social preview image, the app icon as the favicon, `robots.txt` and `sitemap.xml`. (`index.html`, `public/`)
- **Google Analytics, ready to switch on.** It loads only in production builds once `VITE_GA_ID` is set. (`src/lib/analytics.js`)
