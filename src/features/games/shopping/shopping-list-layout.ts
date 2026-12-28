interface IShoppingListLayout {
    columns: number;
    rowHeight: number;
}

const ONE_COLUMN_MIN_ROW_HEIGHT = 42;
const TWO_COLUMN_MIN_ROW_HEIGHT = 46;
const MAX_ROW_HEIGHT = 70;

/**
 * Splits the shopping list so it is read at once: one item under the other
 * while the rows keep a good height, and two columns when the list is long for
 * the screen.
 *
 * @param availableHeight - Height left for the rows.
 */
export const getShoppingListLayout = (itemCount: number, availableHeight: number): IShoppingListLayout => {
    const oneColumnRowHeight = Math.floor(availableHeight / itemCount);
    if (oneColumnRowHeight >= ONE_COLUMN_MIN_ROW_HEIGHT) {
        return { columns: 1, rowHeight: Math.min(oneColumnRowHeight, MAX_ROW_HEIGHT) };
    }

    const twoColumnRowHeight = Math.floor(availableHeight / Math.ceil(itemCount / 2));
    return {
        columns: 2,
        rowHeight: Math.min(Math.max(twoColumnRowHeight, TWO_COLUMN_MIN_ROW_HEIGHT), MAX_ROW_HEIGHT),
    };
};
