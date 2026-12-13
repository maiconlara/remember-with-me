import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { CalendarCheck, Check, Play, RotateCcw } from "lucide-react-native";

import { SectionLabel } from "@/shared/components";
import { Button, Chip } from "@/shared/components/ui";
import { cn, colors, shadows, toDateKey } from "@/shared/utils";

import { useGetProgressHistory } from "@/services";

import { DAILY_SESSION_MINUTES, DAILY_SESSION_STEPS, GAME_CATALOG } from "@/features/games/shared";

export const DailyTrainingCard = () => {
    const router = useRouter();
    const { data: history = {} } = useGetProgressHistory();

    const todayLog = history[toDateKey(new Date())];
    const isCompletedToday = todayLog?.isDailySessionCompleted ?? false;

    const startTraining = () => {
        const firstStep = DAILY_SESSION_STEPS[0];
        router.push({ pathname: GAME_CATALOG[firstStep.gameId].pathname, params: { step: "0" } });
    };

    return (
        <View className="gap-4 rounded-2xl bg-surface p-5" style={shadows.card}>
            <View className="flex-row items-center gap-4">
                <View className="h-14 w-14 items-center justify-center rounded-2xl bg-primary-500">
                    <CalendarCheck size={26} color="#FFFFFF" strokeWidth={1.8} />
                </View>

                <View className="flex-1 gap-0.5">
                    <SectionLabel>Treino de hoje</SectionLabel>
                    <Text className="font-bold text-xl tracking-[-0.3px] text-ink">
                        {DAILY_SESSION_STEPS.length} jogos, uns {DAILY_SESSION_MINUTES} minutos
                    </Text>
                </View>
            </View>

            {isCompletedToday ? <Chip label="Treino de hoje concluído" tone="green" hasDot /> : null}

            <View className="h-px bg-line" />

            <View className="gap-3">
                {DAILY_SESSION_STEPS.map(({ gameId, roundsGoal }, index) => {
                    const { icon: GameIcon, title } = GAME_CATALOG[gameId];
                    const hasPlayedToday = (todayLog?.games[gameId]?.rounds ?? 0) > 0;

                    return (
                        <View key={gameId} className="flex-row items-center gap-3">
                            <View
                                className={cn(
                                    "h-10 w-10 items-center justify-center rounded-full",
                                    hasPlayedToday ? "bg-green-200" : "bg-primary-50",
                                )}
                            >
                                {hasPlayedToday ? (
                                    <Check size={18} color={colors.green[400]} strokeWidth={2.6} />
                                ) : (
                                    <GameIcon size={18} color={colors.accent} strokeWidth={2} />
                                )}
                            </View>
                            <Text className="flex-1 font-semibold text-[17px] text-ink">
                                {index + 1}. {title}
                            </Text>
                            <Text className="font-medium text-[15px] text-ink-muted">{roundsGoal} rodadas</Text>
                        </View>
                    );
                })}
            </View>

            <Button
                iconRight={{ icon: isCompletedToday ? RotateCcw : Play }}
                onPress={startTraining}
                className="mt-1"
                testID="daily-training-start"
            >
                {isCompletedToday ? "Treinar de novo" : "Começar treino"}
            </Button>
        </View>
    );
};
