import { readJson, removeJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";

type TSavedGameLevels = Partial<Record<TGameId, Partial<TGameLevelState>>>;

const STARTING_LEVEL_STATE: TGameLevelState = {
    level: 2,
    isCalibrating: true,
    highestUnlockedLevel: 2,
    starsByLevel: [],
};

export const DEFAULT_GAME_LEVELS: TGameLevels = {
    names: STARTING_LEVEL_STATE,
    shopping: STARTING_LEVEL_STATE,
    phone: STARTING_LEVEL_STATE,
    pairs: STARTING_LEVEL_STATE,
};

/**
 * Fills the fields a saved game state may lack, such as the level progress
 * of saves made before the level picker existed. Every level the training
 * already reached counts as unlocked.
 */
const completeLevelState = (savedLevelState: Partial<TGameLevelState> = {}): TGameLevelState => {
    const levelState = { ...STARTING_LEVEL_STATE, ...savedLevelState };

    return { ...levelState, highestUnlockedLevel: Math.max(levelState.highestUnlockedLevel, levelState.level) };
};

const completeGameLevels = (savedLevels: TSavedGameLevels): TGameLevels => ({
    names: completeLevelState(savedLevels.names),
    shopping: completeLevelState(savedLevels.shopping),
    phone: completeLevelState(savedLevels.phone),
    pairs: completeLevelState(savedLevels.pairs),
});

export const getGameLevels = async (): Promise<TGameLevels> =>
    completeGameLevels(await readJson<TSavedGameLevels>(STORAGE_KEYS.GAME_LEVELS, {}));

export const saveGameLevel = async (gameId: TGameId, levelState: TGameLevelState): Promise<TGameLevels> => {
    const savedLevels = await updateJson<TSavedGameLevels>(STORAGE_KEYS.GAME_LEVELS, {}, (currentLevels) => ({
        ...currentLevels,
        [gameId]: levelState,
    }));

    return completeGameLevels(savedLevels);
};

export const resetGameLevels = async (): Promise<TGameLevels> => {
    await removeJson(STORAGE_KEYS.GAME_LEVELS);
    return DEFAULT_GAME_LEVELS;
};
