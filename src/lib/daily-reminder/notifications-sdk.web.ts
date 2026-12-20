import type { TNotificationsSdk } from "./notifications-sdk";

export type { TNotificationsSdk };

/**
 * A browser cannot show a notification on a later day with the game closed,
 * so the web version has no noon reminder.
 */
export const isNotificationsSdkAvailable = (): boolean => false;

export const loadNotificationsSdk = (): Promise<TNotificationsSdk | null> => Promise.resolve(null);
