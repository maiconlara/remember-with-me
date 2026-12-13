import { Text, View, useWindowDimensions } from "react-native";

import { PageLayout } from "@/shared/components";
import { getGridCellWidth } from "@/shared/hooks";

import { useGetGameLevels } from "@/services";

import { GAME_ORDER } from "@/features/games/shared";

import { GameCard } from "./game-card";

const SCREEN_PADDING = 24;
const MAX_CONTENT_WIDTH = 712;
const CARD_GAP = 16;
const MAX_CARD_WIDTH = 300;
const MIN_WIDTH_FOR_ONE_ROW = 600;

/**
 * Free play page: every game as a painted card, to play any time.
 */
export const GamesMenu = () => {
    const { data: gameLevels } = useGetGameLevels();
    const { width: windowWidth } = useWindowDimensions();

    const contentWidth = Math.min(windowWidth - SCREEN_PADDING * 2, MAX_CONTENT_WIDTH);
    const columns = contentWidth >= MIN_WIDTH_FOR_ONE_ROW ? GAME_ORDER.length : 2;
    const cardWidth = getGridCellWidth(contentWidth, columns, CARD_GAP, MAX_CARD_WIDTH);

    return (
        <PageLayout title="Jogos">
            <Text className="mb-5 font-medium text-[17px] leading-6 text-ink-soft">
                Escolha um jogo e o nível. Cada rodada vale até 3 estrelas.
            </Text>

            <View className="flex-row flex-wrap" style={{ gap: CARD_GAP }}>
                {GAME_ORDER.map((gameId) => (
                    <GameCard
                        key={gameId}
                        gameId={gameId}
                        level={gameLevels?.[gameId].highestUnlockedLevel ?? 1}
                        width={cardWidth}
                    />
                ))}
            </View>
        </PageLayout>
    );
};
