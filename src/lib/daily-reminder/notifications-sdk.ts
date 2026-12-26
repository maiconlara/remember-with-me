import Constants, { ExecutionEnvironment } from "expo-constants";

export type TNotificationsSdk = typeof import("expo-notifications");

let loadingNotificationsSdk: Promise<TNotificationsSdk | null> | null = null;

/**
 * Tells whether this build can schedule the noon reminder. Expo Go warns about
 * the notifications library on every start, so only development and store
 * builds load it.
 */
export const isNotificationsSdkAvailable = (): boolean =>
    Constants.executionEnvironment !== ExecutionEnvironment.StoreClient;

/**
 * Loads the notifications library once, only in builds that can use it.
 *
 * @returns `null` when this build has no noon reminder.
 */
export const loadNotificationsSdk = (): Promise<TNotificationsSdk | null> => {
    loadingNotificationsSdk ??= isNotificationsSdkAvailable() ? import("expo-notifications") : Promise.resolve(null);
    return loadingNotificationsSdk;
};
