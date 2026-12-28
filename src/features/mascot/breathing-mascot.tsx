import { useIsFocused } from "expo-router";

import Animated, { type CSSAnimationKeyframes, useReducedMotion } from "react-native-reanimated";

import { type IMascotProps, Mascot } from "./mascot";

const BREATH: CSSAnimationKeyframes = {
    "0%": { transform: [{ scaleX: 1 }, { scaleY: 1 }] },
    "50%": { transform: [{ scaleX: 1.012 }, { scaleY: 0.982 }] },
    "100%": { transform: [{ scaleX: 1 }, { scaleY: 1 }] },
};

/**
 * Full body of the elephant, breathing slowly with its feet on the ground. It
 * stands still on phones set to reduce motion and while its screen is behind
 * another one, so the phone does not spend effort on what nobody sees.
 */
export const BreathingMascot = (mascotProps: IMascotProps) => {
    const isMotionReduced = useReducedMotion();
    const isScreenInFront = useIsFocused();

    return (
        <Animated.View
            style={[
                { transformOrigin: "bottom" },
                isMotionReduced
                    ? null
                    : {
                          animationName: BREATH,
                          animationDuration: "3200ms",
                          animationIterationCount: "infinite",
                          animationTimingFunction: "ease-in-out",
                          animationPlayState: isScreenInFront ? "running" : "paused",
                      },
            ]}
        >
            <Mascot {...mascotProps} />
        </Animated.View>
    );
};
