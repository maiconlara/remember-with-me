import { View } from "react-native";

import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";

import { ART } from "@/shared/art";
import {
    BundledImage,
    GOLDEN_FRAME_BORDER,
    GlossyFill,
    GoldenFrame,
    OutlinedText,
    type TSlideDirection,
} from "@/shared/components";

import { TitleScene } from "./title-scene";

interface ITitleLoadingScreenProps {
    onLayout?: () => void;
}

const BAR_WIDTH = 296;
const LABEL_FONT_SIZE = 18;
const LABEL_MAX_FONT_SCALE = 1.2;

const CHANNEL_WIDTH = BAR_WIDTH - GOLDEN_FRAME_BORDER * 2;

/** Slows down near the end and never fills, since the wait has no known size. */
const buildFillUp = (direction: TSlideDirection): CSSAnimationKeyframes => ({
    "0%": { transform: [{ translateX: direction * CHANNEL_WIDTH * 0.9 }] },
    "40%": { transform: [{ translateX: direction * CHANNEL_WIDTH * 0.38 }] },
    "100%": { transform: [{ translateX: direction * CHANNEL_WIDTH * 0.06 }] },
});

const FILL_UP: Record<TSlideDirection, CSSAnimationKeyframes> = { [-1]: buildFillUp(-1), [1]: buildFillUp(1) };

/**
 * Loading screen shown while the game prepares its art: the same painted title
 * scene as the home, with the logo where the board goes and a bar that fills
 * in place of the tabs, so the home appears without a jump.
 */
export const TitleLoadingScreen = ({ onLayout }: ITitleLoadingScreenProps) => (
    <TitleScene
        onLayout={onLayout}
        renderBoard={({ logoWidth, logoHeight }) => (
            <View className="flex-1 items-center justify-center">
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
                className="flex-1 items-center pt-2"
                accessible
                accessibilityRole="progressbar"
                accessibilityLabel="Preparando os jogos"
            >
                <View style={{ width: BAR_WIDTH }}>
                    <GoldenFrame>
                        <View className="flex-1 justify-center">
                            <GlossyFill
                                fullWidth={CHANNEL_WIDTH}
                                renderSlide={(content, direction) => (
                                    <Animated.View
                                        style={{
                                            width: CHANNEL_WIDTH,
                                            height: "100%",
                                            animationName: FILL_UP[direction],
                                            animationDuration: "5000ms",
                                            animationTimingFunction: "ease-out",
                                            animationFillMode: "forwards",
                                        }}
                                    >
                                        {content}
                                    </Animated.View>
                                )}
                            />
                            <OutlinedText
                                text="Preparando os jogos"
                                fontSize={LABEL_FONT_SIZE}
                                maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}
                            />
                        </View>
                    </GoldenFrame>
                </View>
            </View>
        )}
    />
);
