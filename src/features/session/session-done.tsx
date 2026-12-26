import { ScrollView, Text, View, useWindowDimensions } from "react-native";

import { useRouter } from "expo-router";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ART } from "@/shared/art";
import { BundledImage, PaintedBackground, SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { shadows, toDateKey } from "@/shared/utils";

import { useGetProgressHistory } from "@/services";

import { CloudSaveInvite } from "@/features/cloud-save";
import { DailyReminderInvite } from "@/features/daily-reminder";
import { GAME_CATALOG, GAME_ORDER } from "@/features/games/shared";

const MAX_MASCOT_SIZE = 200;
const MASCOT_SCREEN_HEIGHT_RATIO = 0.24;
const COVER_SIZE = 48;

const describeCorrectRounds = (correctRounds: number) => {
    if (correctRounds === 0) return "Treinar já faz bem. Amanhã tem mais.";
    if (correctRounds === 1) return "Hoje você acertou 1 rodada.";
    return `Hoje você acertou ${correctRounds} rodadas.`;
};

export const SessionDone = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { height: windowHeight } = useWindowDimensions();
    const { data: history = {} } = useGetProgressHistory();

    const mascotSize = Math.round(Math.min(MAX_MASCOT_SIZE, windowHeight * MASCOT_SCREEN_HEIGHT_RATIO));

    const todayLog = history[toDateKey(new Date())];
    const correctRoundsToday = Object.values(todayLog?.games ?? {}).reduce(
        (total, stats) => total + (stats?.correctRounds ?? 0),
        0,
    );
    const completedTrainingDays = Object.values(history).filter((dayLog) => dayLog.isDailySessionCompleted).length;

    return (
        <PaintedBackground source={ART.pageBackground}>
            <View className="flex-1" style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 16 }}>
                <ScrollView
                    contentContainerStyle={{
                        flexGrow: 1,
                        justifyContent: "center",
                        paddingHorizontal: 24,
                        paddingVertical: 24,
                    }}
                    showsVerticalScrollIndicator={false}
                >
                    <View className="w-full max-w-[560px] items-center gap-5 self-center">
                        <BundledImage
                            source={ART.mascotTrophy}
                            style={{ width: mascotSize, height: mascotSize }}
                            contentFit="contain"
                            accessible={false}
                        />

                        <View className="items-center gap-2">
                            <Text className="text-center font-display text-[34px] leading-10 text-outline">
                                Treino de hoje concluído!
                            </Text>
                            <Text className="text-center font-medium text-lg leading-7 text-ink-soft">
                                {describeCorrectRounds(correctRoundsToday)}
                            </Text>
                        </View>

                        <View
                            className="w-full gap-3 rounded-[28px] border-[3px] border-outline bg-[#FFF8EC] p-5"
                            style={shadows.card}
                        >
                            <SectionLabel>Seu melhor de hoje</SectionLabel>
                            {GAME_ORDER.map((gameId) => {
                                const { cover, title, formatMeasure } = GAME_CATALOG[gameId];
                                const bestCorrectMeasure = todayLog?.games[gameId]?.bestCorrectMeasure ?? 0;

                                return (
                                    <View key={gameId} className="flex-row items-center gap-3">
                                        <BundledImage
                                            source={ART[cover]}
                                            style={{ width: COVER_SIZE, height: COVER_SIZE, borderRadius: 14 }}
                                            contentFit="cover"
                                            accessible={false}
                                        />
                                        <Text className="flex-1 font-semibold text-[17px] text-ink">{title}</Text>
                                        <Text className="font-bold text-[17px] text-ink">
                                            {bestCorrectMeasure > 0 ? formatMeasure(bestCorrectMeasure) : "Sem acerto"}
                                        </Text>
                                    </View>
                                );
                            })}
                        </View>

                        <DailyReminderInvite />
                        <CloudSaveInvite completedTrainingDays={completedTrainingDays} />
                    </View>
                </ScrollView>

                <View className="w-full max-w-[560px] self-center px-6">
                    <Button onPress={() => router.dismissTo("/")} testID="session-done-home">
                        Voltar ao início
                    </Button>
                </View>
            </View>
        </PaintedBackground>
    );
};
