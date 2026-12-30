[← Release Plan](README.md)

# Spored — Game Bio (Source of Truth for Copy)

The canonical reference for Spored's copy on games.squalr.us and anywhere else the studio describes it. It's live on the homepage (`apps/games.squalr.us/src/pages/Home.jsx`) and in the press kit (`apps/games.squalr.us/src/pages/Press.jsx`); if one changes, update the others. Spored's own site, [tryspored.com](https://tryspored.com/), has its own copy in the blockwise repo.

Last synced with the app at **Spored v0.123.1** (2026-12-24).

## Names

| | |
|---|---|
| **Public name** | Spored |
| **Repo/code name** | Blockwise (never shown to players) |
| **Publisher** | SQUALRUS GAMES LLC |
| **Contact email** | `hello@tryspored.com` (Spored), `games@squalr.us` (studio) |
| **Links** | <https://tryspored.com/> (site), <https://app.tryspored.com/> (app) |

## Taglines

- **Primary:** "Your neighborhood is a network. Grow it."
- **Kicker / one-liner:** "Neighborhood check-in game · Web"

## Descriptions

### Micro (≤80 characters)

> Check in around your neighborhood, collect mushrooms, climb the leaderboard.

### Short (matches `Press.jsx`'s game card)

> A neighborhood check-in game. Check in at local cafés, shops and parks to earn points and badges, collect the mushroom that grows at each one, take on challenges, and climb the leaderboard with your neighbors.

### Long (matches `Home.jsx`'s subhead)

> Exploring your neighborhood, as a game. Check in at local cafés, shops and parks to earn points and badges, and collect the mushroom that grows at each one. Then take on challenges and climb the leaderboard with your neighbors. The mushroom editor has over two million combinations, in case you were worried about running out.

## Facts to recheck when syncing

- **12 live neighborhoods**, all in Seattle: Phinneywood, Bitter Lake, Broadview, Crown Hill, Fremont, Green Lake, Licton Springs, Maple Leaf, North Beach/Blue Ridge, Wallingford, West Woodland, Whittier Heights. The source is `LIVE_NEIGHBORHOODS` in `blockwise/apps/marketing/src/app/page.tsx`. The count appears in `Home.jsx`, `Press.jsx` and [linkedin.md](linkedin.md).
- **Mushroom editor:** members can design their own mushroom avatar. "Over two million combinations" is 2,369,250: 10 shapes, 9 cap colors, and 9 colors each for stalk, background and spots, with 0 to 6 spots in 6 shapes (`packages/types/src/mushroom.ts`). Appears in `Home.jsx` and `About.jsx`.
- **Status:** live, labelled beta in the app's footer.
- **Platform:** a web app that can be added to a phone's home screen. Not in any app store.
- **Price:** free to play. The only purchase is an optional one-time upgrade for neighborhood admins.

## Look

Spored's own type and palette: Baloo 2 (titles) and Nunito (copy), cocoa `#2B1B12`, cream `#FBF2E4`, orange `#E8542A`, leaf green `#DCEBD3`. On the site these are the `--sp-*` and `--f-spored*` variables in `style.css`.

## Legal / Support Links

- **Privacy policy:** <https://tryspored.com/privacy>. The studio's policy (<https://games.squalr.us/privacy>) only links to it, noting that Spored has accounts and uses location at check-in.
- **Accounts and location:** checking in needs an account and the device's location. Don't reuse the "no account, no personal data" claims made for the other games.

## Asset References

Binaries on the site are copies; the blockwise repo holds the sources.

| Asset | Source (blockwise repo) | On the site |
|---|---|---|
| Icon | `apps/marketing/src/app/icon.svg` | `apps/games.squalr.us/public/spored/icon.svg` |
| Screenshots (780×1688 WebP) | `apps/marketing/src/screenshots/` | `apps/games.squalr.us/public/spored/*.webp` |
| Full-size screenshots | `docs/screenshots/` | Not used |

Members' names in the screenshots are made up; keep them replaced in any retake. The map screenshot needs a Geoapify and OpenStreetMap credit beside it, so it isn't used here.
