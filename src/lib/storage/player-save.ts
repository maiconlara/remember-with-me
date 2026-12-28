import { removeJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";
import { NO_SAVED_OUTFITS } from "./outfits";
import {
    mergeProgressHistories,
    mergeRewardsByPhone,
    mergeSavedGameLevels,
    mergeSavedOutfits,
} from "./player-save-merge";
import { NO_SAVED_REWARDS } from "./rewards";

type TProgressReset = { resetAt: number };

const NO_PROGRESS_RESET: TProgressReset = { resetAt: 0 };

/**
 * Merges a copy of the progress from the cloud into the one on the phone and
 * saves the result. An erase done on another phone also erases this one.
 *
 * @returns The merged progress, as now saved on the phone.
 */
export const mergeRemoteSaveIntoLocal = async (remoteSave: TPlayerSave): Promise<TPlayerSave> => {
    const { resetAt } = await updateJson(STORAGE_KEYS.PROGRESS_RESET, NO_PROGRESS_RESET, (localReset) => ({
        resetAt: Math.max(localReset.resetAt, remoteSave.resetAt),
    }));
    const gameLevels = await updateJson<TSavedGameLevels>(STORAGE_KEYS.GAME_LEVELS, {}, (localLevels) =>
        mergeSavedGameLevels(localLevels, remoteSave.gameLevels, resetAt),
    );
    const progress = await updateJson<TProgressHistory>(STORAGE_KEYS.PROGRESS, {}, (localHistory) =>
        mergeProgressHistories(localHistory, remoteSave.progress, resetAt),
    );
    const { rewardsByPhone } = await updateJson(STORAGE_KEYS.REWARDS, NO_SAVED_REWARDS, (localRewards) => ({
        ...localRewards,
        rewardsByPhone: mergeRewardsByPhone(localRewards.rewardsByPhone, remoteSave.rewards, resetAt),
    }));
    const outfits = await updateJson(STORAGE_KEYS.OUTFITS, NO_SAVED_OUTFITS, (localOutfits) =>
        mergeSavedOutfits(localOutfits, remoteSave.outfits, resetAt),
    );

    return { gameLevels, progress, rewards: rewardsByPhone, outfits, resetAt };
};

/**
 * Erases the levels, the history, the rewards and the accessories, and records
 * when, so an older copy in the cloud does not bring them back.
 */
export const resetAllProgress = async (): Promise<void> => {
    await updateJson(STORAGE_KEYS.PROGRESS_RESET, NO_PROGRESS_RESET, () => ({ resetAt: Date.now() }));
    await removeJson(STORAGE_KEYS.GAME_LEVELS);
    await removeJson(STORAGE_KEYS.PROGRESS);
    await removeJson(STORAGE_KEYS.REWARDS);
    await removeJson(STORAGE_KEYS.OUTFITS);
};
