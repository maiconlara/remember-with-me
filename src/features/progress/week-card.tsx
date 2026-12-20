import { useState } from "react";

import { type LayoutChangeEvent, Text, View } from "react-native";

import { Check } from "lucide-react-native";

import { ART, type TArtName } from "@/shared/art";
import { BundledImage } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { cn, fromDateKey, getFittingFontSize, getWeekdayShortName, shadows, toDateKey } from "@/shared/utils";

import { type IReportPeriods, countTrainingStreak, hasPlayedOn, summarizeOverallPeriod } from "./progress-metrics";

interface IWeekCardProps {
    history: TProgressHistory;
    periods: IReportPeriods;
}

interface IWeekMessage {
    mascot: TArtName;
    title: string;
    detail: string;
}

const MIN_STREAK_TO_SHOW = 2;
const DAY_CIRCLE_SIZE = 34;
const DAY_LABEL_FONT_SIZE = 14;
const DAY_LABEL_SIDE_SPACE = 2;
const MASCOT_SIZE = 96;

/**
 * Picks an encouraging headline and mascot pose for the week from how many
 * of the last seven days had at least one game.
 *
 * @param daysPlayed - Days with at least one round in the last seven days.
 */
const getWeekMessage = (daysPlayed: number): IWeekMessage => {
    if (daysPlayed === 0) {
        return {
            mascot: "mascotEncouraging",
            title: "Que tal jogar hoje?",
            detail: "Nenhum jogo nos últimos 7 dias. Um jogo rapidinho já ajuda.",
        };
    }

    const detail =
        daysPlayed === 7 ? "Você jogou todos os dias da semana!" : `Você jogou em ${daysPlayed} dos últimos 7 dias.`;

    if (daysPlayed <= 2) return { mascot: "mascotEncouraging", title: "Bom começo!", detail };
    if (daysPlayed <= 5) return { mascot: "mascotCheering", title: "Muito bem!", detail };
    return { mascot: "mascotTrophy", title: "Que semana!", detail };
};

/**
 * Summary of the last seven days in plain words, with each played day marked.
 * The day names share one size, small enough for the longest to fit its column.
 */
export const WeekCard = ({ history, periods }: IWeekCardProps) => {
    const [weekRowWidth, setWeekRowWidth] = useState<number | null>(null);
    const fontScale = useFontScale();
    const today = new Date();
    const todayKey = toDateKey(today);

    const getDayLabel = (dateKey: string) =>
        dateKey === todayKey ? "Hoje" : getWeekdayShortName(fromDateKey(dateKey));
    const dayColumnWidth = weekRowWidth === null ? null : weekRowWidth / periods.currentWeekDateKeys.length;
    const dayLabelFontSize =
        dayColumnWidth === null
            ? DAY_LABEL_FONT_SIZE
            : Math.min(
                  ...periods.currentWeekDateKeys.map((dateKey) =>
                      getFittingFontSize({
                          text: getDayLabel(dateKey),
                          font: dateKey === todayKey ? "bold" : "semibold",
                          availableWidth: dayColumnWidth - DAY_LABEL_SIDE_SPACE * 2,
                          largestFontSize: DAY_LABEL_FONT_SIZE,
                          fontScale,
                      }),
                  ),
              );

    const storeWeekRowWidth = (event: LayoutChangeEvent) => setWeekRowWidth(event.nativeEvent.layout.width);
    const { daysPlayed } = summarizeOverallPeriod(history, periods.currentWeekDateKeys);
    const trainingStreak = countTrainingStreak(history, today);
    const weekMessage = getWeekMessage(daysPlayed);

    return (
        <View className="gap-5 rounded-[28px] border-[3px] border-outline bg-[#FFF8EC] p-5" style={shadows.card}>
            <View className="flex-row items-center gap-3">
                <BundledImage
                    source={ART[weekMessage.mascot]}
                    style={{ width: MASCOT_SIZE, height: MASCOT_SIZE }}
                    contentFit="contain"
                    accessible={false}
                />

                <View className="flex-1 gap-1">
                    <Text className="font-display text-[26px] leading-8 text-outline">{weekMessage.title}</Text>
                    <Text className="font-medium text-[17px] leading-6 text-ink-soft">{weekMessage.detail}</Text>
                </View>
            </View>

            {trainingStreak >= MIN_STREAK_TO_SHOW ? (
                <View className="self-start rounded-full border-2 border-outline bg-sunny px-4 py-1.5">
                    <Text className="font-rounded text-[17px] text-outline">
                        {trainingStreak} dias seguidos jogando
                    </Text>
                </View>
            ) : null}

            <View className="flex-row" onLayout={storeWeekRowWidth}>
                {periods.currentWeekDateKeys.map((dateKey) => {
                    const hasPlayed = hasPlayedOn(history[dateKey]);
                    const isToday = dateKey === todayKey;

                    return (
                        <View key={dateKey} className="flex-1 items-center gap-1.5">
                            <Text
                                className={isToday ? "font-bold text-brick" : "font-semibold text-ink-soft"}
                                style={{ fontSize: dayLabelFontSize }}
                                numberOfLines={1}
                            >
                                {getDayLabel(dateKey)}
                            </Text>
                            <View
                                className={cn(
                                    "items-center justify-center rounded-full",
                                    hasPlayed ? "border-2 border-outline bg-leaf" : "bg-cream",
                                    isToday && !hasPlayed && "border-2 border-dashed border-brick bg-white",
                                )}
                                style={{ width: DAY_CIRCLE_SIZE, height: DAY_CIRCLE_SIZE }}
                                accessibilityLabel={hasPlayed ? "Jogou neste dia" : "Não jogou neste dia"}
                            >
                                {hasPlayed ? <Check size={18} color="#FFFFFF" strokeWidth={3.4} /> : null}
                            </View>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};
