export interface IDailySessionStep {
    gameId: TGameId;
    roundsGoal: number;
}

export const DAILY_SESSION_MINUTES = 10;

export const DAILY_SESSION_STEPS: IDailySessionStep[] = [
    { gameId: "names", roundsGoal: 2 },
    { gameId: "shopping", roundsGoal: 2 },
    { gameId: "phone", roundsGoal: 3 },
    { gameId: "places", roundsGoal: 2 },
];
