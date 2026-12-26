import { createId } from "@/shared/utils";

import { readJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";

/**
 * Rewards as saved on the phone. `ownPhoneCode` is the entry of
 * `rewardsByPhone` that grows with the rounds played here, empty until the
 * first reward. Erasing the history also drops it, so a new code is picked.
 */
interface ISavedRewards {
    ownPhoneCode: string;
    rewardsByPhone: TRewardsByPhone;
}

export const NO_SAVED_REWARDS: ISavedRewards = { ownPhoneCode: "", rewardsByPhone: {} };

const NO_REWARDS: TRewardAmounts = { peanuts: 0, experience: 0 };

/**
 * Adds two amounts of rewards.
 */
export const addRewardAmounts = (firstAmounts: TRewardAmounts, secondAmounts: TRewardAmounts): TRewardAmounts => ({
    peanuts: firstAmounts.peanuts + secondAmounts.peanuts,
    experience: firstAmounts.experience + secondAmounts.experience,
});

/**
 * Peanuts and experience the player has, counting every phone she played on.
 */
export const sumRewards = (rewardsByPhone: TRewardsByPhone): TRewardAmounts =>
    Object.values(rewardsByPhone).reduce<TRewardAmounts>(addRewardAmounts, NO_REWARDS);

export const getRewardTotals = async (): Promise<TRewardAmounts> => {
    const { rewardsByPhone } = await readJson(STORAGE_KEYS.REWARDS, NO_SAVED_REWARDS);
    return sumRewards(rewardsByPhone);
};

/**
 * Saves the reward of a finished round.
 *
 * @returns The new totals of the player.
 */
export const addReward = async (reward: TRewardAmounts): Promise<TRewardAmounts> => {
    const { rewardsByPhone } = await updateJson(STORAGE_KEYS.REWARDS, NO_SAVED_REWARDS, (savedRewards) => {
        const ownPhoneCode = savedRewards.ownPhoneCode || createId();
        const earnedHere = savedRewards.rewardsByPhone[ownPhoneCode] ?? NO_REWARDS;

        return {
            ownPhoneCode,
            rewardsByPhone: {
                ...savedRewards.rewardsByPhone,
                [ownPhoneCode]: { ...addRewardAmounts(earnedHere, reward), updatedAt: Date.now() },
            },
        };
    });

    return sumRewards(rewardsByPhone);
};
