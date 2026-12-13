import { ScrollView, Text, View } from "react-native";

import { useRouter } from "expo-router";

import { House } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { Illustration } from "@/shared/illustrations";
import { cn, shadows, toDateKey } from "@/shared/utils";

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
                    <View className="h-44 w-56 items-center justify-end">
                        <Illustration
                            name="partyPopper"
                            size={64}
                            style={{ position: "absolute", left: 0, top: 4, transform: [{ scaleX: -1 }] }}
                        />
                        <Illustration name="partyPopper" size={64} style={{ position: "absolute", right: 0, top: 4 }} />
                        <View className="h-36 w-36 items-center justify-center rounded-full bg-sunny/40">
                            <Illustration name="trophy" size={104} />
                        </View>
                    </View>

                    <View className="items-center gap-2">
                        <Text className="text-center font-display text-[32px] leading-10 tracking-[-0.5px] text-ink">
                            Treino de hoje concluído!
                        </Text>
                        <Text className="text-center font-medium text-lg leading-7 text-ink-soft">
                            {describeCorrectRounds(correctRoundsToday)}
                        </Text>
                    </View>

                    <View className="w-full gap-3 rounded-[28px] bg-surface p-5" style={shadows.card}>
                        <SectionLabel>Seu melhor de hoje</SectionLabel>
                        {GAME_ORDER.map((gameId) => {
                            const { illustration, faceClassName, title, formatMeasure } = GAME_CATALOG[gameId];
                            const bestCorrectMeasure = todayLog?.games[gameId]?.bestCorrectMeasure ?? 0;

                            return (
                                <View key={gameId} className="flex-row items-center gap-3">
                                    <View
                                        className={cn(
                                            "h-12 w-12 items-center justify-center rounded-2xl",
                                            faceClassName,
                                        )}
                                    >
                                        <Illustration name={illustration} size={34} />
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
