import { Text, View } from "react-native";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";
import { cn, shadows } from "@/shared/utils";

import { GAME_CATALOG } from "@/features/games/shared";

import { type IReportPeriods, type TTrend, getTrend, summarizeGamePeriod } from "./progress-metrics";

interface IGameProgressCardProps {
    gameId: TGameId;
    history: TProgressHistory;
    periods: IReportPeriods;
    level: number;
}

interface IWeekBestMessage {
    label: string | null;
    text: string;
}

interface ITrendMessage {
    text: string;
    containerClassName: string;
    textClassName: string;
}

const COVER_SIZE = 72;

const TREND_MESSAGES: Record<TTrend, ITrendMessage> = {
    up: {
        text: "Melhorou desde a semana passada!",
        containerClassName: "bg-green-200",
        textClassName: "text-green-500",
    },
    same: {
        text: "Igual à semana passada. Continue assim!",
        containerClassName: "bg-jade-soft",
        textClassName: "text-jade-deep",
    },
    down: {
        text: "Continue jogando, você consegue!",
        containerClassName: "bg-yellow-200",
        textClassName: "text-ink",
    },
};

const getWeekBestMessage = (gameId: TGameId, rounds: number, bestCorrectMeasure: number | null): IWeekBestMessage => {
    if (rounds === 0) return { label: null, text: "Ainda não jogou nesta semana." };

    if (!bestCorrectMeasure) return { label: null, text: "Jogou, mas ainda sem acerto. Continue tentando!" };

    return { label: "Seu melhor nesta semana", text: GAME_CATALOG[gameId].formatRecord(bestCorrectMeasure) };
};

/**
 * One game in plain words: its level as a row of steps, the best result of
 * the week and a gentle comparison with the week before.
 */
export const GameProgressCard = ({ gameId, history, periods, level }: IGameProgressCardProps) => {
    const game = GAME_CATALOG[gameId];
    const currentWeek = summarizeGamePeriod(history, gameId, periods.currentWeekDateKeys);
    const previousWeek = summarizeGamePeriod(history, gameId, periods.previousWeekDateKeys);
    const trend = getTrend(currentWeek.bestCorrectMeasure, previousWeek.bestCorrectMeasure);
    const trendMessage = trend ? TREND_MESSAGES[trend] : null;
    const weekBestMessage = getWeekBestMessage(gameId, currentWeek.rounds, currentWeek.bestCorrectMeasure);

    return (
        <View className="gap-4 rounded-[28px] border-[3px] border-outline bg-[#FFF8EC] p-4" style={shadows.card}>
            <View className="flex-row items-center gap-4">
                <BundledImage
                    source={ART[game.cover]}
                    style={{ width: COVER_SIZE, height: COVER_SIZE, borderRadius: 18 }}
                    contentFit="cover"
                    accessible={false}
                />

                <View className="flex-1 gap-0.5">
                    <Text className="font-display text-[22px] leading-7 text-outline">{game.title}</Text>
                    <Text className="font-semibold text-base text-ink-soft">
                        Nível {level} de {game.maxLevel}
                    </Text>
                </View>
            </View>

            <View className="flex-row gap-1.5" accessibilityLabel={`Nível ${level} de ${game.maxLevel}`}>
                {Array.from({ length: game.maxLevel }, (_, index) => (
                    <View
                        key={index}
                        className={cn("h-3.5 flex-1 rounded-full", index < level ? "bg-brick" : "bg-cream")}
                    />
                ))}
            </View>

            <View className="rounded-2xl bg-white px-4 py-3">
                {weekBestMessage.label ? (
                    <Text className="font-medium text-[15px] leading-5 text-ink-soft">{weekBestMessage.label}</Text>
                ) : null}
                <Text
                    className={cn(
                        "leading-6",
                        weekBestMessage.label
                            ? "font-bold text-lg text-ink"
                            : "font-semibold text-[17px] text-ink-soft",
                    )}
                >
                    {weekBestMessage.text}
                </Text>
            </View>

            {trendMessage ? (
                <View className={cn("rounded-2xl px-4 py-3", trendMessage.containerClassName)}>
                    <Text className={cn("font-bold text-base leading-[22px]", trendMessage.textClassName)}>
                        {trendMessage.text}
                    </Text>
                </View>
            ) : null}
        </View>
    );
};
