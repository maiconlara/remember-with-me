import { AppState, Platform } from "react-native";

import { QueryClient, focusManager } from "@tanstack/react-query";

export const QUERY_KEYS = {
    gameLevels: ["game-levels"],
    progress: ["progress"],
    rewardTotals: ["reward-totals"],
    outfits: ["outfits"],
    appSettings: ["app-settings"],
    notificationPermission: ["notification-permission"],
    cloudAccount: ["cloud-account"],
    cloudSyncStatus: ["cloud-sync-status"],
    loadingScreenImages: ["preloaded-images", "loading-screen"],
    screenImages: ["preloaded-images", "screens"],
    gameImages: ["preloaded-images", "games"],
    preparedRounds: ["prepared-rounds"],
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

if (Platform.OS !== "web") {
    focusManager.setEventListener((setFocused) => {
        const appStateSubscription = AppState.addEventListener("change", (appState) =>
            setFocused(appState === "active"),
        );
        return () => appStateSubscription.remove();
    });
}
