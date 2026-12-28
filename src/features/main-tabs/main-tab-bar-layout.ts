interface IMainTabBarLayout {
    iconSize: number;
    selectedIconSize: number;
    itemsWidth: number;
    shelfTop: number;
    height: number;
}

const MAX_ITEMS_WIDTH = 520;
const ICON_SIZE_RATIO = 0.144;
const MIN_ICON_SIZE = 50;
const MAX_ICON_SIZE = 64;
const SELECTED_ICON_SCALE = 1.25;
const ICON_RISE_RATIO = 0.34;
const PADDING_BOTTOM = 5;

/** Room for the name under each picture, with larger system text too. */
export const TAB_LABEL_HEIGHT = 24;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Measures of the bar with the main tabs. The pictures stand out above the
 * wooden shelf, and the one of the open tab is larger, so the shelf starts
 * below the top of the bar.
 *
 * @param width - Width of the screen.
 * @param bottomInset - Space the phone keeps for its own buttons.
 */
export const getMainTabBarLayout = (width: number, bottomInset: number): IMainTabBarLayout => {
    const iconSize = clamp(Math.round(width * ICON_SIZE_RATIO), MIN_ICON_SIZE, MAX_ICON_SIZE);
    const selectedIconSize = Math.round(iconSize * SELECTED_ICON_SCALE);

    return {
        iconSize,
        selectedIconSize,
        itemsWidth: Math.min(width, MAX_ITEMS_WIDTH),
        shelfTop: selectedIconSize - iconSize + Math.round(iconSize * ICON_RISE_RATIO),
        height: selectedIconSize + TAB_LABEL_HEIGHT + PADDING_BOTTOM + bottomInset,
    };
};
