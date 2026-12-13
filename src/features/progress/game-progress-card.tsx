import { Text, View } from "react-native";

import { Illustration, type TIllustrationName } from "@/shared/illustrations";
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
    illustration: TIllustrationName;
    label: string | null;
    text: string;
}

interface ITrendMessage {
    illustration: TIllustrationName;
    text: string;
    containerClassName: string;
    textClassName: string;
}

const TREND_MESSAGES: Record<TTrend, ITrendMessage> = {
    up: {
        illustration: "partyPopper",
        text: "Melhorou desde a semana passada!",
        containerClassName: "bg-green-200",
        textClassName: "text-green-500",
    },
    same: {
        illustration: "thumbsUp",
        text: "Igual à semana passada. Continue assim!",
        containerClassName: "bg-primary-50",
        textClassName: "text-accent",
    },
    down: {
        illustration: "flexedBiceps",
        text: "Continue jogando, você consegue!",
        containerClassName: "bg-yellow-200",
        textClassName: "text-ink",
    },
};

const getWeekBestMessage = (gameId: TGameId, rounds: number, bestCorrectMeasure: number | null): IWeekBestMessage => {
    if (rounds === 0) return { illustration: "seedling", label: null, text: "Ainda não jogou nesta semana." };

    if (!bestCorrectMeasure) {
        return { illustration: "flexedBiceps", label: null, text: "Jogou, mas ainda sem acerto. Continue tentando!" };
    }

    return {
        illustration: "firstPlaceMedal",
        label: "Seu melhor nesta semana",
        text: GAME_CATALOG[gameId].formatRecord(bestCorrectMeasure),
    };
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
        <View className="gap-4 rounded-[28px] bg-surface p-5" style={shadows.card}>
            <View className="flex-row items-center gap-4">
                <View className={cn("h-16 w-16 items-center justify-center rounded-2xl", game.faceClassName)}>
                    <Illustration name={game.illustration} size={46} />
                </View>

                <View className="flex-1 gap-0.5">
                    <Text className="font-bold text-[20px] leading-[26px] text-ink">{game.title}</Text>
                    <Text className="font-semibold text-base text-ink-soft">
                        Nível {level} de {game.maxLevel}
                    </Text>
                </View>
            </View>

            <View className="flex-row gap-1.5" accessibilityLabel={`Nível ${level} de ${game.maxLevel}`}>
                {Array.from({ length: game.maxLevel }, (_, index) => (
                    <View
                        key={index}
                        className={cn("h-3 flex-1 rounded-full", index < level ? "bg-primary-500" : "bg-cream")}
                    />
                ))}
            </View>

            <View className="flex-row items-center gap-3 rounded-2xl bg-background p-3">
                <Illustration name={weekBestMessage.illustration} size={44} />

                <View className="flex-1">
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
            </View>

            {trendMessage ? (
                <View className={cn("flex-row items-center gap-3 rounded-2xl p-3", trendMessage.containerClassName)}>
                    <Illustration name={trendMessage.illustration} size={32} />
                    <Text className={cn("flex-1 font-bold text-base leading-[22px]", trendMessage.textClassName)}>
                        {trendMessage.text}
                    </Text>
                </View>
            ) : null}
        </View>
    );
};
