type TGameId = "names" | "shopping" | "phone" | "pairs";

/**
 * Saved difficulty and level progress of one game.
 *
 * `level` and `isCalibrating` drive the daily training: while `isCalibrating`
 * is true the player has never missed a round, so every right answer raises
 * the level by one until the first mistake finds her limit.
 *
 * `highestUnlockedLevel` and `starsByLevel` drive the level picker: every
 * right round earns its level one star, up to three, and opens the next
 * level. `starsByLevel[0]` holds the stars of level 1.
 *
 * `updatedAt` is when the state was last saved (milliseconds since 1970),
 * used to merge copies from different phones. Saves made before the cloud
 * copy existed do not have it.
 */
type TGameLevelState = {
    level: number;
    isCalibrating: boolean;
    highestUnlockedLevel: number;
    starsByLevel: number[];
    updatedAt?: number;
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
