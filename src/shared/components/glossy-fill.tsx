import type { ReactNode } from "react";

import { View } from "react-native";

import { DiagonalStripes } from "./diagonal-stripes";
import { GOLDEN_FRAME_CHANNEL_HEIGHT } from "./golden-frame";
import { type IGradientStop, VerticalGradient } from "./vertical-gradient";

/** Way a slide goes: -1 to the left, 1 to the right. */
export type TSlideDirection = -1 | 1;

interface IGlossyFillProps {
    fullWidth: number;
    renderSlide: (content: ReactNode, direction: TSlideDirection) => ReactNode;
}

const FILL_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#5CDCC2" },
    { offset: 0.05, color: "#A0FAE6" },
    { offset: 0.3, color: "#5BE3C7" },
    { offset: 0.48, color: "#35CDAE" },
    { offset: 0.54, color: "#0F9A7F" },
    { offset: 0.8, color: "#0A8A71" },
    { offset: 0.86, color: "#2FC0A2" },
    { offset: 0.94, color: "#5FE3C6" },
    { offset: 1, color: "#0E8E75" },
];

/**
 * Shiny striped liquid inside a bar: light on the upper half, deep on the
 * lower one, a reflection along the bottom and a spot of light at the rounded
 * end.
 *
 * The liquid always has the size of the full bar and slides to the left to
 * show less. The stripes slide back by the same distance, so they stand still
 * and only get uncovered. Sliding costs the phone much less than changing the
 * width, which lays out the screen again on every frame.
 *
 * @param fullWidth - Width of the full bar.
 * @param renderSlide - Wraps the content in a view of the full width that moves
 *                      by the empty part of the bar, in the given direction.
 */
export const GlossyFill = ({ fullWidth, renderSlide }: IGlossyFillProps) => (
    <View className="absolute bottom-0 left-0 top-0 overflow-hidden" style={{ width: fullWidth }}>
        {renderSlide(
            <View className="h-full overflow-hidden rounded-r-full">
                {renderSlide(
                    <View className="h-full">
                        <VerticalGradient stops={FILL_STOPS} />
                        <DiagonalStripes width={fullWidth} height={GOLDEN_FRAME_CHANNEL_HEIGHT} />
                    </View>,
                    1,
                )}
                <View className="absolute inset-0 rounded-r-full border-r-[2.5px] border-[#075E4D]/50" />
                <View
                    className="absolute right-[5px] top-[3px] h-[3px] w-[7px] rounded-full bg-white/90"
                    style={{ transform: [{ rotate: "28deg" }] }}
                />
            </View>,
            -1,
        )}
    </View>
);
