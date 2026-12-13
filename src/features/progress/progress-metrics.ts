import { getLastDateKeys, toDateKey } from "@/shared/utils";

const MONTH_DAY_COUNT = 30;
const WEEK_DAY_COUNT = 7;
const MS_PER_MINUTE = 60_000;

export interface IDailyValue {
    dateKey: string;
    value: number | null;
}

export interface IGamePeriodSummary {
    rounds: number;
    correctRounds: number;
    accuracyPercent: number | null;
    bestCorrectMeasure: number | null;
}

export interface IOverallPeriodSummary {
    daysPlayed: number;
    completedSessions: number;
    minutesPlayed: number;
}

export interface IReportPeriods {
    monthDateKeys: string[];
    currentWeekDateKeys: string[];
    previousWeekDateKeys: string[];
}

export const getReportPeriods = (today: Date): IReportPeriods => {
    const lastTwoWeeks = getLastDateKeys(WEEK_DAY_COUNT * 2, today);

    return {
        monthDateKeys: getLastDateKeys(MONTH_DAY_COUNT, today),
        previousWeekDateKeys: lastTwoWeeks.slice(0, WEEK_DAY_COUNT),
        currentWeekDateKeys: lastTwoWeeks.slice(WEEK_DAY_COUNT),
    };
};

export const hasPlayedOn = (dayLog: TDayLog | undefined): boolean =>
    Object.values(dayLog?.games ?? {}).some((stats) => (stats?.rounds ?? 0) > 0);

/**
 * Daily value plotted for a game: the biggest memory load she got right that
 * day (names, items, digits or objects), or `null` when she did not play it.
 */
export const getDailyGameValue = (stats: TGameDayStats | undefined): number | null =>
    stats && stats.rounds > 0 ? stats.bestCorrectMeasure : null;

export const buildDailyGameSeries = (history: TProgressHistory, gameId: TGameId, dateKeys: string[]): IDailyValue[] =>
    dateKeys.map((dateKey) => ({ dateKey, value: getDailyGameValue(history[dateKey]?.games[gameId]) }));

export const summarizeGamePeriod = (
    history: TProgressHistory,
    gameId: TGameId,
    dateKeys: string[],
): IGamePeriodSummary => {
    const periodStats = dateKeys
        .map((dateKey) => history[dateKey]?.games[gameId])
        .filter((stats): stats is TGameDayStats => Boolean(stats && stats.rounds > 0));

    const rounds = periodStats.reduce((total, stats) => total + stats.rounds, 0);
    const correctRounds = periodStats.reduce((total, stats) => total + stats.correctRounds, 0);
    const bestCorrectMeasure = periodStats.reduce((best, stats) => Math.max(best, stats.bestCorrectMeasure), 0);

    return {
        rounds,
        correctRounds,
        accuracyPercent: rounds > 0 ? Math.round((correctRounds / rounds) * 100) : null,
        bestCorrectMeasure: rounds > 0 ? bestCorrectMeasure : null,
    };
};

export const summarizeOverallPeriod = (history: TProgressHistory, dateKeys: string[]): IOverallPeriodSummary => {
    const dayLogs = dateKeys.map((dateKey) => history[dateKey]).filter((dayLog): dayLog is TDayLog => Boolean(dayLog));

    const playMs = dayLogs.reduce(
        (total, dayLog) =>
            total + Object.values(dayLog.games).reduce((dayTotal, stats) => dayTotal + (stats?.playMs ?? 0), 0),
        0,
    );

    return {
        daysPlayed: dayLogs.filter(hasPlayedOn).length,
        completedSessions: dayLogs.filter((dayLog) => dayLog.isDailySessionCompleted).length,
        minutesPlayed: Math.round(playMs / MS_PER_MINUTE),
    };
};

/**
 * Counts the days in a row with at least one round played. Today only breaks
 * the streak once it is over, so a streak still shows in the morning.
 *
 * @param history - Daily progress log.
 * @param today - Reference date, injected to keep the function deterministic.
 */
export const countTrainingStreak = (history: TProgressHistory, today: Date): number => {
    const hasPlayedToday = hasPlayedOn(history[toDateKey(today)]);
    let streak = hasPlayedToday ? 1 : 0;
    let dayOffset = 1;

    while (
        hasPlayedOn(history[toDateKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - dayOffset))])
    ) {
        streak += 1;
        dayOffset += 1;
    }

    return streak;
};

export type TTrend = "up" | "same" | "down";

export const getTrend = (currentValue: number | null, previousValue: number | null): TTrend | null => {
    if (currentValue === null || previousValue === null) return null;
    if (currentValue > previousValue) return "up";
    if (currentValue < previousValue) return "down";
    return "same";
};

export const TREND_LABELS: Record<TTrend, string> = {
    up: "Subiu",
    same: "Igual",
    down: "Caiu",
};
