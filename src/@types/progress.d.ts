type TGameDayStats = {
    rounds: number;
    correctRounds: number;
    bestCorrectMeasure: number;
    measureSum: number;
    playMs: number;
    responseMsSum: number;
};

type TDayLog = {
    dateKey: string;
    isDailySessionCompleted: boolean;
    games: Partial<Record<TGameId, TGameDayStats>>;
};

type TProgressHistory = Record<string, TDayLog>;
