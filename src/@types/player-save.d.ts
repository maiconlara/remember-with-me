type TSavedGameLevels = Partial<Record<TGameId, Partial<TGameLevelState>>>;

/**
 * The player's progress as one copy, the same on the phone and in the cloud.
 *
 * `resetAt` is when the history was last erased (milliseconds since 1970, 0
 * when never), so data saved before it is dropped when two copies merge.
 */
type TPlayerSave = {
    gameLevels: TSavedGameLevels;
    progress: TProgressHistory;
    rewards: TRewardsByPhone;
    outfits: TSavedOutfits;
    resetAt: number;
};
