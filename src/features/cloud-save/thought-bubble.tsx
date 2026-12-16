import { Text, View } from "react-native";

import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";
import Svg, { Circle, Ellipse } from "react-native-svg";

import { colors } from "@/shared/utils";

interface IThoughtBubbleProps {
    children: string;
}

const OUTLINE_WIDTH = 3;
const CLOUD_WIDTH = 92;
const CLOUD_HEIGHT = 51;
const CLOUD_PUFFS = [
    { x: 14, y: 27, radius: 13 },
    { x: 28, y: 16, radius: 14 },
    { x: 47, y: 14, radius: 13 },
    { x: 65, y: 17, radius: 13 },
    { x: 78, y: 28, radius: 13 },
    { x: 63, y: 37, radius: 13 },
    { x: 45, y: 38, radius: 12 },
    { x: 29, y: 37, radius: 12 },
];
const CLOUD_CENTER = { x: 46, y: 26, radiusX: 33, radiusY: 17 };

const TRAIL_LEFT = 6;
const TRAIL_WIDTH = 24;
const TRAIL_HEIGHT = 19;
const TRAIL_DOTS = [
    { left: 0, bottom: 0, size: 10 },
    { left: 8, bottom: 8, size: 14 },
];
const POP_STAGGER_MS = 160;

export const THOUGHT_BUBBLE_WIDTH = CLOUD_WIDTH;
export const THOUGHT_BUBBLE_HEIGHT = CLOUD_HEIGHT + TRAIL_HEIGHT;

const POP_IN: CSSAnimationKeyframes = {
    "0%": { opacity: 0, transform: [{ scale: 0.3 }] },
    "70%": { opacity: 1, transform: [{ scale: 1.1 }] },
    "100%": { opacity: 1, transform: [{ scale: 1 }] },
};

const getPopInStyle = (order: number) =>
    ({
        animationName: POP_IN,
        animationDuration: "320ms",
        animationTimingFunction: "ease-out",
        animationDelay: `${order * POP_STAGGER_MS}ms`,
        animationFillMode: "both",
    }) as const;

/**
 * Cartoon thought bubble: a white cloud with a short text and two dots that
 * rise to it from the bottom left corner, popping in one after the other.
 */
export const ThoughtBubble = ({ children }: IThoughtBubbleProps) => (
    <View style={{ width: THOUGHT_BUBBLE_WIDTH, height: THOUGHT_BUBBLE_HEIGHT }}>
        <Animated.View
            style={[
                { width: CLOUD_WIDTH, height: CLOUD_HEIGHT, alignItems: "center", justifyContent: "center" },
                getPopInStyle(TRAIL_DOTS.length),
            ]}
        >
            <View className="absolute inset-0">
                <Svg width={CLOUD_WIDTH} height={CLOUD_HEIGHT}>
                    {CLOUD_PUFFS.map(({ x, y, radius }) => (
                        <Circle key={`outline-${x}`} cx={x} cy={y} r={radius} fill={colors.outline} />
                    ))}
                    {CLOUD_PUFFS.map(({ x, y, radius }) => (
                        <Circle key={`fill-${x}`} cx={x} cy={y} r={radius - OUTLINE_WIDTH} fill={colors.surface} />
                    ))}
                    <Ellipse
                        cx={CLOUD_CENTER.x}
                        cy={CLOUD_CENTER.y}
                        rx={CLOUD_CENTER.radiusX}
                        ry={CLOUD_CENTER.radiusY}
                        fill={colors.surface}
                    />
                </Svg>
            </View>
            <Text className="font-display text-[17px] leading-[22px] text-outline">{children}</Text>
        </Animated.View>

        <View style={{ width: TRAIL_WIDTH, height: TRAIL_HEIGHT, marginLeft: TRAIL_LEFT }}>
            {TRAIL_DOTS.map(({ left, bottom, size }, index) => (
                <Animated.View
                    key={size}
                    style={[
                        {
                            position: "absolute",
                            left,
                            bottom,
                            width: size,
                            height: size,
                            borderRadius: size / 2,
                            borderWidth: OUTLINE_WIDTH,
                            borderColor: colors.outline,
                            backgroundColor: colors.surface,
                        },
                        getPopInStyle(index),
                    ]}
                />
            ))}
        </View>
    </View>
);
