import { getLastDateKeys, toDateKey } from "@/shared/utils";

import { GAME_ORDER } from "@/features/games/shared";

export const WEEK_DAY_COUNT = 7;

export interface IGamePeriodSummary {
    rounds: number;
    bestCorrectMeasure: number | null;
}

export interface IWeekHighlight {
    gameId: TGameId;
    bestMeasure: number;
    previousBestMeasure: number | null;
}

export interface IReportPeriods {
    currentWeekDateKeys: string[];
    previousWeekDateKeys: string[];
}

export const getReportPeriods = (today: Date): IReportPeriods => {
    const lastTwoWeeks = getLastDateKeys(WEEK_DAY_COUNT * 2, today);

    return {
        previousWeekDateKeys: lastTwoWeeks.slice(0, WEEK_DAY_COUNT),
        currentWeekDateKeys: lastTwoWeeks.slice(WEEK_DAY_COUNT),
    };
};

export const hasPlayedOn = (dayLog: TDayLog | undefined): boolean =>
    Object.values(dayLog?.games ?? {}).some((stats) => (stats?.rounds ?? 0) > 0);

export const summarizeGamePeriod = (
    history: TProgressHistory,
    gameId: TGameId,
    dateKeys: string[],
): IGamePeriodSummary => {
    const periodStats = dateKeys
        .map((dateKey) => history[dateKey]?.games[gameId])
        .filter((stats): stats is TGameDayStats => Boolean(stats && stats.rounds > 0));

    const rounds = periodStats.reduce((total, stats) => total + stats.rounds, 0);
    const bestCorrectMeasure = periodStats.reduce((best, stats) => Math.max(best, stats.bestCorrectMeasure), 0);

    return {
        rounds,
        bestCorrectMeasure: rounds > 0 ? bestCorrectMeasure : null,
    };
};

/**
 * Counts the days of a period with at least one round played.
 */
export const countDaysPlayed = (history: TProgressHistory, dateKeys: string[]): number =>
    dateKeys.filter((dateKey) => hasPlayedOn(history[dateKey])).length;

/**
 * Picks the best news of the week: the game whose best result grew the most
 * since the week before or, when none grew, the most played one with a right
 * round.
 *
 * @returns The game and its best results, or `null` before the first right
 *          round of the week.
 */
export const getWeekHighlight = (
    history: TProgressHistory,
    { currentWeekDateKeys, previousWeekDateKeys }: IReportPeriods,
): IWeekHighlight | null => {
    const candidates = GAME_ORDER.flatMap((gameId) => {
        const currentWeek = summarizeGamePeriod(history, gameId, currentWeekDateKeys);
        if (!currentWeek.bestCorrectMeasure) return [];

        const previousBestMeasure = summarizeGamePeriod(history, gameId, previousWeekDateKeys).bestCorrectMeasure;
        return [
            {
                highlight: { gameId, bestMeasure: currentWeek.bestCorrectMeasure, previousBestMeasure },
                growth: previousBestMeasure ? Math.max(currentWeek.bestCorrectMeasure - previousBestMeasure, 0) : 0,
                rounds: currentWeek.rounds,
            },
        ];
    });

    const [bestCandidate] = candidates.sort(
        (first, second) => second.growth - first.growth || second.rounds - first.rounds,
    );
    return bestCandidate?.highlight ?? null;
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
