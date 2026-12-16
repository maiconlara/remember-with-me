type TGameDayStats = {
    rounds: number;
    correctRounds: number;
    bestCorrectMeasure: number;
    measureSum: number;
    playMs: number;
    responseMsSum: number;
};

/**
 * Everything played on one day. `updatedAt` is when the day last changed
 * (milliseconds since 1970); days saved before the cloud copy existed do not
 * have it.
 */
type TDayLog = {
    dateKey: string;
    isDailySessionCompleted: boolean;
    games: Partial<Record<TGameId, TGameDayStats>>;
    updatedAt?: number;
};

type TProgressHistory = Record<string, TDayLog>;
