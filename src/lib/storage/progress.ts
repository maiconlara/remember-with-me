import { toDateKey } from "@/shared/utils";

import { readJson, updateJson } from "./json-store";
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

/**
 * Changes the log of today, starting one when nothing was played yet.
 *
 * @param changeDayLog - Pure function that returns the changed log.
 */
const updateTodayLog = (changeDayLog: (dayLog: TDayLog) => TDayLog): Promise<TProgressHistory> =>
    updateJson(STORAGE_KEYS.PROGRESS, NO_PROGRESS, (history) => {
        const dateKey = toDateKey(new Date());
        const dayLog = history[dateKey] ?? createEmptyDayLog(dateKey);

        return { ...history, [dateKey]: { ...changeDayLog(dayLog), updatedAt: Date.now() } };
    });

export const recordRound = (round: TRoundResult): Promise<TProgressHistory> =>
    updateTodayLog((dayLog) => ({
        ...dayLog,
        games: {
            ...dayLog.games,
            [round.gameId]: addRoundToDayStats(dayLog.games[round.gameId] ?? EMPTY_GAME_DAY_STATS, round),
        },
    }));

/**
 * Saves how many games of today's training are done, so it can go on from
 * there later. Training again on the same day never lowers the count.
 */
export const saveCompletedTrainingSteps = (completedTrainingSteps: number): Promise<TProgressHistory> =>
    updateTodayLog((dayLog) => ({
        ...dayLog,
        completedTrainingSteps: Math.max(dayLog.completedTrainingSteps ?? 0, completedTrainingSteps),
    }));

export const markDailySessionCompleted = (): Promise<TProgressHistory> =>
    updateTodayLog((dayLog) => ({ ...dayLog, isDailySessionCompleted: true }));

export const markTrainingPrizeReceived = (): Promise<TProgressHistory> =>
    updateTodayLog((dayLog) => ({ ...dayLog, hasReceivedTrainingPrize: true }));
