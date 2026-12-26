interface IFinishedRound {
    level: number;
    stars: number;
    isVictory: boolean;
}

const VICTORY_PEANUTS = 10;
const EXTRA_PEANUTS_PER_LEVEL = 2;
const EXPERIENCE_PER_STAR = 10;

/**
 * What a finished round gives. Peanuts are the prize of a victory, and harder
 * levels pay more. Experience comes from every round, so the player moves
 * forward even when something was missed.
 *
 * @param round.stars - Stars the round earned, from 1 to 3.
 */
export const getRoundReward = ({ level, stars, isVictory }: IFinishedRound): TRewardAmounts => ({
    peanuts: isVictory ? VICTORY_PEANUTS + (level - 1) * EXTRA_PEANUTS_PER_LEVEL : 0,
    experience: stars * EXPERIENCE_PER_STAR,
});
