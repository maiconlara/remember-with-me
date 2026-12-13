import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { PressableDepth } from "@/shared/components";
import { Illustration } from "@/shared/illustrations";
import { cn } from "@/shared/utils";

import { GAME_CATALOG, LevelBadge } from "@/features/games/shared";

interface IGameCardProps {
    gameId: TGameId;
    level: number;
    width: number;
}

const CARD_RADIUS = 26;
const ILLUSTRATION_SIZE = 84;

/**
 * Raised tile in the color of the game, with its picture, name and level,
 * like a game menu.
 */
export const GameCard = ({ gameId, level, width }: IGameCardProps) => {
    const router = useRouter();
    const { illustration, title, pathname, faceClassName, edgeClassName } = GAME_CATALOG[gameId];

    return (
        <PressableDepth
            onPress={() => router.push(pathname)}
            hasHaptic
            accessibilityLabel={`${title}, nível ${level}`}
            radius={CARD_RADIUS}
            depth={6}
            faceClassName={cn("items-center gap-2 px-3 pb-4 pt-5", faceClassName)}
            edgeClassName={edgeClassName}
            style={{ width }}
            testID={`game-card-${gameId}`}
        >
            <Illustration name={illustration} size={ILLUSTRATION_SIZE} />

            <View className="h-12 justify-center">
                <Text className="text-center font-bold text-[19px] leading-6 text-ink" numberOfLines={2}>
                    {title}
                </Text>
            </View>

            <LevelBadge level={level} />
        </PressableDepth>
    );
};
