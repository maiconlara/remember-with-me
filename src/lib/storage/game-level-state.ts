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
export const completeLevelState = (savedLevelState: Partial<TGameLevelState> = {}): TGameLevelState => {
    const levelState = { ...STARTING_LEVEL_STATE, ...savedLevelState };

    return { ...levelState, highestUnlockedLevel: Math.max(levelState.highestUnlockedLevel, levelState.level) };
};

export const completeGameLevels = (savedLevels: TSavedGameLevels): TGameLevels => ({
    names: completeLevelState(savedLevels.names),
    shopping: completeLevelState(savedLevels.shopping),
    phone: completeLevelState(savedLevels.phone),
    pairs: completeLevelState(savedLevels.pairs),
});
