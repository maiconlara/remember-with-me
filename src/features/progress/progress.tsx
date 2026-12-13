import { Text, View } from "react-native";

import { PageLayout } from "@/shared/components";

import { useGetGameLevels, useGetProgressHistory } from "@/services";

import { GAME_ORDER } from "@/features/games/shared";

import { GameProgressCard } from "./game-progress-card";
import { getReportPeriods } from "./progress-metrics";
import { ResetHistoryCard } from "./reset-history-card";
import { ShareReportCard } from "./share-report-card";
import { WeekCard } from "./week-card";

export const Progress = () => {
    const { data: history = {} } = useGetProgressHistory();
    const { data: gameLevels } = useGetGameLevels();

    const periods = getReportPeriods(new Date());

    return (
        <PageLayout title="Evolução">
            <View className="gap-7">
                <WeekCard history={history} periods={periods} />

                <View className="gap-4">
                    <Text className="font-display text-[26px] leading-8 text-outline">Seus jogos</Text>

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
        </PageLayout>
    );
};
