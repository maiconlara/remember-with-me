import { completeGameLevels } from "./game-level-state";
import { readJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";

export const getGameLevels = async (): Promise<TGameLevels> =>
    completeGameLevels(await readJson<TSavedGameLevels>(STORAGE_KEYS.GAME_LEVELS, {}));

export const saveGameLevel = async (gameId: TGameId, levelState: TGameLevelState): Promise<TGameLevels> => {
    const savedLevels = await updateJson<TSavedGameLevels>(STORAGE_KEYS.GAME_LEVELS, {}, (currentLevels) => ({
        ...currentLevels,
        [gameId]: { ...levelState, updatedAt: Date.now() },
    }));

    return completeGameLevels(savedLevels);
};
