export interface IPlayerLevel {
    level: number;
    levelExperience: number;
    levelGoal: number;
}

const FIRST_LEVEL_GOAL = 100;
const GOAL_GROWTH_PER_LEVEL = 50;

/**
 * Experience needed to go from a player level to the next. The first level
 * comes up halfway through the first training, and each one after it asks for
 * a little more.
 */
const getLevelGoal = (level: number): number => FIRST_LEVEL_GOAL + (level - 1) * GOAL_GROWTH_PER_LEVEL;

/**
 * Player level reached with all the experience earned so far. It is separate
 * from the difficulty level of each game.
 *
 * @returns The level, the experience earned inside it and how much it takes to
 *          reach the next one.
 */
export const getPlayerLevel = (experience: number): IPlayerLevel => {
    let level = 1;
    let levelExperience = experience;

    while (levelExperience >= getLevelGoal(level)) {
        levelExperience -= getLevelGoal(level);
        level += 1;
    }

    return { level, levelExperience, levelGoal: getLevelGoal(level) };
};

/**
 * States the experience bar goes through when a round ends: straight to the
 * new amount or, when the player goes up a level, full, then empty on the new
 * level, then the amount left over. A round never gives enough experience to
 * go up two levels.
 */
export const getExperienceBarSteps = (experienceBefore: number, experienceAfter: number): IPlayerLevel[] => {
    const levelBefore = getPlayerLevel(experienceBefore);
    const levelAfter = getPlayerLevel(experienceAfter);

    if (levelBefore.level === levelAfter.level) return [levelAfter];

    return [
        { ...levelBefore, levelExperience: levelBefore.levelGoal },
        { ...levelAfter, levelExperience: 0 },
        levelAfter,
    ];
};
