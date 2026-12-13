import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { ART } from "@/shared/art";
import { BundledImage, PressableDepth } from "@/shared/components";

import { GAME_CATALOG, LevelBadge } from "@/features/games/shared";

interface IGameCardProps {
    gameId: TGameId;
    level: number;
    width: number;
}

const CARD_RADIUS = 26;
const CARD_PADDING = 8;
const COVER_RADIUS = 20;

/**
 * Raised outlined card of a game: its painted cover, name and level.
 */
export const GameCard = ({ gameId, level, width }: IGameCardProps) => {
    const router = useRouter();
    const { cover, title, pathname } = GAME_CATALOG[gameId];
    const coverSize = width - CARD_PADDING * 2 - 6;

    return (
        <PressableDepth
            onPress={() => router.push(pathname)}
            hasTapFeedback
            accessibilityLabel={`${title}, nível ${level}`}
            radius={CARD_RADIUS}
            depth={6}
            faceClassName="items-center gap-2 border-[3px] border-outline bg-[#FFF8EC] pb-3"
            faceStyle={{ padding: CARD_PADDING }}
            edgeClassName="bg-outline"
            style={{ width }}
            testID={`game-card-${gameId}`}
        >
            <BundledImage
                source={ART[cover]}
                style={{ width: coverSize, height: coverSize, borderRadius: COVER_RADIUS }}
                contentFit="cover"
            />

            <View className="h-12 justify-center px-1">
                <Text className="text-center font-display text-[20px] leading-6 text-outline" numberOfLines={2}>
                    {title}
                </Text>
            </View>

            <LevelBadge level={level} />
        </PressableDepth>
    );
};
