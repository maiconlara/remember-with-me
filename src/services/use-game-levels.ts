import { useMutation, useQuery } from "@tanstack/react-query";

import { QUERY_KEYS, getGameLevels, queryClient, resetGameLevels, saveGameLevel } from "@/lib";

interface ISaveGameLevelVariables {
    gameId: TGameId;
    levelState: TGameLevelState;
}

const storeGameLevelsInCache = (gameLevels: TGameLevels) => queryClient.setQueryData(QUERY_KEYS.gameLevels, gameLevels);

export const useGetGameLevels = () => useQuery({ queryKey: QUERY_KEYS.gameLevels, queryFn: getGameLevels });

export const useSaveGameLevel = () =>
    useMutation({
        mutationFn: ({ gameId, levelState }: ISaveGameLevelVariables) => saveGameLevel(gameId, levelState),
        onSuccess: storeGameLevelsInCache,
    });

export const useResetGameLevels = () =>
    useMutation({
        mutationFn: resetGameLevels,
        onSuccess: storeGameLevelsInCache,
    });
