import { useMutation, useQuery } from "@tanstack/react-query";

import {
    DEFAULT_GAME_LEVELS,
    QUERY_KEYS,
    flushCloudSync,
    getProgressHistory,
    markDailySessionCompleted,
    queryClient,
    recordRound,
    requestCloudSync,
    resetAllProgress,
} from "@/lib";

const storeProgressInCache = (history: TProgressHistory) => queryClient.setQueryData(QUERY_KEYS.progress, history);

export const useGetProgressHistory = () => useQuery({ queryKey: QUERY_KEYS.progress, queryFn: getProgressHistory });

export const useRecordRound = () =>
    useMutation({
        mutationFn: recordRound,
        onSuccess: (history) => {
            storeProgressInCache(history);
            requestCloudSync();
        },
    });

/**
 * Marks today's training as done and sends the progress to the cloud right
 * away, since the end of the training is the moment the player expects it saved.
 */
export const useMarkDailySessionCompleted = () =>
    useMutation({
        mutationFn: markDailySessionCompleted,
        onSuccess: (history) => {
            storeProgressInCache(history);
            void flushCloudSync();
        },
    });

/**
 * Erases the history and the levels, here and in the cloud copy.
 */
export const useResetAllProgress = () =>
    useMutation({
        mutationFn: resetAllProgress,
        onSuccess: () => {
            storeProgressInCache({});
            queryClient.setQueryData(QUERY_KEYS.gameLevels, DEFAULT_GAME_LEVELS);
            void flushCloudSync();
        },
    });
