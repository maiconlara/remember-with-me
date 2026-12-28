import { useSyncExternalStore } from "react";

import { AppState } from "react-native";

import { toDateKey } from "@/shared/utils";

const subscribeToAppState = (onAppStateChange: () => void) => {
    const appStateSubscription = AppState.addEventListener("change", onAppStateChange);
    return () => appStateSubscription.remove();
};

const getTodayKey = (): string => toDateKey(new Date());

/**
 * Key of the current day, in the `YYYY-MM-DD` format. The screens that stay
 * open in the background get the new day when the player comes back to the game.
 */
export const useGetTodayKey = (): string => useSyncExternalStore(subscribeToAppState, getTodayKey, getTodayKey);
