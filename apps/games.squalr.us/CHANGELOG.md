# Changelog

User-visible changes, newest first. Follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format and [semver](https://semver.org/) versioning.

## [0.7.0] — 2026-12-30

### Added

- **Num Decode on the homepage.** Our number-reading game at numdeco.de is the "bonus stage" after the three numbered games: a shorter section with an example number, and entries in the header menu and the "Select game" list. It's also in the press kit, About, Support, the search metadata, and the privacy policy, which links to the game's own. (`src/pages/`, `src/components/TitleScreen.jsx`, `src/components/SiteHeader.jsx`, `src/style.css`, `index.html`, `public/num-decode/`, `docs/game-bio-num-decode.md`)

### Changed

- **"Small games, taken too far."** The copy now says what we actually do: add things nobody asked for because they make us happy. It replaces "Small, focused games" and "out of spite" on the title screen, About, the press kit, search descriptions and the LinkedIn copy and cover. Spored's section mentions its mushroom editor, and Chogots' the Magic Stromboli. (`src/components/TitleScreen.jsx`, `src/pages/`, `index.html`, `docs/`)
- **The header menu collapses at 1220px wide** (was 1080px), to make room for the Num Decode link. (`src/style.css`)
- **Square corners on the title screen.** The CRT effect no longer rounds the panel's corners. (`src/style.css`)

## [0.6.1] — 2026-12-27

### Changed

- **The privacy policy is generic.** Spored and Chogots each have their own policy, so this page now links to them instead of repeating them, and can't drift out of date. It still covers Infinity Space (which collects nothing), this website's Google Analytics and how to contact us. The Support page's wording matches. (Ref R1; `src/pages/Privacy.jsx`, `src/pages/Support.jsx`, `README.md`)
- **Game bios match the policies.** The Chogots bio gives chogots.com/privacy as its store listing URL, and describes its save uploads and other online data instead of saying there's no cloud save. The Spored bio no longer mentions a summary on our policy page. (`docs/game-bio-chogots.md`, `docs/game-bio-spored.md`)
- **The backlog has scores, Refs and domains.** Items are ranked and grouped under Privacy & Legal, Games & Content, and Site & Build. (`BACKLOG.md`)

### Added

- **Shared editor and Claude Code settings.** The repo's VS Code window has its own title and colors, and the Runway plugin is enabled for the project. (`.vscode/settings.json`, `.claude/settings.json`)

## [0.6.0] — 2026-12-24

### Added

- **Spored on the homepage.** Spored, our neighborhood check-in game, is now the first game: its own section with five app screenshots in phone frames, links to find a neighborhood and to tryspored.com, and entries in the header menu and the "Select game" list. Chogots is now Game 02 and Infinity Space Game 03. (`src/pages/Home.jsx`, `src/components/PhoneFrame.jsx`, `src/components/SporedBackground.jsx`, `src/components/SiteHeader.jsx`, `src/style.css`, `public/spored/`)
- **Spored in search metadata, the press kit, About and Support.** Page descriptions name all three games, and Spored has its own structured data and Press fact sheet. (`index.html`, `src/pages/`, `public/sitemap.xml`)
- **App icon beside the Chogots title.** It matches the icon in the Spored section. (`src/pages/Home.jsx`, `src/style.css`)
- **Arrow keys and sounds on the title screen.** Up and down move through "Select game", and Enter picks one. Changing the selection and picking a game each make an arcade sound. (`src/components/TitleScreen.jsx`, `src/lib/arcadeSounds.js`)
- **More CRT.** The title screen has curved corners, a phosphor grille, a rolling refresh band and a faint flicker on top of its scanlines, and the letters of "Squalrus Games" stutter now and then like failing neon. The motion is off for visitors who prefer reduced motion. (`src/style.css`)
- **The squalrus is alive.** On the title screen he now and then blinks, looks around, twitches an ear or wiggles his tail. Click him for a reaction and a noise. He only moves when clicked for visitors who prefer reduced motion. (`src/components/LiveSqualrus.jsx`, `src/lib/arcadeSounds.js`)
- **An easter egg in the HUD.** (`src/components/TitleScreen.jsx`, `src/lib/arcadeSounds.js`)
- **Spored game bio.** The source of truth for Spored's copy. (`docs/game-bio-spored.md`)

### Changed

- **The header menu collapses at 1080px wide** (was 960px), to make room for the Spored link. (`src/style.css`)
- **Chogots sections use the game's new fonts.** The title, tagline, species names and stat numbers are in Fredoka, and descriptions in Nunito, matching Chogots v0.63.0. They replace Silkscreen and Chivo. (`index.html`, `src/style.css`)
- **The title screen fits the window.** The squalrus, title and menu scale with the window's height, so "Press start" stays on screen like an arcade cabinet's. The game sections are more compact in shorter windows too. (`src/style.css`)
- **Privacy policy covers Spored.** Spored has accounts and uses your location at check-in, so the policy no longer says none of our games do. It has a short Spored summary that links to tryspored.com/privacy. The Press page, the Support page and the LinkedIn copy drop the same outdated claims. (`src/pages/Privacy.jsx`, `src/pages/Press.jsx`, `src/pages/Support.jsx`, `docs/linkedin.md`)

## [0.5.2] — 2026-12-02

### Changed

- **The site's folder is now `apps/games.squalr.us/`** (was `apps/squalrus/`), named after its domain. Nothing visible changes. The deploy workflow builds and watches the new path; the README, CLAUDE.md and `docs/` point at it too. File paths in earlier entries are relative to this folder. (`.github/workflows/azure-static-web-apps-jolly-cliff-050e71a1e.yml`, `README.md`, `CLAUDE.md`, `docs/`)

## [0.5.1] — 2026-12-02

### Changed

- **Privacy policy: Chogots now points to its own policy.** The Chogots section is a short summary of what changed for its online release (an Online switch that turns uploads off and deletes the data, optional friends, an opt-in public leaderboard, 13+), with the full details at chogots.com/privacy, so the two can't drift apart. Infinity Space is unchanged: it still collects nothing. (`src/pages/Privacy.jsx`)

## [0.5.0] — 2026-12-02

### Added

- **Version in the footer.** The footer's "Thanks for playing" line now ends with the site's version ("Ver 0.5.0"), read from `package.json` at build time. (`src/components/SiteFooter.jsx`, `vite.config.js`, `src/style.css`)

### Changed

- **Chogots art synced with the game.** The five Gem Match gems are the game's current, brighter versions, and the egg floating through the Chogots panel is the game's new speckled egg (`egg_idle_a.png`, replacing `creature_egg.png`, which the game no longer has). (`public/chogots/`, `src/lib/pixelfield.js`)

## [0.4.0] — 2026-12-01

### Changed

- **The site moved to `apps/squalrus/`.** The repo now holds two separate sites, games.squalr.us and (coming next) chogots.com, each in its own folder with its own dependencies, version and changelog. Nothing visible changes: the built site is byte-for-byte the same. File paths in earlier entries are relative to this folder. (`apps/squalrus/`, `README.md`, `CLAUDE.md`)
- **Deploys only when this site changes.** The Azure Static Web Apps workflow now builds `apps/squalrus` and runs only when something under it, or the workflow itself, changes. It keeps the same Azure resource, domain and deployment token. (`.github/workflows/azure-static-web-apps-jolly-cliff-050e71a1e.yml`)
- **Docs point at the new paths.** The game bios, the LinkedIn kit and its logo script and cover now use `apps/squalrus/` paths. (`docs/`)

## [0.3.5] — 2026-12-01

### Changed

- **Privacy policy covers Chogots' online backend.** Chogots now uploads its save, gameplay events, error reports and basic device info under a random anonymous ID (Supabase), so the policy no longer says our games send nothing. It now says, per game, what's collected and why, that analytics is always on, what chogots.com will show (anonymous chogots and community totals), how long each kind of data is kept, how to request deletion by email, and where the data is hosted. Infinity Space still collects nothing. The policy also discloses this website's Google Analytics, and subsections get their own heading style. (`src/pages/Privacy.jsx`, `src/style.css`)

## [0.3.4] — 2026-11-25

### Changed

- **Chogots is in open testing, with device-aware join links.** Android visitors get the Google Play listing and can install it directly. Everyone else gets the web opt-in page to join with their Google account. Anyone can join now, so the "Request to Join" email button is gone. (`src/pages/Home.jsx`)
- **"Closed testing" is now "Open testing"** in the Chogots stats row, the Press page status, the game bio, and the LinkedIn kit's posts. (`src/pages/Home.jsx`, `src/pages/Press.jsx`, `docs/game-bio-chogots.md`, `docs/linkedin.md`)

## [0.3.3] — 2026-10-16

### Added

- **Chogots species on the homepage.** A new row shows the original pink Mochi and the six species a chogot can hatch as (Sprig, Hopli, Floof, Dotti, Flit, Tabbo), each animated with its in-game idle. (`src/pages/Home.jsx`, `src/style.css`, `public/chogots/`)
- **Chogots art in the press kit.** Key art, the app icon and the logo, each with a PNG download, on the Press page. (`src/pages/Press.jsx`, `src/style.css`, `public/press/`)
- **More Chogots art in the homepage background.** Species, foods, toys, furniture and the blue coin now float through the Chogots panel. (`src/lib/pixelfield.js`, `public/chogots/`)

### Changed

- **Chogots copy brought up to the current game.** The homepage description, the stats row (7 chogot species, 3 Gem Match modes, closed testing) and the Press card (features, counts, seven species) now match Chogots v0.51.0. (`src/pages/Home.jsx`, `src/pages/Press.jsx`, `docs/game-bio-chogots.md`)
- **Chogots sections use the game's fonts.** The title and stat numbers are in Silkscreen, and taglines and descriptions are in Chivo, matching the game. (`index.html`, `src/style.css`)

## [0.3.2] — 2026-10-16

### Added

- **LinkedIn company page kit.** Setup notes for the Squalrus Games LinkedIn page: create-page form values, About copy, a tagline in two lengths, and three launch posts. Adds a 300×300 and 400×400 pixel logo drawn from the press-kit mark at whole-number scale, and a 2256×382 cover image. The logo is drawn by a small Pillow script, and the cover is an HTML source rendered in headless Chrome, so both can be regenerated. (`docs/linkedin.md`, `docs/linkedin/`)

### Changed

- **Docs index.** The release-plan index now links to the LinkedIn doc. (`docs/README.md`)

### Changed

- **Copy pass for voice.** Site copy now follows the squalr.us writing style guide: contractions throughout, "folks" over "people" on Careers, and the Privacy Policy rewritten in active voice ("we'll update this policy first", "Send questions to…") with no change to what it promises. The Support page's search description no longer reads "an Infinity Space" or uses the all-caps legal name in running text. (`src/pages/About.jsx`, `src/pages/Press.jsx`, `src/pages/Careers.jsx`, `src/pages/Privacy.jsx`, `src/pages/Support.jsx`)
- **Chogots listed first everywhere.** The page description, social share text and structured data, plus the Privacy, Support and README mentions, now list Chogots before Infinity Space to match the homepage order. The default page description now matches the homepage's. (`index.html`, `src/pages/Privacy.jsx`, `src/pages/Support.jsx`, `README.md`)

## [0.3.0] — 2026-09-27

### Added

- **Press kit.** New `/press` page, linked from the footer: a studio blurb and fact sheet, fact cards for Chogots and Infinity Space (copy from `docs/game-bio-*.md`), the logo in full-color, stacked, light-background and one-color versions with SVG downloads, logo usage rules, the 8 brand colors (click a swatch to copy its hex), the three brand fonts, and a short guide to writing the studio and game names. Screenshots and key art are noted as coming soon. (`src/pages/Press.jsx`, `public/press/`, `src/App.jsx`)
- **Pixel squalrus logo and favicon.** The 16×16 pixel squalrus (walrus up front, squirrel out back) now appears in the header, hero, footer and press kit, and is the site favicon. The favicon switches to its light-background colors when the browser's tab bar is light. (`src/components/SqualrusMark.jsx`, `public/favicon.svg`, `index.html`)

### Changed

- **"Arcade after dark" redesign.** The whole site moves to the new brand: near-black teal background, one cyan and one hot-pink accent, Silkscreen / Pixelify Sans / Space Grotesk type, stepped pixel corners, bevelled pixel buttons, blinking cursors and scanlines. Blinking and fade-ins turn off when reduced motion is on. (`src/style.css`, `index.html`)
- **Title-screen homepage hero.** The intro is now an arcade title screen: a score bar, the big logo and wordmark, the tagline, a "Select game" menu linking to each game, and a "Press start" link down to Chogots. (`src/pages/Home.jsx`)
- **Game sections restyled.** Chogots and Infinity Space get "Game 01" / "Game 02" tags, pixel-font labels and pixel buttons. The animated backgrounds, the Chogots tester buttons and all copy are unchanged. (`src/pages/Home.jsx`, `src/style.css`)
- **New header.** Pixel logo and wordmark, pixel-font nav with a blinking ▶ on the current page, and a squalr.us link. The nav now collapses into the menu below 960px instead of 640px, since the new type is wider. (`src/components/SiteHeader.jsx`)
- **New footer.** Checkered strip, logo, legal line with Seattle, WA, Privacy / Support / Press Kit / email links, a "Continue?" back-to-top button, and 88×31 badges (No ads, No IAP, Made in SEA, 60 FPS OK). (`src/components/SiteFooter.jsx`, `src/components/Layout.jsx`)
- **Shared subpage template.** About, Careers, Privacy and Support now share a dotted title band with a breadcrumb, a pixel-font title and a colored stripe, over a narrower reading column. (`src/components/DocPage.jsx`, `src/pages/About.jsx`, `src/pages/Careers.jsx`, `src/pages/Privacy.jsx`, `src/pages/Support.jsx`)
- **Sitemap and README cover the press kit.** (`public/sitemap.xml`, `README.md`)

## [0.2.2] — 2026-09-26

### Added

- **Mobile menu.** On screens 640px and narrower, the header nav collapses behind a menu button that opens a full-width dropdown with large tap targets. It closes when you pick a link or press Esc. Previously the nav scrolled sideways with no scrollbar, which hid About and Careers on phones. (`src/components/SiteHeader.jsx`, `src/style.css`)

### Changed

- **Mobile layout pass.** Homepage sections now fit the visible screen under the header, even with mobile browser toolbars showing, and keep clear of the notch in landscape. Paired Chogots buttons stack at equal width on narrow screens, the stats row uses the full width, footer links wrap and are easier to tap, text pages have tighter top padding and wrap long links, and the About team grid shows two columns on phones. (`src/style.css`)
- **Seattle, Washington.** The About page now says the studio is based in Seattle, Washington. (`src/pages/About.jsx`)
- **Opinions welcome.** The Careers collaboration section now invites people with strong opinions about the games to get in touch, not just people who make things. (`src/pages/Careers.jsx`)

### Fixed

- **Kicker letter spacing on phones.** The small caps label above each game title got its widest letter spacing on small screens because of a formula bug. It now uses tighter spacing on phones. (`src/style.css`)

## [0.2.1] — 2026-09-26

### Added

- **Chogots tester sign-up.** The Chogots "Coming Soon" pill is replaced by two buttons: "Get the Test Build" opens the Google Play closed-testing page, and "Request to Join" opens an email to `games@squalr.us` for people not yet on the tester list. A short note under the buttons explains that the Play link only works once you're on the list. (`src/pages/Home.jsx`, `src/style.css`)

## [0.2.0] — 2026-09-25

### Added

- **Header navigation.** The site header now has nav links: Chogots and Infinity Space deep-link to their homepage sections from any page, plus About and Careers. Navigating now scrolls to the linked section, or to the top of a new page. (`src/components/SiteHeader.jsx`, `src/components/Layout.jsx`, `src/style.css`)
- **About page.** New `/about` page describing the studio — Washington-based, small games, strange ideas, software no one asked for — with a team roster of six roles, all staffed by the same person. (`src/pages/About.jsx`, `public/team/chad.jpg`, `src/App.jsx`)
- **Careers page.** New `/careers` page: no open positions, but open to collaborators, with a contact link to `games@squalr.us`. (`src/pages/Careers.jsx`, `src/App.jsx`)
- **Chogots sprites in the background.** The Chogots section background is now an animated canvas: square pixels of varying sizes drifting in different directions, plus creatures, gems, food and toys from the game floating among them, each creature playing one of its in-game animations. Pauses when off screen and respects reduced-motion settings. (`src/lib/pixelfield.js`, `src/components/PixelBackground.jsx`, `public/chogots/`)

### Changed

- **Left-aligned header.** The brand mark now sits at the left of the header instead of centered. (`src/style.css`)
- **Chogots comes first.** The Chogots section now appears above Infinity Space on the homepage. (`src/pages/Home.jsx`)
- **Roomier homepage sections.** Each section now fills at least the full viewport height with more padding above and below its content. (`src/style.css`)
- **Sitemap and README cover the new pages.** (`public/sitemap.xml`, `README.md`)

### Fixed

- **Off-center stats row.** The stats under "Coming Soon" now use equal-width columns, so the middle stat stays centered even when labels differ in length (most visible on Chogots). (`src/style.css`)

## [0.1.2] — 2026-09-22

### Changed

- **Game bio docs split per game.** `docs/game-bio.md` was Infinity-Space-only despite its generic name; renamed to `docs/game-bio-infinity-space.md` and retitled to make that explicit. Added `docs/game-bio-chogots.md` as the same canonical copy reference (name, taglines, descriptions, genre/tags, core pillars, legal/support links, asset references, platform availability) for Chogots. (`docs/game-bio.md` → `docs/game-bio-infinity-space.md`, `docs/game-bio-chogots.md`, `docs/README.md`)

## [0.1.1] — 2026-09-22

### Fixed

- **Deprecated checkout action in deploy workflow.** Bumped `actions/checkout` from v3 to v4 in the Azure Static Web Apps CI/CD workflow, resolving a Node.js 20 deprecation warning on GitHub-hosted runners. (`.github/workflows/azure-static-web-apps-jolly-cliff-050e71a1e.yml`)

## [0.1.0] — 2026-09-22

### Added

- **Multi-game homepage.** The marketing site now covers every Squalrus Games title instead of just Infinity Space: a shared brand header, a scrollable panel per game, and a persistent site header/footer via a new shared layout. (`src/pages/Home.jsx`, `src/components/Layout.jsx`, `src/components/SiteHeader.jsx`)
- **Chogots section.** Added a homepage panel for Chogots, a pixel-art creature-care game for Android, with its own animated tiled pixel-art background. (`src/pages/Home.jsx`, `src/components/PixelBackground.jsx`, `src/lib/pixelfield.js`)

### Changed

- **Site rebrand.** Renamed the site from "Infinity Space — Coming Soon" to "Squalrus Games" across the page title, meta tags, Open Graph/Twitter cards, and `package.json`, and added an `Organization` JSON-LD block alongside a `VideoGame` block per game. (`index.html`, `package.json`)
- **Privacy and Support pages now cover all titles.** Reworded to speak generically about "our games" instead of Infinity Space specifically, and dropped their standalone header/footer now that `Layout` provides one on every route. (`src/pages/Privacy.jsx`, `src/pages/Support.jsx`)
- **Starfield background decoupled from page content.** `StarfieldBackground` now renders only its background layers instead of wrapping page content as children, so it can sit as a sibling inside the Infinity Space panel. (`src/components/StarfieldBackground.jsx`)
- **Docs updated for the rebrand.** README and `docs/game-bio.md` updated to describe the multi-game homepage structure and how to add a new game section. (`README.md`, `docs/game-bio.md`)
