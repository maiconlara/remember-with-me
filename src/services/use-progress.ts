import { useMutation, useQuery } from "@tanstack/react-query";

import {
    QUERY_KEYS,
    clearProgressHistory,
    getProgressHistory,
    markDailySessionCompleted,
    queryClient,
    recordRound,
} from "@/lib";

const storeProgressInCache = (history: TProgressHistory) => queryClient.setQueryData(QUERY_KEYS.progress, history);

export const useGetProgressHistory = () => useQuery({ queryKey: QUERY_KEYS.progress, queryFn: getProgressHistory });

export const useRecordRound = () =>
    useMutation({
        mutationFn: recordRound,
        onSuccess: storeProgressInCache,
    });

export const useMarkDailySessionCompleted = () =>
    useMutation({
        mutationFn: markDailySessionCompleted,
        onSuccess: storeProgressInCache,
    });

export const useClearProgressHistory = () =>
    useMutation({
        mutationFn: clearProgressHistory,
        onSuccess: storeProgressInCache,
    });
