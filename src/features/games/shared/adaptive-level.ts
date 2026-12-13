const CORRECT_STREAK_TO_LEVEL_UP = 2;

export interface IAdaptiveLevelStep {
    levelState: TGameLevelState;
    correctStreak: number;
}

export const clampLevelState = (levelState: TGameLevelState, maxLevel: number): TGameLevelState => ({
    ...levelState,
    level: Math.min(Math.max(levelState.level, 1), maxLevel),
});

/**
 * Applies a finished round to the difficulty of a game.
 *
 * While calibrating (no mistake yet) every right round raises the level, so
 * the game climbs fast to the player's limit. After the first mistake the
 * level goes up after two right rounds in a row and down after one mistake,
 * which keeps her succeeding about 70% of the time.
 *
 * @param currentStep - Level state plus the right rounds in a row so far.
 * @param isCorrect - Whether the round that just finished was right.
 * @param maxLevel - Highest level of the game.
 * @returns The level state and streak for the next round.
 */
export const getNextLevelStep = (
    currentStep: IAdaptiveLevelStep,
    isCorrect: boolean,
    maxLevel: number,
): IAdaptiveLevelStep => {
    const { levelState, correctStreak } = currentStep;
    const { level, isCalibrating } = levelState;

    if (!isCorrect) {
        return { levelState: { level: Math.max(1, level - 1), isCalibrating: false }, correctStreak: 0 };
    }

    if (isCalibrating) {
        return { levelState: { level: Math.min(maxLevel, level + 1), isCalibrating: true }, correctStreak: 0 };
    }

    const nextStreak = correctStreak + 1;

    if (nextStreak < CORRECT_STREAK_TO_LEVEL_UP) {
        return { levelState, correctStreak: nextStreak };
    }

    return { levelState: { level: Math.min(maxLevel, level + 1), isCalibrating: false }, correctStreak: 0 };
};
