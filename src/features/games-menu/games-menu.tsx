import { useState } from "react";

import { View } from "react-native";

import { getGridCellWidth, useContentWidth, useGetGameScreenSize } from "@/shared/hooks";

import { useGetGameLevels } from "@/services";

import { GAME_ORDER, countEarnedStars } from "@/features/games/shared";
import { MainScreenLayout } from "@/features/main-tabs";

import { GameCard } from "./game-card";
import { GAME_CARD, getCoverHeight } from "./game-card-measures";

const COLUMN_GAP = 12;
const ROW_GAP = 12;
const MAX_CARD_WIDTH = 300;
const ESTIMATED_CHROME_HEIGHT = 220;
const MIN_WIDTH_FOR_ONE_ROW = 640;

/**
 * Free play screen: every game as a painted card with its stars, to play any
 * time. The covers grow with the screen, so the four games are seen at once.
 */
export const GamesMenu = () => {
    const { data: gameLevels } = useGetGameLevels();
    const { width: screenWidth, height: screenHeight } = useGetGameScreenSize();
    const contentWidth = useContentWidth();
    const [contentAreaHeight, setContentAreaHeight] = useState<number | null>(null);

    const isWideAndShort = screenWidth > screenHeight && contentWidth >= MIN_WIDTH_FOR_ONE_ROW;
    const columns = isWideAndShort ? GAME_ORDER.length : 2;
    const cardWidth = getGridCellWidth(contentWidth, columns, COLUMN_GAP, MAX_CARD_WIDTH);
    const coverHeight = getCoverHeight({
        cardWidth,
        rows: GAME_ORDER.length / columns,
        rowGap: ROW_GAP,
        availableHeight: contentAreaHeight ?? screenHeight - ESTIMATED_CHROME_HEIGHT,
    });

    return (
        <MainScreenLayout screenTab="games" onContentAreaHeightChange={setContentAreaHeight}>
            <View
                className="flex-1 flex-row flex-wrap content-center justify-center self-center"
                style={{
                    columnGap: COLUMN_GAP,
                    rowGap: ROW_GAP + GAME_CARD.pillRise,
                    paddingTop: GAME_CARD.pillRise,
                    width: cardWidth * columns + COLUMN_GAP * (columns - 1),
                }}
            >
                {GAME_ORDER.map((gameId) => (
                    <GameCard
                        key={gameId}
                        gameId={gameId}
                        earnedStars={gameLevels ? countEarnedStars(gameLevels[gameId]) : 0}
                        width={cardWidth}
                        coverHeight={coverHeight}
                    />
                ))}
            </View>
        </MainScreenLayout>
    );
};
