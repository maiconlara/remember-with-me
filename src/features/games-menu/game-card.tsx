import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { ART } from "@/shared/art";
import { BundledImage, PressableDepth } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { getFittingFontSize, getWidestLine, splitTextInTwoLines } from "@/shared/utils";

import { GAME_CATALOG, LevelBadge } from "@/features/games/shared";

interface IGameCardProps {
    gameId: TGameId;
    level: number;
    width: number;
}

const CARD_RADIUS = 26;
const CARD_PADDING = 8;
const BORDER_WIDTH = 3;
const COVER_RADIUS = 20;
const TITLE_SIDE_PADDING = 4;
const TITLE_FONT_SIZE = 20;
const TITLE_LINE_HEIGHT_RATIO = 1.2;
const TITLE_LINES = 2;
const TITLE_MAX_FONT_SCALE = 1.3;

/**
 * Raised outlined card of a game: its painted cover, name and level. The name
 * always fits in two lines, even with the bigger letters the phone may use.
 */
export const GameCard = ({ gameId, level, width }: IGameCardProps) => {
    const router = useRouter();
    const titleFontScale = useFontScale(TITLE_MAX_FONT_SCALE);
    const { cover, title, pathname } = GAME_CATALOG[gameId];
    const coverSize = width - (CARD_PADDING + BORDER_WIDTH) * 2;
    const titleFontSize = getFittingFontSize({
        text: getWidestLine(splitTextInTwoLines(title, "display"), "display"),
        font: "display",
        availableWidth: coverSize - TITLE_SIDE_PADDING * 2,
        largestFontSize: TITLE_FONT_SIZE,
        fontScale: titleFontScale,
    });
    const titleBoxHeight = Math.ceil(TITLE_LINES * TITLE_FONT_SIZE * TITLE_LINE_HEIGHT_RATIO * titleFontScale);

    return (
        <PressableDepth
            onPress={() => router.push(pathname)}
            hasTapFeedback
            accessibilityLabel={`${title}, nível ${level}`}
            radius={CARD_RADIUS}
            depth={6}
            faceClassName="items-center gap-2 border-outline bg-[#FFF8EC] pb-3"
            faceStyle={{ padding: CARD_PADDING, borderWidth: BORDER_WIDTH }}
            edgeClassName="bg-outline"
            style={{ width }}
            testID={`game-card-${gameId}`}
        >
            <BundledImage
                source={ART[cover]}
                style={{ width: coverSize, height: coverSize, borderRadius: COVER_RADIUS }}
                contentFit="cover"
            />

            <View className="justify-center" style={{ height: titleBoxHeight, paddingHorizontal: TITLE_SIDE_PADDING }}>
                <Text
                    className="text-center font-display text-outline"
                    style={{ fontSize: titleFontSize, lineHeight: Math.round(titleFontSize * TITLE_LINE_HEIGHT_RATIO) }}
                    numberOfLines={TITLE_LINES}
                    maxFontSizeMultiplier={TITLE_MAX_FONT_SCALE}
                >
                    {title}
                </Text>
            </View>

            <LevelBadge level={level} />
        </PressableDepth>
    );
};
