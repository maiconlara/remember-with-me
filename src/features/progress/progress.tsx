import { Text, View } from "react-native";

import { PageLayout } from "@/shared/components";

import { useGetGameLevels, useGetProgressHistory } from "@/services";

import { CloudSaveCard } from "@/features/cloud-save";
import { GAME_ORDER } from "@/features/games/shared";

import { GameProgressCard } from "./game-progress-card";
import { getReportPeriods } from "./progress-metrics";
import { ResetHistoryCard } from "./reset-history-card";
import { ShareProgressCard } from "./share-progress-card";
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
                            level={gameLevels?.[gameId].highestUnlockedLevel ?? 1}
                        />
                    ))}
                </View>

                <View className="gap-3">
                    <ShareProgressCard history={history} periods={periods} />
                    <CloudSaveCard />
                    <ResetHistoryCard />
                </View>
            </View>
        </PageLayout>
    );
};
