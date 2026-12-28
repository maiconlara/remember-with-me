import { useMutation, useQuery } from "@tanstack/react-query";

import {
    DEFAULT_GAME_LEVELS,
    NO_SAVED_OUTFITS,
    QUERY_KEYS,
    flushCloudSync,
    getProgressHistory,
    markDailySessionCompleted,
    markTrainingPrizeReceived,
    queryClient,
    recordRound,
    requestCloudSync,
    resetAllProgress,
    saveCompletedTrainingSteps,
    sumRewards,
    syncDailyReminders,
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
 * Saves how many games of today's training are done.
 */
export const useSaveCompletedTrainingSteps = () =>
    useMutation({
        mutationFn: saveCompletedTrainingSteps,
        onSuccess: (history) => {
            storeProgressInCache(history);
            requestCloudSync();
        },
    });

/**
 * Remembers that the chest of today's training was opened, so its prize is
 * given only once a day.
 */
export const useMarkTrainingPrizeReceived = () =>
    useMutation({
        mutationFn: markTrainingPrizeReceived,
        onSuccess: (history) => {
            storeProgressInCache(history);
            requestCloudSync();
        },
    });

/**
 * Marks today's training as done, cancels today's noon reminder and sends the
 * progress to the cloud right away, since the end of the training is the
 * moment the player expects it saved.
 */
export const useMarkDailySessionCompleted = () =>
    useMutation({
        mutationFn: markDailySessionCompleted,
        onSuccess: (history) => {
            storeProgressInCache(history);
            void syncDailyReminders();
            void flushCloudSync();
        },
    });

/**
 * Erases the history, the levels, the rewards and the accessories, here and in
 * the cloud copy. Today's noon reminder comes back, since the training of today
 * is erased too.
 */
export const useResetAllProgress = () =>
    useMutation({
        mutationFn: resetAllProgress,
        onSuccess: () => {
            storeProgressInCache({});
            queryClient.setQueryData(QUERY_KEYS.gameLevels, DEFAULT_GAME_LEVELS);
            queryClient.setQueryData(QUERY_KEYS.rewardTotals, sumRewards({}));
            queryClient.setQueryData(QUERY_KEYS.outfits, NO_SAVED_OUTFITS);
            void syncDailyReminders();
            void flushCloudSync();
        },
    });
