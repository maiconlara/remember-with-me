export interface INamesLevel {
    peopleCount: number;
    optionCount: number;
    hasSimilarNames: boolean;
}

/**
 * Each level adds people to memorize or name options to choose from. From
 * level 7 on, names that start with the same letter appear together.
 */
export const NAMES_LEVELS: INamesLevel[] = [
    { peopleCount: 2, optionCount: 3, hasSimilarNames: false },
    { peopleCount: 3, optionCount: 3, hasSimilarNames: false },
    { peopleCount: 3, optionCount: 4, hasSimilarNames: false },
    { peopleCount: 4, optionCount: 4, hasSimilarNames: false },
    { peopleCount: 4, optionCount: 5, hasSimilarNames: false },
    { peopleCount: 5, optionCount: 5, hasSimilarNames: false },
    { peopleCount: 5, optionCount: 6, hasSimilarNames: true },
    { peopleCount: 6, optionCount: 6, hasSimilarNames: true },
    { peopleCount: 7, optionCount: 6, hasSimilarNames: true },
    { peopleCount: 8, optionCount: 6, hasSimilarNames: true },
];
