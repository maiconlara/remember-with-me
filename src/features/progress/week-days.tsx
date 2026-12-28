import { useState } from "react";

import { type LayoutChangeEvent, Text, View } from "react-native";

import { AnswerBadge } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { fromDateKey, getFittingFontSize, getWeekdayShortName, toDateKey } from "@/shared/utils";

import { hasPlayedOn } from "./progress-metrics";

interface IWeekDaysProps {
    history: TProgressHistory;
    dateKeys: string[];
}

const DAY_CIRCLE_SIZE = 40;
const DAY_CIRCLE_GAP = 3;
const DAY_LABEL_FONT_SIZE = 17;
const DAY_LABEL_SIDE_SPACE = 1;
const DAY_LABEL_MAX_FONT_SCALE = 1.2;

/**
 * The last seven days, today at the end, with a check on each day the player
 * came. The names share one size, small enough for the longest to fit.
 */
export const WeekDays = ({ history, dateKeys }: IWeekDaysProps) => {
    const [rowWidth, setRowWidth] = useState<number | null>(null);
    const fontScale = useFontScale(DAY_LABEL_MAX_FONT_SCALE);
    const todayKey = toDateKey(new Date());

    const getDayLabel = (dateKey: string) =>
        dateKey === todayKey ? "Hoje" : getWeekdayShortName(fromDateKey(dateKey));

    const dayWidth = rowWidth === null ? null : rowWidth / dateKeys.length;
    const circleSize =
        dayWidth === null ? DAY_CIRCLE_SIZE : Math.max(0, Math.min(DAY_CIRCLE_SIZE, dayWidth - DAY_CIRCLE_GAP));
    const labelFontSize =
        dayWidth === null
            ? DAY_LABEL_FONT_SIZE
            : Math.min(
                  ...dateKeys.map((dateKey) =>
                      getFittingFontSize({
                          text: getDayLabel(dateKey),
                          font: "semibold",
                          availableWidth: dayWidth - DAY_LABEL_SIDE_SPACE * 2,
                          largestFontSize: DAY_LABEL_FONT_SIZE,
                          fontScale,
                      }),
                  ),
              );

    const storeRowWidth = (event: LayoutChangeEvent) => setRowWidth(event.nativeEvent.layout.width);

    return (
        <View className="w-full flex-row" onLayout={storeRowWidth}>
            {dateKeys.map((dateKey) => {
                const hasPlayed = hasPlayedOn(history[dateKey]);

                return (
                    <View
                        key={dateKey}
                        className="flex-1 items-center gap-1"
                        accessible
                        accessibilityLabel={`${getDayLabel(dateKey)}: ${hasPlayed ? "jogou" : "não jogou"}`}
                    >
                        <Text
                            className="font-semibold text-outline"
                            style={{ fontSize: labelFontSize }}
                            numberOfLines={1}
                            maxFontSizeMultiplier={DAY_LABEL_MAX_FONT_SCALE}
                        >
                            {getDayLabel(dateKey)}
                        </Text>
                        {hasPlayed ? (
                            <AnswerBadge isCorrect size={circleSize} />
                        ) : (
                            <View
                                className="rounded-full border-[2.5px] border-[#B79C78] bg-[#EFE2CA]"
                                style={{ width: circleSize, height: circleSize }}
                            />
                        )}
                    </View>
                );
            })}
        </View>
    );
};
