import { PORTRAIT_EXTRA_HEIGHT } from "./portrait-measures";

interface IPeopleGridLayout {
    columns: number;
    portraitWidth: number;
}

interface IGetPeopleGridLayoutParams {
    peopleCount: number;
    availableWidth: number;
    availableHeight: number;
}

const COLUMN_OPTIONS = [2, 3, 4];
const MAX_PORTRAIT_WIDTH = 210;
const MIN_PORTRAIT_WIDTH = 108;
const SCROLLING_PORTRAIT_WIDTH = 150;

export const PEOPLE_COLUMN_GAP = 14;
export const PEOPLE_ROW_GAP = 12;

/**
 * Picks the columns that give the biggest portraits with everyone on the screen
 * at once, so no person is missed for being further down. When the portraits
 * would get too small to tell the faces apart, two columns of comfortable ones
 * scroll instead.
 */
export const getPeopleGridLayout = ({
    peopleCount,
    availableWidth,
    availableHeight,
}: IGetPeopleGridLayoutParams): IPeopleGridLayout => {
    const getWidthThatFitsRow = (columns: number) =>
        Math.min((availableWidth - PEOPLE_COLUMN_GAP * (columns - 1)) / columns, MAX_PORTRAIT_WIDTH);

    const [biggestLayout] = COLUMN_OPTIONS.map((columns) => {
        const rows = Math.ceil(peopleCount / columns);
        const widthThatFitsHeight = (availableHeight - PEOPLE_ROW_GAP * (rows - 1)) / rows - PORTRAIT_EXTRA_HEIGHT;

        return { columns, portraitWidth: Math.floor(Math.min(getWidthThatFitsRow(columns), widthThatFitsHeight)) };
    }).sort((first, second) => second.portraitWidth - first.portraitWidth);

    if (biggestLayout.portraitWidth >= MIN_PORTRAIT_WIDTH) return biggestLayout;

    return { columns: 2, portraitWidth: Math.floor(Math.min(getWidthThatFitsRow(2), SCROLLING_PORTRAIT_WIDTH)) };
};
