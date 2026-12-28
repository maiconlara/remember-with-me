import { Text, View } from "react-native";

import { ArtPicture, type IGradientStop, PressableDepth, VerticalGradient } from "@/shared/components";
import { cn } from "@/shared/utils";

import type { ILevelPathPoint } from "./level-path-layout";
import { MAX_STARS_PER_LEVEL } from "./level-progress";
import { LevelStars } from "./level-stars";

type TLevelStoneState = "open" | "selected" | "locked";

interface ILevelStoneProps {
    level: number;
    stars: number;
    isLocked: boolean;
    isSelected: boolean;
    place: ILevelPathPoint;
    unit: number;
    onPress: (level: number) => void;
}

interface ILevelStoneStyle {
    size: number;
    edgeClassName: string;
    faceStops: readonly IGradientStop[];
}

const STONE_STYLES: Record<TLevelStoneState, ILevelStoneStyle> = {
    open: {
        size: 72,
        edgeClassName: "bg-[#C9822A]",
        faceStops: [
            { offset: 0, color: "#FFFBF0" },
            { offset: 1, color: "#FFE0A3" },
        ],
    },
    selected: {
        size: 88,
        edgeClassName: "bg-[#B75F26]",
        faceStops: [
            { offset: 0, color: "#FFD75E" },
            { offset: 1, color: "#F08A1C" },
        ],
    },
    locked: {
        size: 72,
        edgeClassName: "bg-[#9A7A50]",
        faceStops: [
            { offset: 0, color: "#E5CFA9" },
            { offset: 1, color: "#CDB086" },
        ],
    },
};

/** Side of the stone of the chosen level, before the multiplier of the path. */
export const SELECTED_STONE_SIZE = STONE_STYLES.selected.size;

const DEPTH = 6;
const HALO_WIDTH = 7;
const NUMBER_SIZE_RATIO = 0.44;
const PADLOCK_SIZE_RATIO = 0.54;
const STAR_SIZE = 27;
const STARS_OVERLAP = 5;

const getLevelStoneState = (isLocked: boolean, isSelected: boolean): TLevelStoneState => {
    if (isLocked) return "locked";
    return isSelected ? "selected" : "open";
};

/**
 * Round stone of a level on the path: cream with its number and stars, golden
 * and larger when chosen, and beige with a padlock while still closed.
 *
 * @param place - Middle of the stone inside the path.
 * @param unit - Multiplier of every measure, from the layout of the path.
 */
export const LevelStone = ({ level, stars, isLocked, isSelected, place, unit, onPress }: ILevelStoneProps) => {
    const { size, edgeClassName, faceStops } = STONE_STYLES[getLevelStoneState(isLocked, isSelected)];
    const stoneSize = Math.round(size * unit);
    const haloWidth = Math.round(HALO_WIDTH * unit);
    const starSize = Math.round(STAR_SIZE * unit);

    return (
        <>
            {isSelected ? (
                <View
                    pointerEvents="none"
                    className="absolute rounded-full bg-[#FFF096]/80"
                    style={{
                        left: place.x - stoneSize / 2 - haloWidth,
                        top: place.y - stoneSize / 2 - haloWidth,
                        width: stoneSize + haloWidth * 2,
                        height: stoneSize + haloWidth * 2 + DEPTH,
                    }}
                />
            ) : null}

            <PressableDepth
                onPress={() => onPress(level)}
                isDisabled={isLocked}
                isSelected={isSelected}
                hasTapFeedback
                accessibilityLabel={
                    isLocked
                        ? `Fase ${level}, ainda fechada`
                        : `Fase ${level}, ${stars} de ${MAX_STARS_PER_LEVEL} estrelas`
                }
                radius={stoneSize / 2}
                depth={DEPTH}
                faceClassName="items-center justify-center overflow-hidden border-[3px] border-outline"
                faceStyle={{ width: stoneSize, height: stoneSize }}
                edgeClassName={cn("border-[3px] border-outline", edgeClassName)}
                style={{ position: "absolute", left: place.x - stoneSize / 2, top: place.y - stoneSize / 2 }}
                testID={`level-stone-${level}`}
            >
                <VerticalGradient stops={faceStops} />
                {isLocked ? (
                    <ArtPicture artName="padlock" size={Math.round(stoneSize * PADLOCK_SIZE_RATIO)} />
                ) : (
                    <Text
                        className="font-display text-outline"
                        style={{ fontSize: Math.round(stoneSize * NUMBER_SIZE_RATIO) }}
                        allowFontScaling={false}
                    >
                        {level}
                    </Text>
                )}
            </PressableDepth>

            {stars > 0 ? (
                <View
                    pointerEvents="none"
                    className="absolute"
                    style={{
                        left: place.x - (starSize * MAX_STARS_PER_LEVEL) / 2,
                        top: place.y + stoneSize / 2 + DEPTH - STARS_OVERLAP * unit,
                    }}
                >
                    <LevelStars stars={stars} size={starSize} />
                </View>
            ) : null}
        </>
    );
};
