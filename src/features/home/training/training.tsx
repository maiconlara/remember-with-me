import { ScrollView, Text, View, useWindowDimensions } from "react-native";

import { getGridCellWidth } from "@/shared/hooks";

import { useGetGameLevels } from "@/services";

import { GAME_ORDER } from "@/features/games/shared";

import { DailyTrainingCard } from "./daily-training-card";
import { GameCard } from "./game-card";

const SCREEN_PADDING = 24;
const MAX_CONTENT_WIDTH = 712;
const CARD_GAP = 14;
const MAX_CARD_WIDTH = 260;
const MIN_WIDTH_FOR_ONE_ROW = 600;

export const Training = () => {
    const { data: gameLevels } = useGetGameLevels();
    const { width: windowWidth } = useWindowDimensions();

    const contentWidth = Math.min(windowWidth - SCREEN_PADDING * 2, MAX_CONTENT_WIDTH);
    const columns = contentWidth >= MIN_WIDTH_FOR_ONE_ROW ? GAME_ORDER.length : 2;
    const cardWidth = getGridCellWidth(contentWidth, columns, CARD_GAP, MAX_CARD_WIDTH);

    return (
        <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingHorizontal: SCREEN_PADDING, paddingTop: 4, paddingBottom: 16 }}
            showsVerticalScrollIndicator={false}
        >
            <View className="w-full gap-7 self-center" style={{ maxWidth: MAX_CONTENT_WIDTH }}>
                <DailyTrainingCard />

                <View className="gap-4">
                    <View className="gap-1">
                        <Text className="font-display text-[24px] leading-[30px] tracking-[-0.3px] text-ink">
                            Jogue quando quiser
                        </Text>
                        <Text className="font-medium text-base leading-[22px] text-ink-soft">
                            Cada jogo fica mais difícil conforme você acerta.
                        </Text>
                    </View>

                    <View className="flex-row flex-wrap" style={{ gap: CARD_GAP }}>
                        {GAME_ORDER.map((gameId) => (
                            <GameCard
                                key={gameId}
                                gameId={gameId}
                                level={gameLevels?.[gameId].level ?? 1}
                                width={cardWidth}
                            />
                        ))}
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};
