export const MAX_STARS_PER_LEVEL = 3;
export const STARS_TO_OPEN_NEXT_LEVEL = 2;

const ALMOST_PERFECT_STARS = 2;
const FINISHED_ROUND_STARS = 1;

export const getLevelStars = (levelState: TGameLevelState, level: number): number =>
    levelState.starsByLevel[level - 1] ?? 0;

export const countEarnedStars = (levelState: TGameLevelState): number =>
    levelState.starsByLevel.reduce((total, stars) => total + stars, 0);

export const isLevelUnlocked = (levelState: TGameLevelState, level: number): boolean =>
    level >= 1 && level <= levelState.highestUnlockedLevel;

/**
 * A round with every star is the one the daily training counts as right.
 */
export const isPerfectRound = (roundStars: number): boolean => roundStars === MAX_STARS_PER_LEVEL;

/**
 * Stars of a finished round from its mistakes: three with none, two with a
 * single one and one for reaching the end.
 *
 * @param mistakes - Mistakes in the game's own unit (wrong names, digits out
 *                   of place, items forgotten or tapped by mistake).
 */
export const getStarsFromMistakes = (mistakes: number): number => {
    if (mistakes <= 0) return MAX_STARS_PER_LEVEL;
    return mistakes === 1 ? ALMOST_PERFECT_STARS : FINISHED_ROUND_STARS;
};

/**
 * Records a finished round on the level picker. The level keeps its best
 * result, and two stars or more open the next level. Stars and open levels
 * are never taken away.
 *
 * @param levelState - Saved state of the game.
 * @param playedLevel - Level of the round that just finished.
 * @param roundStars - Stars the round earned, from 1 to 3.
 * @param maxLevel - Highest level of the game.
 */
export const addRoundToLevelProgress = (
    levelState: TGameLevelState,
    playedLevel: number,
    roundStars: number,
    maxLevel: number,
): TGameLevelState => {
    const starsByLevel = Array.from({ length: Math.max(levelState.starsByLevel.length, playedLevel) }, (_, index) => {
        const bestStars = levelState.starsByLevel[index] ?? 0;
        return index === playedLevel - 1 ? Math.max(bestStars, roundStars) : bestStars;
    });
    const opensNextLevel = roundStars >= STARS_TO_OPEN_NEXT_LEVEL;

    return {
        ...levelState,
        starsByLevel,
        highestUnlockedLevel: opensNextLevel
            ? Math.min(Math.max(levelState.highestUnlockedLevel, playedLevel + 1), maxLevel)
            : levelState.highestUnlockedLevel,
    };
};

/**
 * Applies a round played from the level picker. Besides the stars, a perfect
 * round above the training level lifts the training to it, so the daily
 * training never stays below what she already proved she can do.
 *
 * @returns The new state and the level offered next: the following level
 *          when the round opened it, the same level otherwise.
 */
export const applyChosenLevelRound = (
    levelState: TGameLevelState,
    playedLevel: number,
    roundStars: number,
    maxLevel: number,
): { levelState: TGameLevelState; nextLevel: number } => {
    const progressedState = addRoundToLevelProgress(levelState, playedLevel, roundStars, maxLevel);
    const trainingLevel = isPerfectRound(roundStars)
        ? Math.max(progressedState.level, playedLevel)
        : progressedState.level;

    return {
        levelState: { ...progressedState, level: trainingLevel },
        nextLevel:
            roundStars >= STARS_TO_OPEN_NEXT_LEVEL
                ? Math.min(playedLevel + 1, progressedState.highestUnlockedLevel)
                : playedLevel,
    };
};
