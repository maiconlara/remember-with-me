import type { ReactNode } from "react";

import { View } from "react-native";

import { GOLD_STOPS } from "./gold-stops";
import { type IGradientStop, VerticalGradient } from "./vertical-gradient";

interface IGoldenFrameProps {
    children: ReactNode;
}

export const GOLDEN_FRAME_HEIGHT = 40;

const OUTLINE_WIDTH = 1.5;
const GOLD_WIDTH = 4;
const SHADOW_OFFSET = 2.5;

/** Space the frame takes on each side of its channel. */
export const GOLDEN_FRAME_BORDER = OUTLINE_WIDTH + GOLD_WIDTH;

export const GOLDEN_FRAME_CHANNEL_HEIGHT = GOLDEN_FRAME_HEIGHT - 2 * GOLDEN_FRAME_BORDER;

const CHANNEL_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#4A0F00" },
    { offset: 0.25, color: "#632100" },
    { offset: 0.6, color: "#7D2C00" },
    { offset: 0.9, color: "#983A00" },
    { offset: 1, color: "#813300" },
];

/**
 * Thin shiny golden frame around a warm brown channel, for a bar or an
 * amount. Its left end is meant to stay hidden behind a picture.
 */
export const GoldenFrame = ({ children }: IGoldenFrameProps) => (
    <View style={{ height: GOLDEN_FRAME_HEIGHT }}>
        <View
            className="absolute left-0 right-0 rounded-full bg-outline/40"
            style={{ top: SHADOW_OFFSET, bottom: -SHADOW_OFFSET }}
        />
        <View
            className="flex-1 overflow-hidden rounded-full border-outline"
            style={{ borderWidth: OUTLINE_WIDTH, padding: GOLD_WIDTH }}
        >
            <VerticalGradient stops={GOLD_STOPS} />
            <View className="flex-1 flex-row overflow-hidden rounded-full">
                <VerticalGradient stops={CHANNEL_STOPS} />
                {children}
            </View>
        </View>
    </View>
);
