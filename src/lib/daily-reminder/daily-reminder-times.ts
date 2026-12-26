import { toDateKey } from "@/shared/utils";

/**
 * One noon reminder the phone should keep scheduled.
 *
 * `remindAt` is when it shows up, in milliseconds since 1970, and `dateKey`
 * is its day in the `YYYY-MM-DD` format.
 */
export interface IDailyReminderTime {
    identifier: string;
    remindAt: number;
    dateKey: string;
}

export const DAILY_REMINDER_HOUR = 12;

const DAILY_REMINDER_DAY_COUNT = 30;
const DAILY_REMINDER_ID_PREFIX = "daily-reminder-";

export const isDailyReminderIdentifier = (identifier: string): boolean =>
    identifier.startsWith(DAILY_REMINDER_ID_PREFIX);

/**
 * Lists the noon reminders of the next days, leaving out a noon that has
 * already passed and today once its training is done. The time is part of the
 * identifier, so a reminder scheduled before the phone changed time zone no
 * longer matches and gets replaced.
 *
 * @param history - Progress of the player, to know whether today's training is done.
 * @param now - Current date, injected to keep the function deterministic.
 * @returns The reminders, soonest first.
 */
export const getDailyReminderTimes = (history: TProgressHistory, now: Date): IDailyReminderTime[] => {
    const todayDateKey = toDateKey(now);
    const isTodayTrainingDone = history[todayDateKey]?.isDailySessionCompleted ?? false;

    return Array.from(
        { length: DAILY_REMINDER_DAY_COUNT },
        (_, dayOffset) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset, DAILY_REMINDER_HOUR),
    )
        .filter((reminderDate) => reminderDate.getTime() > now.getTime())
        .filter((reminderDate) => !isTodayTrainingDone || toDateKey(reminderDate) !== todayDateKey)
        .map((reminderDate) => {
            const dateKey = toDateKey(reminderDate);
            const remindAt = reminderDate.getTime();
            return { identifier: `${DAILY_REMINDER_ID_PREFIX}${dateKey}-${remindAt}`, remindAt, dateKey };
        });
};
