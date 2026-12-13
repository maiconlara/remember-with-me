export interface IShoppingLevel {
    listSize: number;
    optionCount: number;
    usesSameCategoryDistractors: boolean;
}

/**
 * Each level grows the list or the number of options. On the levels with
 * same-category distractors, the wrong options look like the right ones
 * (grapes next to apples), so she cannot guess by category.
 */
export const SHOPPING_LEVELS: IShoppingLevel[] = [
    { listSize: 3, optionCount: 6, usesSameCategoryDistractors: false },
    { listSize: 4, optionCount: 9, usesSameCategoryDistractors: false },
    { listSize: 5, optionCount: 9, usesSameCategoryDistractors: false },
    { listSize: 5, optionCount: 12, usesSameCategoryDistractors: true },
    { listSize: 6, optionCount: 12, usesSameCategoryDistractors: true },
    { listSize: 7, optionCount: 12, usesSameCategoryDistractors: true },
    { listSize: 7, optionCount: 15, usesSameCategoryDistractors: true },
    { listSize: 8, optionCount: 15, usesSameCategoryDistractors: true },
    { listSize: 9, optionCount: 15, usesSameCategoryDistractors: true },
    { listSize: 10, optionCount: 15, usesSameCategoryDistractors: true },
];
