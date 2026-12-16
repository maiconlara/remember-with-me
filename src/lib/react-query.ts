import { QueryClient } from "@tanstack/react-query";

export const QUERY_KEYS = {
    gameLevels: ["game-levels"],
    progress: ["progress"],
    appSettings: ["app-settings"],
    cloudAccount: ["cloud-account"],
    cloudSyncStatus: ["cloud-sync-status"],
    loadingScreenImages: ["preloaded-images", "loading-screen"],
    screenImages: ["preloaded-images", "screens"],
    gameImages: ["preloaded-images", "games"],
} as const;

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 0,
            staleTime: Infinity,
            gcTime: Infinity,
            refetchOnWindowFocus: false,
        },
    },
});
