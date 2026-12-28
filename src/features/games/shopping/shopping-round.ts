import { ILLUSTRATIONS } from "@/shared/illustrations";
import { pickRandom, shuffle } from "@/shared/utils";

import { type IShoppingItem, SHOPPING_ITEMS } from "./shopping-items";
import { SHOPPING_LEVELS } from "./shopping-levels";

export interface IShoppingRound {
    level: number;
    listItems: IShoppingItem[];
    options: IShoppingItem[];
}

export const listShoppingRoundPictures = ({ options }: IShoppingRound): number[] =>
    options.map(({ illustration }) => ILLUSTRATIONS[illustration]);

/**
 * Creates a fresh shopping list and the options shown when she has to
 * remember it.
 *
 * @param level - Difficulty level, starting at 1.
 */
export const buildShoppingRound = (level: number): IShoppingRound => {
    const { listSize, optionCount, usesSameCategoryDistractors } = SHOPPING_LEVELS[level - 1];
    const listItems = pickRandom(SHOPPING_ITEMS, listSize);
    const listItemIds = new Set(listItems.map(({ id }) => id));
    const listCategories = new Set(listItems.map(({ category }) => category));
    const otherItems = SHOPPING_ITEMS.filter(({ id }) => !listItemIds.has(id));
    const distractorCount = optionCount - listSize;

    const distractors = usesSameCategoryDistractors
        ? [
              ...shuffle(otherItems.filter(({ category }) => listCategories.has(category))),
              ...shuffle(otherItems.filter(({ category }) => !listCategories.has(category))),
          ].slice(0, distractorCount)
        : pickRandom(otherItems, distractorCount);

    return {
        level,
        listItems,
        options: shuffle([...listItems, ...distractors]),
    };
};
