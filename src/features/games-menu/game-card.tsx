import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { ART } from "@/shared/art";
import { ArtPicture, BundledImage, LetteringText, PressableDepth, WoodFill } from "@/shared/components";
import { splitTextInTwoLines } from "@/shared/utils";

import { GAME_CATALOG, MAX_STARS_PER_LEVEL } from "@/features/games/shared";

import { GAME_CARD } from "./game-card-measures";

interface IGameCardProps {
    gameId: TGameId;
    earnedStars: number;
    width: number;
    coverHeight: number;
}

const CARD_RADIUS = 24;
const CARD_DEPTH = 6;
const COVER_RADIUS = 16;
const TITLE_FONT_SIZE = 21;
const TITLE_MAX_FONT_SCALE = 1.15;
const STAR_SIZE = 24;
const STAR_PILL_MAX_FONT_SCALE = 1.15;

/**
 * Wooden card of a game: its painted cover, its name in two lines and, on a
 * pill over the top edge, the stars earned so far.
 */
export const GameCard = ({ gameId, earnedStars, width, coverHeight }: IGameCardProps) => {
    const router = useRouter();
    const { cover, title, pathname, maxLevel } = GAME_CATALOG[gameId];
    const totalStars = maxLevel * MAX_STARS_PER_LEVEL;

    return (
        <View style={{ width }}>
            <PressableDepth
                onPress={() => router.push(pathname)}
                hasTapFeedback
                accessibilityLabel={`${title}, ${earnedStars} de ${totalStars} estrelas`}
                radius={CARD_RADIUS}
                depth={CARD_DEPTH}
                faceClassName="overflow-hidden border-outline"
                faceStyle={{ padding: GAME_CARD.padding, borderWidth: GAME_CARD.outlineWidth }}
                edgeClassName="border-[3px] border-outline bg-[#6B2C08]"
                testID={`game-card-${gameId}`}
            >
                <WoodFill />
                <View
                    className="absolute inset-0 border-2 border-[#F5BC48]"
                    style={{ borderRadius: CARD_RADIUS - GAME_CARD.outlineWidth }}
                />

                <View
                    className="overflow-hidden border-[3px] border-outline"
                    style={{ height: coverHeight, borderRadius: COVER_RADIUS }}
                >
                    <BundledImage source={ART[cover]} style={{ flex: 1 }} contentFit="cover" accessible={false} />
                </View>

                <View className="justify-center" style={{ height: GAME_CARD.titleHeight }}>
                    {splitTextInTwoLines(title, "display").map((titleLine) => (
                        <LetteringText
                            key={titleLine}
                            text={titleLine}
                            largestFontSize={TITLE_FONT_SIZE}
                            maxFontScale={TITLE_MAX_FONT_SCALE}
                        />
                    ))}
                </View>
            </PressableDepth>

            <View
                pointerEvents="none"
                className="absolute flex-row items-center gap-1 self-center rounded-full border-[3px] border-outline bg-white pl-1.5 pr-3"
                style={{ top: -GAME_CARD.pillRise, height: GAME_CARD.pillHeight }}
            >
                <ArtPicture artName="star" size={STAR_SIZE} />
                <Text
                    className="font-display text-lg leading-6 text-outline"
                    maxFontSizeMultiplier={STAR_PILL_MAX_FONT_SCALE}
                    numberOfLines={1}
                >
                    {earnedStars} de {totalStars}
                </Text>
            </View>
        </View>
    );
};
