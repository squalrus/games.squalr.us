// The game's enums, as the backend returns them (chogots repo: ChogotSpecies, LifeStage).
// Anything unknown (a species or stage added to the game later) is drawn as Mochi.

export const SPECIES = [
  { id: 0, key: 'mochi', name: 'Mochi', trait: 'the original' },
  { id: 1, key: 'sprig', name: 'Sprig', trait: 'leaf sprout' },
  { id: 2, key: 'hopli', name: 'Hopli', trait: 'long ears' },
  { id: 3, key: 'floof', name: 'Floof', trait: 'fur tuft' },
  { id: 4, key: 'dotti', name: 'Dotti', trait: 'antenna and spots' },
  { id: 5, key: 'flit', name: 'Flit', trait: 'wings' },
  { id: 6, key: 'tabbo', name: 'Tabbo', trait: 'cat ears and stripes' },
];

// LifeStage ints: Stage2 = 0 (grown-up), Egg = 1, Stage1 = 2 (hatchling), Deceased = 3.
export const STAGE_GROWN = 0;
export const STAGE_HATCHLING = 2;
export const STAGE_PASSED = 3;

export function isPassed(lifeStage) {
  return lifeStage === STAGE_PASSED;
}

export function speciesInfo(id) {
  return SPECIES.find((s) => s.id === id) || SPECIES[0];
}

export function isHatchling(lifeStage) {
  return lifeStage === STAGE_HATCHLING;
}

export function stageName(lifeStage) {
  return isHatchling(lifeStage) ? 'Hatchling' : 'Grown-up';
}

// Sprite sheet for a species at a stage: 8 columns x 2 rows of square cells,
// 12px for hatchlings and 16px for grown-ups. Mochi's sheets predate the species naming.
export function sheetFor(speciesId, lifeStage) {
  const s = speciesInfo(speciesId);
  const hatchling = isHatchling(lifeStage);
  let name;
  if (s.key === 'mochi') name = hatchling ? 'creature_hatchling_stage1' : 'creature_sprout_stage2';
  else name = `creature_${s.key}_${hatchling ? 'stage1' : 'stage2'}`;
  return { name, src: `/chogots/${name}.png`, frame: hatchling ? 12 : 16 };
}
