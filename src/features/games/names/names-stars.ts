import { getStarsFromMistakes } from "../shared/level-progress";

/**
 * Stars of a names round: three with every face named right, two with a
 * single wrong name and one for finishing. Three stars match the round the
 * game counts as right.
 *
 * @param answers - One answer per face of the round.
 */
export const getNamesRoundStars = (answers: { isCorrect: boolean }[]): number =>
    getStarsFromMistakes(answers.filter(({ isCorrect }) => !isCorrect).length);
