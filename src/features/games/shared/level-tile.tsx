import { Text, View } from "react-native";

import { PressableDepth } from "@/shared/components";
import { cartoonLabelShadow, cn, colors } from "@/shared/utils";

import { MAX_STARS_PER_LEVEL } from "./level-progress";
import { LevelStars } from "./level-stars";
import { PadlockIcon } from "./padlock-icon";

type TLevelTileState = "open" | "selected" | "locked";

interface ILevelTileProps {
    level: number;
    stars: number;
    isLocked: boolean;
    isSelected: boolean;
    size: number;
    onPress: (level: number) => void;
}

interface ILevelTileStyle {
    faceClassName: string;
    edgeClassName: string;
    shineClassName: string;
    numberClassName: string;
    hasNumberShadow: boolean;
    emptyStarFillColor: string;
    starStrokeColor: string;
}

const LEVEL_TILE_STYLES: Record<TLevelTileState, ILevelTileStyle> = {
    open: {
        faceClassName: "bg-[#FFF4DC]",
        edgeClassName: "bg-[#E0C08E]",
        shineClassName: "bg-white/80",
        numberClassName: "text-outline",
        hasNumberShadow: false,
        emptyStarFillColor: "#DDD3C2",
        starStrokeColor: colors.outline,
    },
    selected: {
        faceClassName: "bg-[#FF9F43]",
        edgeClassName: "bg-[#C9601A]",
        shineClassName: "bg-white/40",
        numberClassName: "text-white",
        hasNumberShadow: true,
        emptyStarFillColor: "#A9470E",
        starStrokeColor: colors.outline,
    },
    locked: {
        faceClassName: "bg-[#E6DCC9]",
        edgeClassName: "bg-[#C4B497]",
        shineClassName: "bg-white/50",
        numberClassName: "text-outline",
        hasNumberShadow: false,
        emptyStarFillColor: "#D6C8AC",
        starStrokeColor: "#A89377",
    },
};

const RADIUS_RATIO = 0.26;
const DEPTH = 5;
const NUMBER_SIZE_RATIO = 0.38;
const STAR_SIZE_RATIO = 0.23;
const PADLOCK_SIZE_RATIO = 0.44;
const SHINE_SIDE_INSET_RATIO = 0.2;
const SHINE_HEIGHT_RATIO = 0.09;
const SHINE_TOP = 5;
const CONTENT_GAP_RATIO = 0.03;
const NUMBER_MAX_FONT_SCALE = 1.2;

const getLevelTileState = (isLocked: boolean, isSelected: boolean): TLevelTileState => {
    if (isLocked) return "locked";
    return isSelected ? "selected" : "open";
};

/**
 * Raised square of one level in the level picker: cream with its number and
 * stars when open, orange when chosen, and a padlock while it is still closed.
 */
export const LevelTile = ({ level, stars, isLocked, isSelected, size, onPress }: ILevelTileProps) => {
    const tileStyle = LEVEL_TILE_STYLES[getLevelTileState(isLocked, isSelected)];
    const faceSize = size - DEPTH;
    const numberSize = Math.round(size * NUMBER_SIZE_RATIO);
    const shineSideInset = Math.round(size * SHINE_SIDE_INSET_RATIO);

    return (
        <PressableDepth
            onPress={() => onPress(level)}
            isDisabled={isLocked}
            isSelected={isSelected}
            hasTapFeedback
            accessibilityLabel={
                isLocked
                    ? `Nível ${level}, ainda fechado`
                    : `Nível ${level}, ${stars} de ${MAX_STARS_PER_LEVEL} estrelas`
            }
            radius={Math.round(size * RADIUS_RATIO)}
            depth={DEPTH}
            faceClassName={cn("items-center justify-center border-[3px] border-outline", tileStyle.faceClassName)}
            faceStyle={{ height: faceSize }}
            edgeClassName={cn("border-[3px] border-outline", tileStyle.edgeClassName)}
            style={{ width: size }}
            testID={`level-tile-${level}`}
        >
            <View
                className={cn("absolute rounded-full", tileStyle.shineClassName)}
                style={{
                    left: shineSideInset,
                    right: shineSideInset,
                    top: SHINE_TOP,
                    height: Math.max(4, Math.round(size * SHINE_HEIGHT_RATIO)),
                }}
            />

            <View className="items-center" style={{ gap: Math.round(size * CONTENT_GAP_RATIO) }}>
                {isLocked ? (
                    <PadlockIcon size={Math.round(size * PADLOCK_SIZE_RATIO)} />
                ) : (
                    <Text
                        className={cn("font-display", tileStyle.numberClassName)}
                        maxFontSizeMultiplier={NUMBER_MAX_FONT_SCALE}
                        style={[
                            { fontSize: numberSize, lineHeight: Math.round(numberSize * 1.1) },
                            tileStyle.hasNumberShadow ? cartoonLabelShadow : null,
                        ]}
                    >
                        {level}
                    </Text>
                )}

                <LevelStars
                    stars={stars}
                    size={Math.round(size * STAR_SIZE_RATIO)}
                    emptyFillColor={tileStyle.emptyStarFillColor}
                    strokeColor={tileStyle.starStrokeColor}
                />
            </View>
        </PressableDepth>
    );
};
