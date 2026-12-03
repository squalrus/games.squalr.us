# Squalrus Games sites

This repo holds two separate websites, each a standalone Vite + React app with its own dependencies, version, changelog and Azure Static Web App.

| Folder | Site | Deploy workflow |
|---|---|---|
| [`apps/games.squalr.us/`](apps/games.squalr.us/) | [games.squalr.us](https://games.squalr.us): the Squalrus Games studio site | `.github/workflows/azure-static-web-apps-jolly-cliff-050e71a1e.yml` |
| [`apps/chogots.com/`](apps/chogots.com/) | [chogots.com](https://chogots.com): the Chogots site, with live chogots and community totals | `.github/workflows/azure-static-web-apps-ashy-cliff-0112c861e.yml` |

Each workflow builds only its own folder and only runs when that folder (or the workflow) changes.

`docs/` holds studio release-planning docs (store listings, game bios, LinkedIn kit). They aren't part of either site.

## Develop locally

Run commands from the site's folder:

```shell
cd apps/games.squalr.us
npm install
npm run dev
```

## Shared assets

The sites don't share code or files. Where both need the same thing (the Chogots art in `public/chogots/`), each keeps its own copy. The art's source of truth is the Chogots game repo's `Assets/Art/Chogots/Generated/` (take it from that repo's `main`). Files keep the game's names, so a re-sync is a straight copy: `cmp` each site's `public/chogots/*.png` against the game's file of the same name, and copy over what changed. When the game drops or renames a sprite, update the code that references it.
