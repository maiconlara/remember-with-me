import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { Check, Play, RotateCcw } from "lucide-react-native";

import { Button } from "@/shared/components/ui";
import { Illustration } from "@/shared/illustrations";
import { cn, shadows, toDateKey } from "@/shared/utils";

import { useGetProgressHistory } from "@/services";

import { DAILY_SESSION_MINUTES, DAILY_SESSION_STEPS, GAME_CATALOG } from "@/features/games/shared";
import { countTrainingStreak } from "@/features/progress";

const MIN_STREAK_TO_SHOW = 2;
const STOP_SIZE = 60;
const STOP_ILLUSTRATION_SIZE = 38;

const describeDailyTraining = (isCompletedToday: boolean, playedStepsCount: number) => {
    if (isCompletedToday) return "Feito! Você pode jogar de novo se quiser.";
    if (playedStepsCount > 0) return `${playedStepsCount} de ${DAILY_SESSION_STEPS.length} jogos feitos hoje.`;
    return `${DAILY_SESSION_STEPS.length} jogos rapidinhos, uns ${DAILY_SESSION_MINUTES} minutos.`;
};

/**
 * Colored card that invites her to the daily training: the games of the day
 * as stops on a path, each one checked once played today.
 */
export const DailyTrainingCard = () => {
    const router = useRouter();
    const { data: history = {} } = useGetProgressHistory();

    const today = new Date();
    const todayLog = history[toDateKey(today)];
    const trainingStreak = countTrainingStreak(history, today);
    const isCompletedToday = todayLog?.isDailySessionCompleted ?? false;
    const playedStepsCount = DAILY_SESSION_STEPS.filter(
        ({ gameId }) => (todayLog?.games[gameId]?.rounds ?? 0) > 0,
    ).length;

    const startTraining = () => {
        const firstStep = DAILY_SESSION_STEPS[0];
        router.push({ pathname: GAME_CATALOG[firstStep.gameId].pathname, params: { step: "0" } });
    };

    return (
        <View className="overflow-hidden rounded-[28px] bg-primary-500 px-5 pb-5 pt-6" style={shadows.floating}>
            <View className="absolute -right-12 -top-14 h-48 w-48 rounded-full bg-white/10" />
            <View className="absolute -bottom-20 -left-12 h-44 w-44 rounded-full bg-white/5" />

            <View className="flex-row items-center gap-3">
                <View className="flex-1 gap-1">
                    <Text className="font-display text-[28px] leading-[34px] tracking-[-0.5px] text-white">
                        Treino de hoje
                    </Text>
                    <Text className="font-medium text-[17px] leading-6 text-white/85">
                        {describeDailyTraining(isCompletedToday, playedStepsCount)}
                    </Text>

                    {trainingStreak >= MIN_STREAK_TO_SHOW ? (
                        <View className="mt-2 flex-row items-center gap-1.5 self-start rounded-full bg-white/15 py-1.5 pl-2 pr-3.5">
                            <Illustration name="fire" size={22} />
                            <Text className="font-bold text-base text-white">{trainingStreak} dias seguidos</Text>
                        </View>
                    ) : null}
                </View>

                <Illustration name={isCompletedToday ? "trophy" : "directHit"} size={68} />
            </View>

            <View className="mt-6 flex-row">
                <View
                    className="absolute h-1 rounded-full bg-white/25"
                    style={{ top: STOP_SIZE / 2 - 2, left: "12.5%", right: "12.5%" }}
                />

                {DAILY_SESSION_STEPS.map(({ gameId }) => {
                    const { illustration, shortTitle } = GAME_CATALOG[gameId];
                    const hasPlayedToday = (todayLog?.games[gameId]?.rounds ?? 0) > 0;

                    return (
                        <View key={gameId} className="flex-1 items-center gap-2">
                            <View
                                className={cn(
                                    "items-center justify-center rounded-full",
                                    hasPlayedToday ? "bg-green-200" : "bg-white",
                                )}
                                style={{ width: STOP_SIZE, height: STOP_SIZE }}
                            >
                                <Illustration name={illustration} size={STOP_ILLUSTRATION_SIZE} />

                                {hasPlayedToday ? (
                                    <View className="absolute -right-1 -top-1 h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-green-400">
                                        <Check size={15} color="#FFFFFF" strokeWidth={3.2} />
                                    </View>
                                ) : null}
                            </View>

                            <Text className="text-center font-semibold text-[15px] text-white" numberOfLines={1}>
                                {shortTitle}
                            </Text>
                        </View>
                    );
                })}
            </View>

            <Button
                variant="highlight"
                iconRight={{ icon: isCompletedToday ? RotateCcw : Play }}
                onPress={startTraining}
                className="mt-6"
                testID="daily-training-start"
            >
                {isCompletedToday ? "Treinar de novo" : "Começar treino"}
            </Button>
        </View>
    );
};
