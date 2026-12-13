export interface IPairsBoardLayout {
    columns: number;
    cardWidth: number;
    cardHeight: number;
}

interface IGetPairsBoardLayoutParams {
    cardCount: number;
    availableWidth: number;
    availableHeight: number;
    gap: number;
}

const COLUMN_OPTIONS = [2, 3, 4, 5, 6];
const CARD_HEIGHT_RATIO = 1.2;
const MAX_CARD_WIDTH = 140;
const MIN_CARD_WIDTH = 64;

/**
 * Picks the number of columns that gives the biggest cards while the whole
 * board still fits on the screen, so a phone shows 4 pairs as 2 columns of
 * big cards and a tablet spreads 12 pairs over 6 columns.
 *
 * @param params.cardCount - Cards on the board.
 * @param params.availableWidth - Width of the content column.
 * @param params.availableHeight - Height left for the board after the header and stats.
 * @param params.gap - Space between cards.
 */
export const getPairsBoardLayout = ({
    cardCount,
    availableWidth,
    availableHeight,
    gap,
}: IGetPairsBoardLayoutParams): IPairsBoardLayout => {
    const layouts = COLUMN_OPTIONS.filter((columns) => cardCount % columns === 0).map((columns) => {
        const rows = cardCount / columns;
        const widthThatFitsRow = Math.min((availableWidth - gap * (columns - 1)) / columns, MAX_CARD_WIDTH);
        const widthThatFitsColumn = (availableHeight - gap * (rows - 1)) / rows / CARD_HEIGHT_RATIO;
        const cardWidth = Math.floor(
            Math.min(widthThatFitsRow, Math.max(widthThatFitsColumn, Math.min(widthThatFitsRow, MIN_CARD_WIDTH))),
        );

        return { columns, cardWidth, cardHeight: Math.round(cardWidth * CARD_HEIGHT_RATIO) };
    });

    return layouts.reduce((biggest, layout) => (layout.cardWidth > biggest.cardWidth ? layout : biggest));
};
