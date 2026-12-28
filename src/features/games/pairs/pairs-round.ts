import { ILLUSTRATIONS } from "@/shared/illustrations";
import { createId, pickOne, pickRandom, shuffle } from "@/shared/utils";

import { type IPairsFigure, PAIRS_FIGURES, type TPairsFigureCategory } from "./pairs-figures";
import { PAIRS_LEVELS } from "./pairs-levels";

export interface IPairsCard {
    id: string;
    figure: IPairsFigure;
}

export interface IPairsRound {
    level: number;
    pairCount: number;
    maxAttempts: number;
    cards: IPairsCard[];
}

const FIGURE_CATEGORIES: TPairsFigureCategory[] = ["animals", "fruits", "objects"];

/**
 * Picks the figures of a round. On the harder levels they all come from the
 * same category, so the pairs look more alike.
 */
const pickFigures = (pairCount: number, hasSameCategoryFigures: boolean): IPairsFigure[] => {
    if (!hasSameCategoryFigures) return pickRandom(PAIRS_FIGURES, pairCount);

    const categoriesWithEnoughFigures = FIGURE_CATEGORIES.filter(
        (category) => PAIRS_FIGURES.filter((figure) => figure.category === category).length >= pairCount,
    );
    const category = pickOne(categoriesWithEnoughFigures);

    return pickRandom(
        PAIRS_FIGURES.filter((figure) => figure.category === category),
        pairCount,
    );
};

export const listPairsRoundPictures = ({ cards }: IPairsRound): number[] => [
    ...new Set(cards.map(({ figure }) => ILLUSTRATIONS[figure.id])),
];

/**
 * Creates a shuffled board with two cards of each figure.
 *
 * @param level - Difficulty level, starting at 1.
 */
export const buildPairsRound = (level: number): IPairsRound => {
    const { pairCount, maxAttempts, hasSameCategoryFigures } = PAIRS_LEVELS[level - 1];
    const figures = pickFigures(pairCount, hasSameCategoryFigures);

    return {
        level,
        pairCount,
        maxAttempts,
        cards: shuffle(figures.flatMap((figure) => [figure, figure]).map((figure) => ({ id: createId(), figure }))),
    };
};
