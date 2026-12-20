import { useMutation, useQuery } from "@tanstack/react-query";

import {
    QUERY_KEYS,
    disableDailyReminder,
    enableDailyReminder,
    isDailyReminderAvailable,
    isNotificationPermissionGranted,
    queryClient,
} from "@/lib";

import { showAppSettingsChange } from "./use-app-settings";

const reloadAppSettings = () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.appSettings });

/**
 * Whether the phone lets the game show notifications. It is checked again
 * whenever a screen that shows it opens and when the game comes back from the
 * phone settings, where the player may have changed it.
 */
export const useGetNotificationPermission = () =>
    useQuery({
        queryKey: QUERY_KEYS.notificationPermission,
        queryFn: isNotificationPermissionGranted,
        enabled: isDailyReminderAvailable(),
        staleTime: 0,
        refetchOnWindowFocus: true,
    });

/**
 * Turns the noon reminder on, which may open the phone's permission question.
 * The switch shows it on at once; a failed save reloads the saved choice.
 *
 * The mutation result is `true` when the phone lets the game show notifications.
 */
export const useEnableDailyReminder = () =>
    useMutation({
        mutationFn: enableDailyReminder,
        onMutate: () => showAppSettingsChange({ dailyReminderChoice: "enabled" }),
        onSuccess: (isPermissionGranted) =>
            queryClient.setQueryData(QUERY_KEYS.notificationPermission, isPermissionGranted),
        onError: reloadAppSettings,
    });

/**
 * Turns the noon reminder off. Also the answer "not now" to the invite.
 */
export const useDisableDailyReminder = () =>
    useMutation({
        mutationFn: disableDailyReminder,
        onMutate: () => showAppSettingsChange({ dailyReminderChoice: "disabled" }),
        onError: reloadAppSettings,
    });
