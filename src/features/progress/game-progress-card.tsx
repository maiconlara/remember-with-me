import { Text, View } from "react-native";

import { SectionLabel } from "@/shared/components";
import { Chip, type TChipTone } from "@/shared/components/ui";
import { colors, shadows, tabularNums } from "@/shared/utils";

import { GAME_CATALOG } from "@/features/games/shared";

import { LineChart } from "./line-chart";
import {
    type IReportPeriods,
    TREND_LABELS,
    type TTrend,
    buildDailyGameSeries,
    getTrend,
    summarizeGamePeriod,
} from "./progress-metrics";

interface IGameProgressCardProps {
    gameId: TGameId;
    history: TProgressHistory;
    periods: IReportPeriods;
    chartDateKeys: string[];
    level: number | null;
    chartWidth: number;
}

const TREND_TONES: Record<TTrend, TChipTone> = {
    up: "green",
    same: "neutral",
    down: "yellow",
};

interface IFooterStatProps {
    label: string;
    value: string;
}

const FooterStat = ({ label, value }: IFooterStatProps) => (
    <View className="flex-1 gap-0.5">
        <Text className="font-medium text-[14px] text-ink-soft">{label}</Text>
        <Text className="font-bold text-lg text-ink" style={tabularNums}>
            {value}
        </Text>
    </View>
);

export const GameProgressCard = ({
    gameId,
    history,
    periods,
    chartDateKeys,
    level,
    chartWidth,
}: IGameProgressCardProps) => {
    const game = GAME_CATALOG[gameId];
    const currentWeek = summarizeGamePeriod(history, gameId, periods.currentWeekDateKeys);
    const previousWeek = summarizeGamePeriod(history, gameId, periods.previousWeekDateKeys);
    const chartPeriod = summarizeGamePeriod(history, gameId, chartDateKeys);
    const trend = getTrend(currentWeek.bestCorrectMeasure, previousWeek.bestCorrectMeasure);

    return (
        <View className="gap-4 rounded-2xl bg-surface p-5" style={shadows.card}>
            <View className="flex-row items-center gap-3.5">
                <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                    <game.icon size={22} color={colors.accent} strokeWidth={1.8} />
                </View>

                <View className="flex-1 gap-0.5">
                    <SectionLabel numberOfLines={1}>{game.title}</SectionLabel>
                    <View className="flex-row flex-wrap items-center gap-x-3 gap-y-1">
                        <Text className="font-display text-[26px] tracking-[-0.5px] text-ink" style={tabularNums}>
                            {currentWeek.bestCorrectMeasure === null
                                ? "Sem treino"
                                : game.formatMeasure(currentWeek.bestCorrectMeasure)}
                        </Text>
                        {trend ? <Chip label={TREND_LABELS[trend]} tone={TREND_TONES[trend]} hasDot /> : null}
                    </View>
                </View>
            </View>

            <Text className="-mt-2 font-sans text-[15px] leading-5 text-ink-soft">
                {game.progressMetricTitle} nos últimos 7 dias
                {trend ? ", comparado com os 7 dias anteriores." : "."}
            </Text>

            <LineChart points={buildDailyGameSeries(history, gameId, chartDateKeys)} width={chartWidth} />

            <View className="h-px bg-line" />

            <View className="flex-row gap-3">
                <FooterStat label="Rodadas" value={String(chartPeriod.rounds)} />
                <FooterStat
                    label="Acertos"
                    value={chartPeriod.accuracyPercent === null ? "Sem dados" : `${chartPeriod.accuracyPercent}%`}
                />
                <FooterStat label="Nível atual" value={level === null ? "Sem dados" : String(level)} />
            </View>
        </View>
    );
};
