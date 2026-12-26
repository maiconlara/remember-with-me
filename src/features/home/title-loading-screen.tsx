import { View } from "react-native";

import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";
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
 * Loading screen shown while the game prepares its art: the same painted title
 * scene as the home, with the logo where the menu goes and bouncing dots in
 * place of the bottom bar, so the home appears without a jump.
 */
export const TitleLoadingScreen = ({ onLayout }: ITitleLoadingScreenProps) => (
    <TitleScene
        onLayout={onLayout}
        renderMenu={({ logoWidth, logoHeight, menuHeight }) => (
            <View className="justify-center" style={{ height: menuHeight }}>
                <BundledImage
                    source={ART.logo}
                    contentFit="contain"
                    priority="high"
                    style={{ width: logoWidth, height: logoHeight }}
                    accessibilityRole="header"
                    accessibilityLabel="Lembra Comigo"
                />
            </View>
        )}
        renderBottomBar={() => (
            <View
                className="flex-1 flex-row items-center justify-center gap-3"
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
