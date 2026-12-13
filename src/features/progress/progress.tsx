import { useState } from "react";

import { ScrollView, Text, View, useWindowDimensions } from "react-native";

import { SectionLabel } from "@/shared/components";
import { SegmentedControl } from "@/shared/components/ui";

import { useGetGameLevels, useGetProgressHistory } from "@/services";

import { GAME_ORDER } from "@/features/games/shared";

import { GameProgressCard } from "./game-progress-card";
import { getReportPeriods } from "./progress-metrics";
import { ResetHistoryCard } from "./reset-history-card";
import { ShareReportCard } from "./share-report-card";
import { WeekCard } from "./week-card";

type TChartRange = "week" | "month";

const SCREEN_PADDING = 24;
const MAX_CONTENT_WIDTH = 712;
const CARD_PADDING = 20;

const CHART_RANGE_OPTIONS: { value: TChartRange; label: string }[] = [
    { value: "week", label: "7 dias" },
    { value: "month", label: "30 dias" },
];

export const Progress = () => {
    const { data: history = {} } = useGetProgressHistory();
    const { data: gameLevels } = useGetGameLevels();
    const [chartRange, setChartRange] = useState<TChartRange>("month");
    const { width: windowWidth } = useWindowDimensions();

    const periods = getReportPeriods(new Date());
    const chartDateKeys = chartRange === "week" ? periods.currentWeekDateKeys : periods.monthDateKeys;
    const chartWidth = Math.min(windowWidth - SCREEN_PADDING * 2, MAX_CONTENT_WIDTH) - CARD_PADDING * 2;

    return (
        <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingHorizontal: SCREEN_PADDING, paddingBottom: 16 }}
            showsVerticalScrollIndicator={false}
        >
            <View className="w-full gap-4 self-center" style={{ maxWidth: MAX_CONTENT_WIDTH }}>
                <Text className="py-1 font-display text-[32px] tracking-[-0.5px] text-ink">Evolução</Text>

                <WeekCard history={history} periods={periods} />

                <View className="mt-3 gap-3">
                    <SectionLabel>Por jogo</SectionLabel>
                    <SegmentedControl options={CHART_RANGE_OPTIONS} value={chartRange} onChange={setChartRange} />
                </View>

                {GAME_ORDER.map((gameId) => (
                    <GameProgressCard
                        key={gameId}
                        gameId={gameId}
                        history={history}
                        periods={periods}
                        chartDateKeys={chartDateKeys}
                        level={gameLevels?.[gameId].level ?? null}
                        chartWidth={chartWidth}
                    />
                ))}

                <View className="mt-3">
                    <ShareReportCard history={history} gameLevels={gameLevels} periods={periods} />
                </View>

                <ResetHistoryCard />
            </View>
        </ScrollView>
    );
};
