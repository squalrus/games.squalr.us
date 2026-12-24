# Backlog — games.squalr.us

Tracks future features, improvements, and known bugs for games.squalr.us. Items here are not committed work — they're candidates.

## Shipping a backlog item

1. Branch off `main` named for the site and target version (`squalrus-vX.Y.Z`). Never commit directly to `main`.
2. Move the entry to this folder's CHANGELOG.md with a version block (date, classification, user-facing summary). Remove it from here.
3. Update docs where reality changed (README, privacy policy, sitemap, etc.).
4. Pick the version by semver: feature → minor; bug / improvement / cleanup → patch; breaking → major.
5. Bump `version` in this folder's `package.json`.
6. Run `npm run build` in this folder as the correctness gate.
7. Commit and push the branch, then open a PR with `gh pr create`. Requires [GitHub CLI](https://cli.github.com) installed and authenticated (`gh auth login`).

## Suggested execution order

- **Effort**: S = single turn, M = full session, L = multi-session
- **Value**: H = high user impact, M = moderate, L = polish / upkeep

### Features

No open feature items.

### Improvements

| Item | Effort | Value |
|---|---|---|
| [Generic privacy policy linking to chogots.com](#generic-privacy-policy-linking-to-chogotscom) | S | M |

### Known issues

No open known issues.

### Limitations

No open limitations.

---

## Open

### Generic privacy policy linking to chogots.com
**Type:** improvement
**Why** — chogots.com now has its own, Chogots-specific privacy policy, so the full Chogots section here is a second copy that can drift.
**Notes:** Do this once chogots.com is live. Make `/privacy` generic (no ads in any game; Infinity Space collects nothing; Spored has accounts and its own policy at tryspored.com/privacy, already linked; Chogots has its own policy at chogots.com/privacy, with a link; keep the website's Google Analytics disclosure). Then change the Google Play listing's privacy URL to `https://chogots.com/privacy`. Keep the link here, since the old URL may still be cached in places.
