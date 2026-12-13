import { Text, View } from "react-native";

import { RingedIcon, SectionLabel } from "@/shared/components";
import { shadows } from "@/shared/utils";

import { GAME_CATALOG } from "./game-catalog";

interface IStartPanelProps {
    gameId: TGameId;
}

export const StartPanel = ({ gameId }: IStartPanelProps) => {
    const game = GAME_CATALOG[gameId];

    return (
        <View className="flex-1 items-center justify-center gap-6 py-4">
            <RingedIcon icon={game.icon} tone="primary" />

            <View className="items-center gap-1.5">
                <Text className="text-center font-display text-[30px] tracking-[-0.5px] text-ink">{game.title}</Text>
                <Text className="text-center font-sans text-[17px] leading-6 text-ink-soft">{game.description}</Text>
            </View>

            <View className="w-full gap-4 rounded-2xl bg-surface p-5" style={shadows.card}>
                <SectionLabel>Como jogar</SectionLabel>

                {game.howToPlaySteps.map((stepText, index) => (
                    <View key={stepText} className="flex-row items-center gap-3.5">
                        <View className="h-10 w-10 items-center justify-center rounded-full bg-primary-50">
                            <Text className="font-bold text-base text-accent">{index + 1}</Text>
                        </View>
                        <Text className="flex-1 font-medium text-[17px] leading-6 text-ink">{stepText}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
};
