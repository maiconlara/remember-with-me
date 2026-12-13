import { toDateKey } from "@/shared/utils";

import { readJson, removeJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";

const NO_PROGRESS: TProgressHistory = {};

const EMPTY_GAME_DAY_STATS: TGameDayStats = {
    rounds: 0,
    correctRounds: 0,
    bestCorrectMeasure: 0,
    measureSum: 0,
    playMs: 0,
    responseMsSum: 0,
};

const createEmptyDayLog = (dateKey: string): TDayLog => ({
    dateKey,
    isDailySessionCompleted: false,
    games: {},
});

/**
 * Adds one finished round to the daily totals of its game.
 *
 * @param stats - Totals of the game for the day so far.
 * @param round - Round that just finished.
 * @returns The updated daily totals.
 */
export const addRoundToDayStats = (stats: TGameDayStats, round: TRoundResult): TGameDayStats => ({
    rounds: stats.rounds + 1,
    correctRounds: stats.correctRounds + (round.isCorrect ? 1 : 0),
    bestCorrectMeasure: round.isCorrect ? Math.max(stats.bestCorrectMeasure, round.measure) : stats.bestCorrectMeasure,
    measureSum: stats.measureSum + round.measure,
    playMs: stats.playMs + round.durationMs,
    responseMsSum: stats.responseMsSum + round.responseMs,
});

export const getProgressHistory = (): Promise<TProgressHistory> => readJson(STORAGE_KEYS.PROGRESS, NO_PROGRESS);

export const recordRound = (round: TRoundResult): Promise<TProgressHistory> =>
    updateJson(STORAGE_KEYS.PROGRESS, NO_PROGRESS, (history) => {
        const dateKey = toDateKey(new Date());
        const dayLog = history[dateKey] ?? createEmptyDayLog(dateKey);
        const gameStats = dayLog.games[round.gameId] ?? EMPTY_GAME_DAY_STATS;

        return {
            ...history,
            [dateKey]: {
                ...dayLog,
                games: { ...dayLog.games, [round.gameId]: addRoundToDayStats(gameStats, round) },
            },
        };
    });

export const markDailySessionCompleted = (): Promise<TProgressHistory> =>
    updateJson(STORAGE_KEYS.PROGRESS, NO_PROGRESS, (history) => {
        const dateKey = toDateKey(new Date());
        const dayLog = history[dateKey] ?? createEmptyDayLog(dateKey);

        return { ...history, [dateKey]: { ...dayLog, isDailySessionCompleted: true } };
    });

export const clearProgressHistory = async (): Promise<TProgressHistory> => {
    await removeJson(STORAGE_KEYS.PROGRESS);
    return NO_PROGRESS;
};
