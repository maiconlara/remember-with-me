type TGameId = "names" | "shopping" | "phone" | "pairs";

/**
 * Saved difficulty of one game. While `isCalibrating` is true the player has
 * never missed a round, so every right answer raises the level by one until
 * the first mistake finds her limit.
 */
type TGameLevelState = {
    level: number;
    isCalibrating: boolean;
};

type TGameLevels = Record<TGameId, TGameLevelState>;

/**
 * Outcome of one finished round of any game.
 *
 * `measure` is the memory load of the round in the game's own unit: people
 * (names), list size (shopping), digits (phone) or pairs on the board (pairs).
 */
type TRoundResult = {
    gameId: TGameId;
    level: number;
    measure: number;
    isCorrect: boolean;
    responseMs: number;
    durationMs: number;
};
