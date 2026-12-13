import { useWindowDimensions } from "react-native";

const MAX_CONTENT_WIDTH = 720;
const HORIZONTAL_PADDING = 40;

/**
 * Width available inside the centered content column, used to size game grids.
 */
export const useContentWidth = (): number => {
    const { width } = useWindowDimensions();
    return Math.min(width - HORIZONTAL_PADDING, MAX_CONTENT_WIDTH);
};

/**
 * Width of each cell in a grid with a fixed number of columns.
 *
 * @param contentWidth - Width available for the whole grid.
 * @param columns - Number of columns.
 * @param gap - Space between cells.
 * @param maxCellWidth - Upper bound, so cells do not grow huge on tablets.
 */
export const getGridCellWidth = (contentWidth: number, columns: number, gap: number, maxCellWidth: number): number =>
    Math.min(Math.floor((contentWidth - gap * (columns - 1)) / columns), maxCellWidth);
