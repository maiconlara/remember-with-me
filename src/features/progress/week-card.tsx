import { Text, View } from "react-native";

import { Illustration, type TIllustrationName } from "@/shared/illustrations";
import { cn, fromDateKey, getWeekdayShortName, shadows, toDateKey } from "@/shared/utils";

import { type IReportPeriods, countTrainingStreak, hasPlayedOn, summarizeOverallPeriod } from "./progress-metrics";

interface IWeekCardProps {
    history: TProgressHistory;
    periods: IReportPeriods;
}

interface IWeekMessage {
    illustration: TIllustrationName;
    title: string;
    detail: string;
}

const MIN_STREAK_TO_SHOW = 2;
const DAY_CIRCLE_SIZE = 34;

/**
 * Picks an encouraging headline for the week from how many of the last
 * seven days had at least one game.
 *
 * @param daysPlayed - Days with at least one round in the last seven days.
 */
const getWeekMessage = (daysPlayed: number): IWeekMessage => {
    if (daysPlayed === 0) {
        return {
            illustration: "seedling",
            title: "Que tal jogar hoje?",
            detail: "Nenhum jogo nos últimos 7 dias. Um jogo rapidinho já ajuda.",
        };
    }

    const detail =
        daysPlayed === 7 ? "Você jogou todos os dias da semana!" : `Você jogou em ${daysPlayed} dos últimos 7 dias.`;

    if (daysPlayed <= 2) return { illustration: "thumbsUp", title: "Bom começo!", detail };
    if (daysPlayed <= 5) return { illustration: "clappingHands", title: "Muito bem!", detail };
    return { illustration: "trophy", title: "Que semana!", detail };
};

/**
 * Summary of the last seven days in plain words, with a star on each day she
 * played.
 */
export const WeekCard = ({ history, periods }: IWeekCardProps) => {
    const today = new Date();
    const todayKey = toDateKey(today);
    const { daysPlayed } = summarizeOverallPeriod(history, periods.currentWeekDateKeys);
    const trainingStreak = countTrainingStreak(history, today);
    const weekMessage = getWeekMessage(daysPlayed);

    return (
        <View className="gap-5 rounded-[28px] bg-surface p-5" style={shadows.card}>
            <View className="flex-row items-center gap-4">
                <Illustration name={weekMessage.illustration} size={72} />

                <View className="flex-1 gap-1">
                    <Text className="font-display text-[24px] leading-[30px] tracking-[-0.3px] text-ink">
                        {weekMessage.title}
                    </Text>
                    <Text className="font-medium text-[17px] leading-6 text-ink-soft">{weekMessage.detail}</Text>
                </View>
            </View>

            {trainingStreak >= MIN_STREAK_TO_SHOW ? (
                <View className="flex-row items-center gap-2 self-start rounded-full bg-yellow-200 py-2 pl-2.5 pr-4">
                    <Illustration name="fire" size={26} />
                    <Text className="font-bold text-[17px] text-ink">{trainingStreak} dias seguidos jogando</Text>
                </View>
            ) : null}

            <View className="flex-row">
                {periods.currentWeekDateKeys.map((dateKey) => {
                    const hasPlayed = hasPlayedOn(history[dateKey]);
                    const isToday = dateKey === todayKey;

                    return (
                        <View key={dateKey} className="flex-1 items-center gap-1.5">
                            <Text
                                className={cn(
                                    "text-[14px]",
                                    isToday ? "font-bold text-accent" : "font-semibold text-ink-soft",
                                )}
                            >
                                {isToday ? "Hoje" : getWeekdayShortName(fromDateKey(dateKey))}
                            </Text>
                            <View
                                className={cn(
                                    "items-center justify-center rounded-full",
                                    hasPlayed ? "bg-yellow-200" : "bg-cream",
                                    isToday && !hasPlayed && "border-2 border-dashed border-primary-300 bg-surface",
                                )}
                                style={{ width: DAY_CIRCLE_SIZE, height: DAY_CIRCLE_SIZE }}
                                accessibilityLabel={hasPlayed ? "Jogou neste dia" : "Não jogou neste dia"}
                            >
                                {hasPlayed ? <Illustration name="star" size={24} /> : null}
                            </View>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};
