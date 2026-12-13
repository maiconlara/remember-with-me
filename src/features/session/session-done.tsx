import { ScrollView, Text, View } from "react-native";

import { useRouter } from "expo-router";

import { CircleCheck, House } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { RingedIcon, SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { colors, shadows, toDateKey } from "@/shared/utils";

import { useGetProgressHistory } from "@/services";

import { GAME_CATALOG, GAME_ORDER } from "@/features/games/shared";

const describeCorrectRounds = (correctRounds: number) => {
    if (correctRounds === 0) return "Treinar já faz bem. Amanhã tem mais.";
    if (correctRounds === 1) return "Hoje você acertou 1 rodada.";
    return `Hoje você acertou ${correctRounds} rodadas.`;
};

export const SessionDone = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { data: history = {} } = useGetProgressHistory();

    const todayLog = history[toDateKey(new Date())];
    const correctRoundsToday = Object.values(todayLog?.games ?? {}).reduce(
        (total, stats) => total + (stats?.correctRounds ?? 0),
        0,
    );

    return (
        <View className="flex-1 bg-background" style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 16 }}>
            <ScrollView
                contentContainerStyle={{
                    flexGrow: 1,
                    justifyContent: "center",
                    paddingHorizontal: 24,
                    paddingVertical: 24,
                }}
                showsVerticalScrollIndicator={false}
            >
                <View className="w-full max-w-[560px] items-center gap-6 self-center">
                    <RingedIcon icon={CircleCheck} tone="green" />

                    <View className="items-center gap-2">
                        <Text className="text-center font-display text-[32px] leading-10 tracking-[-0.5px] text-ink">
                            Treino de hoje concluído
                        </Text>
                        <Text className="text-center font-sans text-lg leading-7 text-ink-soft">
                            {describeCorrectRounds(correctRoundsToday)}
                        </Text>
                    </View>

                    <View className="w-full gap-3 rounded-2xl bg-surface p-5" style={shadows.card}>
                        <SectionLabel>Melhor marca de hoje</SectionLabel>
                        {GAME_ORDER.map((gameId) => {
                            const { icon: GameIcon, title, formatMeasure } = GAME_CATALOG[gameId];
                            const bestCorrectMeasure = todayLog?.games[gameId]?.bestCorrectMeasure ?? 0;

                            return (
                                <View key={gameId} className="flex-row items-center gap-3">
                                    <View className="h-10 w-10 items-center justify-center rounded-xl bg-primary-50">
                                        <GameIcon size={18} color={colors.accent} strokeWidth={2} />
                                    </View>
                                    <Text className="flex-1 font-semibold text-[17px] text-ink">{title}</Text>
                                    <Text className="font-bold text-[17px] text-ink">
                                        {bestCorrectMeasure > 0 ? formatMeasure(bestCorrectMeasure) : "Sem acerto"}
                                    </Text>
                                </View>
                            );
                        })}
                    </View>
                </View>
            </ScrollView>

            <View className="w-full max-w-[560px] self-center px-6">
                <Button iconLeft={{ icon: House }} onPress={() => router.dismissTo("/")} testID="session-done-home">
                    Voltar ao início
                </Button>
            </View>
        </View>
    );
};
