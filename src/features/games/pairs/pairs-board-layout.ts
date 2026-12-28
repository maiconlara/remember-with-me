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
    cardDepth: number;
}

interface IPairsBoardOption extends IPairsBoardLayout {
    boardHeight: number;
}

const COLUMN_OPTIONS = [2, 3, 4, 5, 6, 8];
const CARD_HEIGHT_RATIO = 1.2;
const MAX_CARD_WIDTH = 140;
const PREFERRED_MIN_CARD_WIDTH = 64;
const SMALLEST_CARD_WIDTH = 56;

const pickBiggestCards = (options: IPairsBoardOption[]) =>
    options.reduce((biggest, option) => (option.cardWidth > biggest.cardWidth ? option : biggest));

const pickShortestBoard = (options: IPairsBoardOption[]) =>
    options.reduce((shortest, option) =>
        option.boardHeight < shortest.boardHeight ||
        (option.boardHeight === shortest.boardHeight && option.cardWidth > shortest.cardWidth)
            ? option
            : shortest,
    );

/**
 * Picks the number of columns that gives the biggest cards while the whole
 * board still fits on the screen, so a phone shows 4 pairs as 2 columns of
 * big cards and a tablet spreads 12 pairs over 6 columns. When no option fits,
 * cards keep their smallest comfortable size and the board takes the fewest
 * rows, so the player scrolls as little as possible. Options with cards too
 * small to tap are left out while another option exists.
 *
 * @param params.cardCount - Cards on the board.
 * @param params.availableWidth - Width of the content column.
 * @param params.availableHeight - Height left for the cards after everything around them.
 * @param params.gap - Space between cards.
 * @param params.cardDepth - Height of the edge visible under each card.
 */
export const getPairsBoardLayout = ({
    cardCount,
    availableWidth,
    availableHeight,
    gap,
    cardDepth,
}: IGetPairsBoardLayoutParams): IPairsBoardLayout => {
    const options = COLUMN_OPTIONS.filter((columns) => cardCount % columns === 0).map((columns) => {
        const rows = cardCount / columns;
        const widthThatFitsRow = Math.min((availableWidth - gap * (columns - 1)) / columns, MAX_CARD_WIDTH);
        const widthThatFitsColumn = ((availableHeight - gap * (rows - 1)) / rows - cardDepth) / CARD_HEIGHT_RATIO;
        const cardWidth = Math.floor(
            Math.min(
                widthThatFitsRow,
                Math.max(widthThatFitsColumn, Math.min(widthThatFitsRow, PREFERRED_MIN_CARD_WIDTH)),
            ),
        );
        const cardHeight = Math.round(cardWidth * CARD_HEIGHT_RATIO);

        return { columns, cardWidth, cardHeight, boardHeight: rows * (cardHeight + cardDepth) + gap * (rows - 1) };
    });

    const comfortableOptions = options.filter(({ cardWidth }) => cardWidth >= SMALLEST_CARD_WIDTH);
    const candidateOptions = comfortableOptions.length > 0 ? comfortableOptions : options;
    const fittingOptions = candidateOptions.filter(({ boardHeight }) => boardHeight <= availableHeight);
    const { columns, cardWidth, cardHeight } =
        fittingOptions.length > 0 ? pickBiggestCards(fittingOptions) : pickShortestBoard(candidateOptions);

    return { columns, cardWidth, cardHeight };
};
