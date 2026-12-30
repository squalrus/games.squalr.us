[← Release Plan](README.md)

# Num Decode — Game Bio (Source of Truth for Copy)

The canonical reference for Num Decode's copy on games.squalr.us and anywhere else the studio describes it. It's live on the homepage (`apps/games.squalr.us/src/pages/Home.jsx`) and in the press kit (`apps/games.squalr.us/src/pages/Press.jsx`); if one changes, update the others. The game itself has its own copy in the numdeco.de repo.

Last synced with the game at **v0.26.1** (2026-12-30).

## Names

| | |
|---|---|
| **Public name** | Num Decode |
| **Site** | <https://numdeco.de/> (the name is the address) |
| **Publisher** | SQUALRUS GAMES LLC |
| **Contact email** | `games@squalr.us` |

## Billing

Num Decode is the **Bonus stage**, not Game 04. It's a smaller game than the three numbered ones, so it comes last and gets a shorter section. If it grows, or another small game joins it, revisit this.

## Taglines

- **Primary:** "Read the number. Type the digits."
- **Kicker / one-liner:** "Number-reading game · Web"

## Descriptions

### Short (matches `Press.jsx`'s game card)

> A number-reading game with German rules. Read a long number written out in words, type its digits, and try not to think about why 21 is “oneandtwenty”. Play alone, race friends or settle it in a duel.

### Long (matches `Home.jsx`'s subhead)

> Read a long number written out in words and type its digits as fast as you can. The words run together and the numbers follow German rules, so 21 is “oneandtwenty”. It's our smallest game. It still ended up with duels, a daily deck and unlockable themes.

## Facts to recheck when syncing

- **Modes:** Practice, Time Attack, Endless and Duel, plus a daily deck, and races with friends.
- **Languages:** English (with German number rules) and German.
- **Price:** free, no account, no ads. Themes and sounds cost coins, which are earned by playing and can't be bought.
- **Example number:** 777,777 is "sevenhundredsevenandseventythousandsevenhundredsevenandseventy", from the game's `src/numbers/numberToWords.ts`.

## Look

Barlow, paper `#F6F5F1`, ink `#171716`, blue `#1E4BC8`. On the site these are the `--nd-*` and `--f-num-decode` variables in `style.css`. The "de" in the name is blue.

## Legal / Support Links

- **Privacy policy:** <https://numdeco.de/privacy>. The studio's policy only links to it.

## Asset References

| Asset | Source (numdeco.de repo) | On the site |
|---|---|---|
| Icon | `public/favicon.svg` | `apps/games.squalr.us/public/num-decode/icon.svg` |
