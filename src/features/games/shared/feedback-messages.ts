import { pickOne } from "@/shared/utils";

import { isPerfectRound } from "./level-progress";

const PERFECT_ROUND_TITLES = ["Muito bem!", "Excelente!", "Isso mesmo!", "Perfeito!", "Mandou bem!"];
const ALMOST_PERFECT_TITLE = "Quase lá!";
const FINISHED_ROUND_TITLE = "Boa tentativa!";

/**
 * Title of a round result, always kind.
 *
 * @param roundStars - Stars the round earned, from 1 to 3.
 */
export const getResultTitle = (roundStars: number): string => {
    if (isPerfectRound(roundStars)) return pickOne(PERFECT_ROUND_TITLES);
    return roundStars === 2 ? ALMOST_PERFECT_TITLE : FINISHED_ROUND_TITLE;
};
