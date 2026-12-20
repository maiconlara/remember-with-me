import { AppState } from "react-native";

import { toDateKey } from "@/shared/utils";

import { getAppSettings, getProgressHistory, saveDailyReminderChoice } from "../storage";
import { type IDailyReminderTime, getDailyReminderTimes, isDailyReminderIdentifier } from "./daily-reminder-times";
import { type TNotificationsSdk, isNotificationsSdkAvailable, loadNotificationsSdk } from "./notifications-sdk";

const DAILY_REMINDER_CHANNEL_ID = "daily-reminder";
const DAILY_REMINDER_TITLE = "Seu treino de hoje está esperando";
const DAILY_REMINDER_BODY = "Uns minutinhos de jogos para exercitar a memória. Vamos juntos?";

let hasStartedDailyReminders = false;
let runningReminderSync: Promise<void> = Promise.resolve();

export const isDailyReminderAvailable = isNotificationsSdkAvailable;

/**
 * Creates the Android notification channel of the reminder, which names it in
 * the phone settings. Android 13 only shows the permission question once a
 * channel exists. Other systems ignore the call.
 */
const createDailyReminderChannel = (notificationsSdk: TNotificationsSdk) =>
    notificationsSdk.setNotificationChannelAsync(DAILY_REMINDER_CHANNEL_ID, {
        name: "Lembrete do treino",
        description: "Aviso ao meio-dia nos dias em que o treino ainda não foi feito.",
        importance: notificationsSdk.AndroidImportance.DEFAULT,
    });

const scheduleDailyReminder = (notificationsSdk: TNotificationsSdk, reminderTime: IDailyReminderTime) =>
    notificationsSdk.scheduleNotificationAsync({
        identifier: reminderTime.identifier,
        content: {
            title: DAILY_REMINDER_TITLE,
            body: DAILY_REMINDER_BODY,
            data: { dateKey: reminderTime.dateKey },
        },
        trigger: {
            type: notificationsSdk.SchedulableTriggerInputTypes.DATE,
            date: reminderTime.remindAt,
            channelId: DAILY_REMINDER_CHANNEL_ID,
        },
    });

/**
 * Takes out of the notification shade the reminders that no longer apply:
 * those of earlier days, and today's once the training is done or the
 * reminder was turned off.
 *
 * @param dateKeyStillDue - Day whose reminder may stay, or `null` when none may.
 */
const dismissOutdatedDailyReminders = async (notificationsSdk: TNotificationsSdk, dateKeyStillDue: string | null) => {
    const presentedNotifications = await notificationsSdk.getPresentedNotificationsAsync();

    await Promise.all(
        presentedNotifications
            .filter(({ request }) => isDailyReminderIdentifier(request.identifier))
            .filter(({ request }) => request.content.data?.dateKey !== dateKeyStillDue)
            .map(({ request }) => notificationsSdk.dismissNotificationAsync(request.identifier)),
    );
};

/**
 * Makes the scheduled reminders match the saved choice and the progress:
 * schedules the missing ones and cancels those no longer wanted, so calling it
 * again changes nothing.
 */
const reconcileDailyReminders = async () => {
    const notificationsSdk = await loadNotificationsSdk();
    if (!notificationsSdk) return;

    const [appSettings, history, scheduledRequests] = await Promise.all([
        getAppSettings(),
        getProgressHistory(),
        notificationsSdk.getAllScheduledNotificationsAsync(),
    ]);
    const now = new Date();
    const isReminderEnabled = appSettings.dailyReminderChoice === "enabled";
    const wantedReminderTimes = isReminderEnabled ? getDailyReminderTimes(history, now) : [];
    const wantedIdentifiers = new Set(wantedReminderTimes.map((reminderTime) => reminderTime.identifier));
    const scheduledIdentifiers = new Set(
        scheduledRequests.map((request) => request.identifier).filter(isDailyReminderIdentifier),
    );

    await Promise.all(
        [...scheduledIdentifiers]
            .filter((identifier) => !wantedIdentifiers.has(identifier))
            .map((identifier) => notificationsSdk.cancelScheduledNotificationAsync(identifier)),
    );

    const missingReminderTimes = wantedReminderTimes.filter(
        (reminderTime) => !scheduledIdentifiers.has(reminderTime.identifier),
    );
    if (missingReminderTimes.length > 0) {
        await createDailyReminderChannel(notificationsSdk);
        await Promise.all(
            missingReminderTimes.map((reminderTime) => scheduleDailyReminder(notificationsSdk, reminderTime)),
        );
    }

    const todayDateKey = toDateKey(now);
    const isTodayTrainingDone = history[todayDateKey]?.isDailySessionCompleted ?? false;
    await dismissOutdatedDailyReminders(
        notificationsSdk,
        isReminderEnabled && !isTodayTrainingDone ? todayDateKey : null,
    );
};

/**
 * Brings the noon reminders up to date with the choice and the progress
 * saved on the phone. Calls run one after the other, so two quick calls never
 * schedule the same day twice.
 */
export const syncDailyReminders = (): Promise<void> => {
    runningReminderSync = runningReminderSync.then(reconcileDailyReminders).catch((error: unknown) => {
        if (__DEV__) console.warn("Daily reminders could not be updated", error);
    });
    return runningReminderSync;
};

/**
 * Updates the reminders once when the game opens and again every time it
 * comes back to the screen, which also moves the window of scheduled days
 * forward. Does nothing where reminders are not available.
 */
export const startDailyReminders = () => {
    if (hasStartedDailyReminders || !isDailyReminderAvailable()) return;
    hasStartedDailyReminders = true;

    void syncDailyReminders();
    AppState.addEventListener("change", (appState) => {
        if (appState === "active") void syncDailyReminders();
    });
};

/**
 * Tells whether the phone currently lets the game show notifications.
 */
export const isNotificationPermissionGranted = async (): Promise<boolean> => {
    const notificationsSdk = await loadNotificationsSdk();
    if (!notificationsSdk) return false;

    const permission = await notificationsSdk.getPermissionsAsync();
    return permission.granted;
};

/**
 * Asks the phone for permission to show notifications, unless it was already
 * given or the phone no longer lets the game ask.
 */
const requestNotificationPermission = async (notificationsSdk: TNotificationsSdk): Promise<boolean> => {
    const currentPermission = await notificationsSdk.getPermissionsAsync();
    if (currentPermission.granted || !currentPermission.canAskAgain) return currentPermission.granted;

    const requestedPermission = await notificationsSdk.requestPermissionsAsync({
        ios: { allowAlert: true, allowSound: true, allowBadge: false },
    });
    return requestedPermission.granted;
};

/**
 * Turns the noon reminder on and asks the phone for permission to show it.
 * The reminders are scheduled even when the phone refuses, so they start
 * showing up as soon as the player allows notifications in the phone settings.
 *
 * @returns `true` when the phone lets the game show notifications.
 */
export const enableDailyReminder = async (): Promise<boolean> => {
    const notificationsSdk = await loadNotificationsSdk();
    let isPermissionGranted = false;

    if (notificationsSdk) {
        await createDailyReminderChannel(notificationsSdk);
        isPermissionGranted = await requestNotificationPermission(notificationsSdk);
    }

    await saveDailyReminderChoice("enabled");
    await syncDailyReminders();

    return isPermissionGranted;
};

/**
 * Turns the noon reminder off and cancels the scheduled ones.
 */
export const disableDailyReminder = async (): Promise<void> => {
    await saveDailyReminderChoice("disabled");
    await syncDailyReminders();
};
