/**
 * Peanuts (the coin of the game) and experience points. The same shape is used
 * for what one round gives and for everything the player has.
 */
type TRewardAmounts = {
    peanuts: number;
    experience: number;
};

/**
 * Everything earned on one phone. `updatedAt` is when it last grew
 * (milliseconds since 1970).
 */
type TPhoneRewards = TRewardAmounts & { updatedAt: number };

/**
 * Rewards of the player, kept apart for each phone she played on, under a
 * random code each phone picks for itself. The amounts of a phone only grow,
 * so two copies merge by keeping the larger amounts of each phone, and what
 * was earned on two phones adds up without counting anything twice.
 */
type TRewardsByPhone = Record<string, TPhoneRewards>;
