import { ScrollView, Text, View } from "react-native";

import { useGetGameLevels, useGetProgressHistory } from "@/services";

import { GAME_ORDER } from "@/features/games/shared";

import { GameProgressCard } from "./game-progress-card";
import { getReportPeriods } from "./progress-metrics";
import { ResetHistoryCard } from "./reset-history-card";
import { ShareReportCard } from "./share-report-card";
import { WeekCard } from "./week-card";

const SCREEN_PADDING = 24;
const MAX_CONTENT_WIDTH = 712;

export const Progress = () => {
    const { data: history = {} } = useGetProgressHistory();
    const { data: gameLevels } = useGetGameLevels();

    const periods = getReportPeriods(new Date());

    return (
        <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingHorizontal: SCREEN_PADDING, paddingTop: 4, paddingBottom: 16 }}
            showsVerticalScrollIndicator={false}
        >
            <View className="w-full gap-7 self-center" style={{ maxWidth: MAX_CONTENT_WIDTH }}>
                <View className="gap-4">
                    <Text className="font-display text-[28px] leading-[34px] tracking-[-0.5px] text-ink">
                        Sua evolução
                    </Text>
                    <WeekCard history={history} periods={periods} />
                </View>

                <View className="gap-4">
                    <Text className="font-display text-[24px] leading-[30px] tracking-[-0.3px] text-ink">
                        Seus jogos
                    </Text>

                    {GAME_ORDER.map((gameId) => (
                        <GameProgressCard
                            key={gameId}
                            gameId={gameId}
                            history={history}
                            periods={periods}
                            level={gameLevels?.[gameId].level ?? 1}
                        />
                    ))}
                </View>

                <View className="gap-3">
                    <ShareReportCard history={history} gameLevels={gameLevels} periods={periods} />
                    <ResetHistoryCard />
                </View>
            </View>
        </ScrollView>
    );
};
