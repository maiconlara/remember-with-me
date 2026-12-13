import { ScrollView, Text, View } from "react-native";

import { SectionLabel } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { GAME_ORDER } from "@/features/games/shared";

import { DailyTrainingCard } from "./daily-training-card";
import { GameCard } from "./game-card";

export const Training = () => {
    const { data: gameLevels } = useGetGameLevels();

    return (
        <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingBottom: 16 }}
            showsVerticalScrollIndicator={false}
        >
            <View className="w-full max-w-[712px] gap-4 self-center">
                <Text className="py-1 font-display text-[32px] tracking-[-0.5px] text-ink">Treino</Text>

                <DailyTrainingCard />

                <View className="mt-3 gap-1">
                    <SectionLabel>Jogos livres</SectionLabel>
                    <Text className="font-sans text-[15px] leading-5 text-ink-soft">
                        Jogue quanto quiser. Cada jogo fica mais difícil conforme você acerta.
                    </Text>
                </View>

                {GAME_ORDER.map((gameId) => (
                    <GameCard key={gameId} gameId={gameId} level={gameLevels?.[gameId].level ?? 1} />
                ))}
            </View>
        </ScrollView>
    );
};
