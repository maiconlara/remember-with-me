export const GAME_CARD = {
    outlineWidth: 3,
    padding: 7,
    titleHeight: 60,
    pillHeight: 36,
    pillRise: 14,
} as const;

const CARD_DEPTH = 6;
const LARGEST_COVER_RATIO = 1.35;
const SMALLEST_COVER_HEIGHT = 96;

/** Height a card takes besides its cover, counting the pill over its top edge. */
const HEIGHT_AROUND_COVER =
    (GAME_CARD.outlineWidth + GAME_CARD.padding) * 2 + GAME_CARD.titleHeight + GAME_CARD.pillRise + CARD_DEPTH;

interface IGetCoverHeightParams {
    cardWidth: number;
    rows: number;
    rowGap: number;
    availableHeight: number;
}

/**
 * Height of the covers that makes every card fit the screen, up to a portrait
 * picture. On very short screens the covers keep a minimum and the page scrolls.
 */
export const getCoverHeight = ({ cardWidth, rows, rowGap, availableHeight }: IGetCoverHeightParams): number => {
    const heightThatFits = (availableHeight - rowGap * (rows - 1)) / rows - HEIGHT_AROUND_COVER;
    return Math.floor(Math.min(Math.max(heightThatFits, SMALLEST_COVER_HEIGHT), cardWidth * LARGEST_COVER_RATIO));
};
