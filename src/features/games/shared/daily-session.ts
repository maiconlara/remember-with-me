export interface IDailySessionStep {
    gameId: TGameId;
    roundsGoal: number;
    minutes: number;
}

export interface ITrainingProgress {
    completedSteps: number;
    minutesLeft: number;
    isCompleted: boolean;
    hasPrizeWaiting: boolean;
}

export const DAILY_SESSION_STEPS: IDailySessionStep[] = [
    { gameId: "names", roundsGoal: 2, minutes: 2 },
    { gameId: "shopping", roundsGoal: 2, minutes: 2 },
    { gameId: "phone", roundsGoal: 3, minutes: 3 },
    { gameId: "pairs", roundsGoal: 2, minutes: 3 },
];

/** Peanuts inside the chest that opens at the end of the daily training. */
export const TRAINING_PRIZE_PEANUTS = 40;

/**
 * How far the training of a day went.
 *
 * @param dayLog - Log of the day, missing when nothing was played yet.
 * @returns The games already done, about how many minutes the others take and
 *          whether the chest is still closed after a complete training.
 */
export const getTrainingProgress = (dayLog: TDayLog | undefined): ITrainingProgress => {
    const isCompleted = dayLog?.isDailySessionCompleted ?? false;
    const completedSteps = isCompleted
        ? DAILY_SESSION_STEPS.length
        : Math.min(dayLog?.completedTrainingSteps ?? 0, DAILY_SESSION_STEPS.length - 1);

    return {
        completedSteps,
        minutesLeft: DAILY_SESSION_STEPS.slice(completedSteps).reduce((total, { minutes }) => total + minutes, 0),
        isCompleted,
        hasPrizeWaiting: isCompleted && !dayLog?.hasReceivedTrainingPrize,
    };
};
