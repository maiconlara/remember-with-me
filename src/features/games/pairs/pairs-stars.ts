import { MAX_STARS_PER_LEVEL } from "../shared/level-progress";
import type { IPairsRound } from "./pairs-round";

const ALMOST_PERFECT_STARS = 2;
const FINISHED_ROUND_STARS = 1;
const MIN_EXTRA_ATTEMPTS_FOR_TWO_STARS = 2;

/**
 * Attempts beyond the goal that still earn two stars: half the pairs on the
 * board, and never fewer than two, so bigger boards allow a few more lapses.
 */
export const getExtraAttemptsForTwoStars = (pairCount: number): number =>
    Math.max(MIN_EXTRA_ATTEMPTS_FOR_TWO_STARS, Math.ceil(pairCount / 2));

/**
 * Stars of a pairs round. Opening cards that do not match is part of the
 * game, so stars follow the goal of attempts instead of counting misses:
 * three within the goal, two a little past it and one for finding every
 * pair. Three stars match the round the game counts as right.
 *
 * @param round - Round that just finished, with its pairs and attempt goal.
 * @param attempts - Pairs of cards she turned over.
 */
export const getPairsRoundStars = (round: Pick<IPairsRound, "pairCount" | "maxAttempts">, attempts: number): number => {
    if (attempts <= round.maxAttempts) return MAX_STARS_PER_LEVEL;
    if (attempts <= round.maxAttempts + getExtraAttemptsForTwoStars(round.pairCount)) return ALMOST_PERFECT_STARS;
    return FINISHED_ROUND_STARS;
};
