import { View } from "react-native";

import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";

import { colors } from "@/shared/utils";

import { TitleScene } from "./title-scene";

interface ITitleLoadingScreenProps {
    onLayout?: () => void;
}

const DOT_COLORS = [colors.brick, colors.sunny, colors.leaf, colors.sky];
const DOT_BORDER_WIDTH = 3;
const DOT_SIZE = 22;
const DOT_STAGGER_MS = 140;

const DOT_BOUNCE: CSSAnimationKeyframes = {
    "0%": { transform: [{ translateY: 0 }] },
    "40%": { transform: [{ translateY: -16 }] },
    "80%": { transform: [{ translateY: 0 }] },
    "100%": { transform: [{ translateY: 0 }] },
};

/**
 * Loading screen shown while the game prepares its art: the same painted
 * title scene and logo as the home, with bouncing dots where the menu goes,
 * so the home appears in place without a jump.
 */
export const TitleLoadingScreen = ({ onLayout }: ITitleLoadingScreenProps) => (
    <TitleScene
        onLayout={onLayout}
        renderMenu={({ menuHeight }) => (
            <View
                className="w-full flex-row items-center justify-center gap-3"
                style={{ height: menuHeight }}
                accessibilityRole="progressbar"
                accessibilityLabel="Carregando"
            >
                {DOT_COLORS.map((dotColor, index) => (
                    <Animated.View
                        key={dotColor}
                        style={{
                            width: DOT_SIZE,
                            height: DOT_SIZE,
                            borderRadius: DOT_SIZE / 2,
                            borderWidth: DOT_BORDER_WIDTH,
                            borderColor: colors.outline,
                            backgroundColor: dotColor,
                            animationName: DOT_BOUNCE,
                            animationDuration: "1100ms",
                            animationIterationCount: "infinite",
                            animationTimingFunction: "ease-in-out",
                            animationDelay: `${index * DOT_STAGGER_MS}ms`,
                        }}
                    />
                ))}
            </View>
        )}
    />
);
