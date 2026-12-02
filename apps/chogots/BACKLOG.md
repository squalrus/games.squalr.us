# Backlog — chogots.com

Tracks future features, improvements, and known bugs for chogots.com. Items here are not committed work — they're candidates.

## Shipping a backlog item

1. Branch off `main` named for the site and target version (`chogots-vX.Y.Z`). Never commit directly to `main`.
2. Move the entry to this folder's CHANGELOG.md with a version block (date, classification, user-facing summary). Remove it from here.
3. Update docs where reality changed (README, privacy policy, etc.).
4. Pick the version by semver: feature → minor; bug / improvement / cleanup → patch; breaking → major.
5. Bump `version` in this folder's `package.json`.
6. Run `npm run build` in this folder as the correctness gate.
7. Commit and push the branch, then open a PR with `gh pr create`. Requires [GitHub CLI](https://cli.github.com) installed and authenticated (`gh auth login`).

## Suggested execution order

- **Effort**: S = single turn, M = full session, L = multi-session
- **Value**: H = high user impact, M = moderate, L = polish / upkeep

### Features

| Item | Effort | Value |
|---|---|---|
| [Google Analytics measurement ID](#google-analytics-measurement-id) | S | M |

### Improvements

| Item | Effort | Value |
|---|---|---|
| [Check the live sections against real data](#check-the-live-sections-against-real-data) | S | H |
| [Deploy only when chogots.com changes](#deploy-only-when-chogotscom-changes) | S | M |

### Known issues

No open known issues.

### Limitations

No open limitations.

---

## Open

### Check the live sections against real data
**Type:** improvement
**Why** — Until the two Supabase functions (`get_showcase_chogots`, `get_site_stats`) are applied, the site has only been seen with `?mock` data and its fallbacks. The real responses may differ in shape or size from the mock.
**Notes:** After applying the SQL, load chogots.com without `?mock` and check: the yard draws real chogots with the right species and stage, the caption count matches `active_chogots`, the totals tiles show sensible numbers, and no totals number overflows its tile (the fix sizes the number to the tile width; check a narrow window too). Expect empty data at first, since Editor saves are filtered out: the yard should say "Nobody's out right now" and Totals "Counting starts now".

### Deploy only when chogots.com changes
**Type:** improvement
**Why** — The workflow Azure commits when the Static Web App is connected to GitHub has no path filters, so it rebuilds and redeploys chogots.com on every push to `main`, including games.squalr.us-only changes.
**Notes:** Once Azure has committed its `azure-static-web-apps-*.yml` to `main`, add `paths: ["apps/chogots/**", "<that workflow file>"]` to its `push` and `pull_request` triggers, matching the games.squalr.us workflow. Check its `app_location` is `apps/chogots` and `output_location` is `dist`.

### Google Analytics measurement ID
**Type:** feature
**Why** — chogots.com gets its own GA4 property, separate from games.squalr.us. The privacy page already says the site uses Google Analytics.
**Notes:** Create the GA4 property, then set `VITE_GA_ID=G-…` in `apps/chogots/.env`. `src/lib/analytics.js` only loads the tag in production builds when the ID is set.
