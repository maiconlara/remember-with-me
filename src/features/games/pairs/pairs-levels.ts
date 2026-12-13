export interface IPairsLevel {
    pairCount: number;
    maxAttempts: number;
    hasSameCategoryFigures: boolean;
}

/**
 * Each level adds pairs or makes the figures look alike (all animals, all
 * fruits). A round counts as right when every pair is found within
 * `maxAttempts`, which leaves room for a few lapses beyond the guesses any
 * player needs while the cards are still unknown.
 */
export const PAIRS_LEVELS: IPairsLevel[] = [
    { pairCount: 3, maxAttempts: 7, hasSameCategoryFigures: false },
    { pairCount: 4, maxAttempts: 9, hasSameCategoryFigures: false },
    { pairCount: 6, maxAttempts: 13, hasSameCategoryFigures: false },
    { pairCount: 6, maxAttempts: 13, hasSameCategoryFigures: true },
    { pairCount: 8, maxAttempts: 17, hasSameCategoryFigures: false },
    { pairCount: 8, maxAttempts: 17, hasSameCategoryFigures: true },
    { pairCount: 10, maxAttempts: 21, hasSameCategoryFigures: false },
    { pairCount: 10, maxAttempts: 21, hasSameCategoryFigures: true },
    { pairCount: 12, maxAttempts: 25, hasSameCategoryFigures: false },
    { pairCount: 12, maxAttempts: 24, hasSameCategoryFigures: true },
];
