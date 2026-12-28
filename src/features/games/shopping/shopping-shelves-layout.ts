interface IShoppingShelvesLayout {
    columns: number;
    itemWidth: number;
    shelfHeight: number;
}

interface IGetShoppingShelvesLayoutParams {
    itemCount: number;
    availableWidth: number;
    availableHeight: number;
}

const COLUMN_OPTIONS = [3, 5, 6];
const MIN_ITEM_WIDTH = 96;
const MAX_ITEM_WIDTH = 160;
const MIN_SHELF_HEIGHT = 90;
const MAX_SHELF_HEIGHT = 132;

export const SHELF_COLUMN_GAP = 6;

/**
 * Spreads the products over full shelves: three on each one, like on a phone,
 * or more when the screen is wide and three would not fit its height.
 */
export const getShoppingShelvesLayout = ({
    itemCount,
    availableWidth,
    availableHeight,
}: IGetShoppingShelvesLayoutParams): IShoppingShelvesLayout => {
    const layouts = COLUMN_OPTIONS.filter((columns) => itemCount % columns === 0).map((columns) => ({
        columns,
        itemWidth: Math.floor(Math.min((availableWidth - SHELF_COLUMN_GAP * (columns - 1)) / columns, MAX_ITEM_WIDTH)),
        shelfHeight: Math.floor(Math.min(availableHeight / (itemCount / columns), MAX_SHELF_HEIGHT)),
    }));
    const fittingLayout = layouts.find(
        ({ itemWidth, shelfHeight }) => itemWidth >= MIN_ITEM_WIDTH && shelfHeight >= MIN_SHELF_HEIGHT,
    );

    return fittingLayout ?? { ...layouts[0], shelfHeight: MIN_SHELF_HEIGHT };
};
