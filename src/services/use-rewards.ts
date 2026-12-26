import { useMutation, useQuery } from "@tanstack/react-query";

import { QUERY_KEYS, addReward, addRewardAmounts, getRewardTotals, queryClient, requestCloudSync } from "@/lib";

/**
 * Peanuts and experience the player has.
 */
export const useGetRewardTotals = () => useQuery({ queryKey: QUERY_KEYS.rewardTotals, queryFn: getRewardTotals });

/**
 * Returns a function that gives the player the reward of a round. The totals
 * on screen grow in the same instant, so the result card that opens next
 * already knows them, and the save runs behind. It also keeps the totals
 * loaded while a game is open, so there is always a value to grow from.
 */
export const useGrantReward = () => {
    useGetRewardTotals();

    const saveReward = useMutation({
        mutationFn: addReward,
        onSuccess: (rewardTotals) => {
            queryClient.setQueryData(QUERY_KEYS.rewardTotals, rewardTotals);
            requestCloudSync();
        },
        onError: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rewardTotals }),
    });

    return (reward: TRewardAmounts) => {
        queryClient.setQueryData<TRewardAmounts>(QUERY_KEYS.rewardTotals, (currentTotals) =>
            currentTotals ? addRewardAmounts(currentTotals, reward) : currentTotals,
        );
        saveReward.mutate(reward);
    };
};
