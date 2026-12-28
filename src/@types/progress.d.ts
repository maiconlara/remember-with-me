type TGameDayStats = {
    rounds: number;
    correctRounds: number;
    bestCorrectMeasure: number;
    measureSum: number;
    playMs: number;
    responseMsSum: number;
};

/**
 * Everything played on one day. `completedTrainingSteps` counts the games of
 * the daily training already finished, and `hasReceivedTrainingPrize` tells if
 * the chest of the day was opened. `updatedAt` is when the day last changed
 * (milliseconds since 1970). Older days lack the optional fields.
 */
type TDayLog = {
    dateKey: string;
    isDailySessionCompleted: boolean;
    completedTrainingSteps?: number;
    hasReceivedTrainingPrize?: boolean;
    games: Partial<Record<TGameId, TGameDayStats>>;
    updatedAt?: number;
};

type TProgressHistory = Record<string, TDayLog>;
