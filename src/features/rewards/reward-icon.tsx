import type { ReactNode } from "react";

import { View } from "react-native";

import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";

import { BundledImage } from "@/shared/components";
import { colors } from "@/shared/utils";

interface IRewardIconProps {
    picture: number;
    size: number;
    jumpCount: number;
    children?: ReactNode;
}

const SHADOW_OFFSET = 2;
const SHADOW_OPACITY = 0.45;

const buildJump = (peakMoment: "40%" | "41%"): CSSAnimationKeyframes => ({
    "0%": { transform: [{ scale: 1 }] },
    [peakMoment]: { transform: [{ scale: 1.25 }] },
    "100%": { transform: [{ scale: 1 }] },
});

const JUMPS = [buildJump("40%"), buildJump("41%")] as const;

/**
 * Style that makes the icon jump each time `jumpCount` grows. An animation
 * only plays again when it changes, so two nearly equal jumps take turns.
 * Mounting the icon again would also replay it, but the picture would blink.
 */
const getJumpStyle = (jumpCount: number) =>
    jumpCount === 0
        ? null
        : ({
              animationName: JUMPS[jumpCount % JUMPS.length],
              animationDuration: "220ms",
              animationTimingFunction: "ease-out",
          } as const);

/**
 * Picture of a reward in front of the left end of its frame, with a short
 * shadow of its own shape over the bar. `children` are drawn over the
 * picture, such as the level inside the star.
 *
 * @param jumpCount - Jumps so far; the icon jumps whenever it grows.
 */
export const RewardIcon = ({ picture, size, jumpCount, children }: IRewardIconProps) => {
    const pictureSize = { width: size, height: size };

    return (
        <Animated.View style={[pictureSize, getJumpStyle(jumpCount)]}>
            <BundledImage
                source={picture}
                style={[
                    pictureSize,
                    { position: "absolute", left: SHADOW_OFFSET, top: SHADOW_OFFSET, opacity: SHADOW_OPACITY },
                ]}
                contentFit="contain"
                tintColor={colors.outline}
                accessible={false}
            />
            <BundledImage source={picture} style={pictureSize} contentFit="contain" accessible={false} />
            <View className="absolute inset-0 items-center justify-center">{children}</View>
        </Animated.View>
    );
};
