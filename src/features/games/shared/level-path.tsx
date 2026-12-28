import { View } from "react-native";

import Animated, { useReducedMotion } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

import { useContentWidth } from "@/shared/hooks";
import { colors } from "@/shared/utils";

import { Mascot } from "@/features/mascot";

import { getLevelPathLayout } from "./level-path-layout";
import { getLevelStars, isLevelUnlocked } from "./level-progress";
import { LevelStone, SELECTED_STONE_SIZE } from "./level-stone";

interface ILevelPathProps {
    levelCount: number;
    levelState: TGameLevelState;
    selectedLevel: number;
    onSelectLevel: (level: number) => void;
    availableHeight: number;
}

const TRAIL_COLOR = "#E9B36A";
const TRAIL_DASH_COLOR = "#FFE2AC";
const TRAIL_OUTLINE_WIDTH = 36;
const TRAIL_WIDTH = 29;
const TRAIL_DASH_WIDTH = 6;
const TRAIL_DASH_LENGTHS = [2, 17];
const MASCOT_SIZE = 74;
const MASCOT_FEET_OVER_STONE = 10;
const WALK_MS = 520;

/**
 * Path with the levels of a game, climbing from the first one at the bottom.
 * The elephant stands on top of the chosen level and walks to another when it
 * is tapped.
 *
 * @param availableHeight - Height the path can use without scrolling.
 */
export const LevelPath = ({
    levelCount,
    levelState,
    selectedLevel,
    onSelectLevel,
    availableHeight,
}: ILevelPathProps) => {
    const contentWidth = useContentWidth();
    const isMotionReduced = useReducedMotion();
    const { width, height, unit, points, trail } = getLevelPathLayout({
        levelCount,
        availableWidth: contentWidth,
        availableHeight,
    });

    const selectedPlace = points[selectedLevel - 1];
    const mascotSize = MASCOT_SIZE * unit;
    const mascotFeetY = selectedPlace.y - (SELECTED_STONE_SIZE / 2 - MASCOT_FEET_OVER_STONE) * unit;

    return (
        <View className="self-center" style={{ width, height }}>
            <Svg width={width} height={height} style={{ position: "absolute" }} pointerEvents="none">
                <Path
                    d={trail}
                    fill="none"
                    stroke={colors.outline}
                    strokeWidth={TRAIL_OUTLINE_WIDTH * unit}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <Path
                    d={trail}
                    fill="none"
                    stroke={TRAIL_COLOR}
                    strokeWidth={TRAIL_WIDTH * unit}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <Path
                    d={trail}
                    fill="none"
                    stroke={TRAIL_DASH_COLOR}
                    strokeWidth={TRAIL_DASH_WIDTH * unit}
                    strokeDasharray={TRAIL_DASH_LENGTHS.map((dashLength) => dashLength * unit)}
                    strokeLinecap="round"
                />
            </Svg>

            {points.map((place, levelIndex) => {
                const level = levelIndex + 1;

                return (
                    <LevelStone
                        key={level}
                        level={level}
                        stars={getLevelStars(levelState, level)}
                        isLocked={!isLevelUnlocked(levelState, level)}
                        isSelected={level === selectedLevel}
                        place={place}
                        unit={unit}
                        onPress={onSelectLevel}
                    />
                );
            })}

            <Animated.View
                key={`${width}x${height}`}
                pointerEvents="none"
                style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    transform: [
                        { translateX: selectedPlace.x - mascotSize / 2 },
                        { translateY: mascotFeetY - mascotSize },
                        { scaleX: selectedPlace.isWalkingRight ? 1 : -1 },
                    ],
                    transitionProperty: "transform",
                    transitionDuration: isMotionReduced ? 0 : WALK_MS,
                    transitionTimingFunction: "ease-in-out",
                }}
            >
                <Mascot pose="walking" size={mascotSize} />
            </Animated.View>
        </View>
    );
};
