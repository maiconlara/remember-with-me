import { View } from "react-native";

import Animated, { type CSSAnimationKeyframes, useReducedMotion } from "react-native-reanimated";
import Svg, { Path, Rect } from "react-native-svg";

import { colors } from "@/shared/utils";

import { LetteringText } from "./lettering-text";
import { WoodFill } from "./wood-fill";

interface IHangingSignProps {
    title: string;
    subtitle?: string;
    ropeLength: number;
}

interface IRopeProps {
    length: number;
    side: "left" | "right";
}

const SIGN_MIN_HEIGHT = 60;
const SIGN_RADIUS = 18;
const SHADOW_HEIGHT = 5;
const TITLE_FONT_SIZE = 21;
const SUBTITLE_FONT_SIZE = 16;
const TEXT_MAX_FONT_SCALE = 1.3;
const ROPE_WIDTH = 8;
const ROPE_SIDE_INSET = 28;
const ROPE_TWIST_SPACING = 8;
const ROPE_OVERLAP = 4;

const SWING_DOWN: CSSAnimationKeyframes = {
    "0%": { transform: [{ translateY: -150 }, { rotate: "-2deg" }] },
    "60%": { transform: [{ translateY: 7 }, { rotate: "1.4deg" }] },
    "82%": { transform: [{ translateY: -3 }, { rotate: "-0.6deg" }] },
    "100%": { transform: [{ translateY: 0 }, { rotate: "0deg" }] },
};

const Rope = ({ length, side }: IRopeProps) => {
    const ropeHeight = length + ROPE_OVERLAP;
    const twistsPath = Array.from({ length: Math.ceil(ropeHeight / ROPE_TWIST_SPACING) }, (_, twistIndex) => {
        const top = twistIndex * ROPE_TWIST_SPACING;
        return `M0 ${top + 4}L${ROPE_WIDTH} ${top}`;
    }).join("");

    return (
        <View className="absolute" style={{ top: -length, [side]: ROPE_SIDE_INSET }}>
            <Svg width={ROPE_WIDTH} height={ropeHeight}>
                <Rect width={ROPE_WIDTH} height={ropeHeight} fill="#E8C489" />
                <Path d={twistsPath} stroke="#B98A4A" strokeWidth={2.5} />
                <Path
                    d={`M1 0V${ropeHeight}M${ROPE_WIDTH - 1} 0V${ropeHeight}`}
                    stroke={colors.outline}
                    strokeWidth={2}
                />
            </Svg>
        </View>
    );
};

/**
 * Wooden sign hanging by two ropes, with the title of the screen and an
 * optional line under it. It swings down from the top when the screen opens.
 *
 * @param ropeLength - Space above the sign, so the ropes reach the top of the screen.
 */
export const HangingSign = ({ title, subtitle, ropeLength }: IHangingSignProps) => {
    const isMotionReduced = useReducedMotion();

    return (
        <Animated.View
            style={[
                { flex: 1 },
                isMotionReduced
                    ? null
                    : { animationName: SWING_DOWN, animationDuration: "560ms", animationTimingFunction: "ease-out" },
            ]}
            accessible
            accessibilityRole="header"
            accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
        >
            <Rope length={ropeLength} side="left" />
            <Rope length={ropeLength} side="right" />
            <View
                className="absolute left-0 right-0 bg-outline/70"
                style={{ top: SHADOW_HEIGHT, bottom: -SHADOW_HEIGHT, borderRadius: SIGN_RADIUS }}
            />
            <View
                className="justify-center overflow-hidden border-[3px] border-outline px-2.5 py-1.5"
                style={{ minHeight: SIGN_MIN_HEIGHT, borderRadius: SIGN_RADIUS }}
            >
                <WoodFill />
                <View
                    pointerEvents="none"
                    className="absolute inset-0 border-[3px] border-[#F5BC48]"
                    style={{ borderRadius: SIGN_RADIUS - 3 }}
                />
                <LetteringText text={title} largestFontSize={TITLE_FONT_SIZE} maxFontScale={TEXT_MAX_FONT_SCALE} />
                {subtitle ? (
                    <LetteringText
                        text={subtitle}
                        largestFontSize={SUBTITLE_FONT_SIZE}
                        maxFontScale={TEXT_MAX_FONT_SCALE}
                        shade="sand"
                    />
                ) : null}
            </View>
        </Animated.View>
    );
};
