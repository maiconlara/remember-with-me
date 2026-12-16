import { useMutation, useQuery } from "@tanstack/react-query";

import { QUERY_KEYS, getGameLevels, queryClient, requestCloudSync, saveGameLevel } from "@/lib";

interface ISaveGameLevelVariables {
    gameId: TGameId;
    levelState: TGameLevelState;
}

export const useGetGameLevels = () => useQuery({ queryKey: QUERY_KEYS.gameLevels, queryFn: getGameLevels });

export const useSaveGameLevel = () =>
    useMutation({
        mutationFn: ({ gameId, levelState }: ISaveGameLevelVariables) => saveGameLevel(gameId, levelState),
        onSuccess: (gameLevels) => {
            queryClient.setQueryData(QUERY_KEYS.gameLevels, gameLevels);
            requestCloudSync();
        },
    });
