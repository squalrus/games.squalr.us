# Backlog

Candidates, not commitments. [How scoring, sorting, and shipping work](#backlog-rules)

Tracks future features, improvements, and known bugs for games.squalr.us. Items here are not committed work — they're candidates.

## 🎯 Next up

No open items.

---

## 🧭 By domain

### Privacy & Legal

No open items.

### Games & Content

No open items.

### Site & Build

No open items.

---

## 📝 Open

---

## Backlog rules

### Scoring and order

Items are grouped by primary domain, with one table per domain covering every item type.

- **Score**: (value points × 2) + effort points + 1 for each open item that lists this one under Depends + 20 if Now is set. Higher goes first.
- **Ref**: a permanent ID such as `R12`, assigned in the order items were added. Never renumber or reuse one.
- **Type**: feature | improvement | bug | cleanup | known issue | limitation
- **Effort**: S = single turn (5), M = full session (3), L = a few sessions (1), XL = too big to start; split it first (0)
- **Value**: H = high user impact (5), M = moderate (3), L = polish / upkeep (1)
- **Depends**: Ref(s) of other open backlog items that must ship first, or `—`. An item with anything here is blocked.
- **Now**: a short reason the item can't wait, such as `security`, `broken`, or `due 2027-01-15`; otherwise `—`. If a Now item is blocked, the items blocking it become Now too (`blocks R12`).
- **Sort rule**: score (high→low), then effort (S→XL), then value (H→L), then number of dependencies (fewest first). Applied within each domain table.
- **Next up**: the first five unblocked items across all domains, by the same sort rule.
- **Large items**: L items can be started as they are. Split an XL item into S, M, and L items before starting it, so each piece gets its own score.

After editing by hand, run `/refresh-backlog` to update scores, order, and Next up.

### Shipping a backlog item

1. Branch off `main` named for the site and target version (`squalrus-vX.Y.Z`). Never commit directly to `main`.
2. Move the entry to this folder's CHANGELOG.md with a version block (date, classification, user-facing summary). Remove it from here.
3. Update docs where reality changed (README, privacy policy, sitemap, etc.).
4. Pick the version by semver: feature → minor; bug / improvement / cleanup → patch; breaking → major.
5. Bump `version` in this folder's `package.json`.
6. Run `npm run build` in this folder as the correctness gate.
7. Commit and push the branch, then open a PR with `gh pr create`. Requires [GitHub CLI](https://cli.github.com) installed and authenticated (`gh auth login`).
