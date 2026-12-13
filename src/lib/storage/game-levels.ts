import { readJson, removeJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";

const STARTING_LEVEL_STATE: TGameLevelState = { level: 2, isCalibrating: true };

export const DEFAULT_GAME_LEVELS: TGameLevels = {
    names: STARTING_LEVEL_STATE,
    shopping: STARTING_LEVEL_STATE,
    phone: STARTING_LEVEL_STATE,
    places: STARTING_LEVEL_STATE,
};

export const getGameLevels = async (): Promise<TGameLevels> => ({
    ...DEFAULT_GAME_LEVELS,
    ...(await readJson<Partial<TGameLevels>>(STORAGE_KEYS.GAME_LEVELS, {})),
});

export const saveGameLevel = (gameId: TGameId, levelState: TGameLevelState): Promise<TGameLevels> =>
    updateJson(STORAGE_KEYS.GAME_LEVELS, DEFAULT_GAME_LEVELS, (currentLevels) => ({
        ...DEFAULT_GAME_LEVELS,
        ...currentLevels,
        [gameId]: levelState,
    }));

export const resetGameLevels = async (): Promise<TGameLevels> => {
    await removeJson(STORAGE_KEYS.GAME_LEVELS);
    return DEFAULT_GAME_LEVELS;
};
