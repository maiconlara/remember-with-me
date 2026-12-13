import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { ArrowUpRight } from "lucide-react-native";

import { PressableScale } from "@/shared/components";
import { colors, shadows } from "@/shared/utils";

import { GAME_CATALOG } from "@/features/games/shared";

interface IGameCardProps {
    gameId: TGameId;
    level: number;
}

export const GameCard = ({ gameId, level }: IGameCardProps) => {
    const router = useRouter();
    const { icon: GameIcon, title, description, pathname } = GAME_CATALOG[gameId];

    return (
        <PressableScale
            onPress={() => router.push(pathname)}
            accessibilityLabel={title}
            className="w-full rounded-2xl bg-surface p-4"
            style={shadows.card}
            testID={`game-card-${gameId}`}
        >
            <View className="flex-row items-center gap-4">
                <View className="h-14 w-14 items-center justify-center rounded-xl bg-primary-50">
                    <GameIcon size={26} color={colors.accent} strokeWidth={1.8} />
                </View>

                <View className="flex-1 gap-0.5">
                    <Text className="text-[12px] font-semibold uppercase tracking-[1.5px] text-accent">
                        Nível {level}
                    </Text>
                    <Text className="font-bold text-lg text-ink">{title}</Text>
                    <Text className="font-sans text-[15px] leading-5 text-ink-soft">{description}</Text>
                </View>

                <View className="h-10 w-10 items-center justify-center rounded-full bg-cream">
                    <ArrowUpRight size={18} color={colors.ink.soft} strokeWidth={2} />
                </View>
            </View>
        </PressableScale>
    );
};
