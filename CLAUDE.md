## Repo layout

Two standalone sites, each with its own `package.json`, lockfile, `CHANGELOG.md` and Azure Static Web App workflow:

- `apps/games.squalr.us/`: games.squalr.us (studio site)
- `apps/chogots.com/`: chogots.com (Chogots site)

Run npm commands from the site's folder. Don't add shared packages or workspaces; copy files between sites instead (see `README.md`).

## Version tracking

Each site has its own version, in its `package.json` (the `"version"` field), and its own `CHANGELOG.md`. A change bumps the version and adds a CHANGELOG entry for each site it touches.

Branches and PRs are named after the site and version: `squalrus-v0.4.0`, `chogots-v0.1.0`. A change to repo-level files only (root README, CLAUDE.md, `docs/`) rides along with the next site release.

## Working with the backlog

`apps/games.squalr.us/BACKLOG.md` tracks proposed work for games.squalr.us. Items are candidates, not commitments. chogots.com has no backlog file; its changes are asked for directly.

When shipping a backlog item (or any change): branch off `main` as `<site>-vX.Y.Z`, move the entry to that site's CHANGELOG.md, bump `version` in that site's package.json, build, commit, push, then open a PR with `gh pr create`. Requires [GitHub CLI](https://cli.github.com) installed and authenticated (`gh auth login`).
