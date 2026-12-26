import { View } from "react-native";

import { type IGradientStop, VerticalGradient } from "@/shared/components";

import { DiagonalStripes } from "./diagonal-stripes";
import { GOLDEN_FRAME_CHANNEL_HEIGHT } from "./golden-frame";

interface IGlossyFillProps {
    fullWidth: number;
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
 * end. It fills its parent.
 *
 * @param fullWidth - Width of the full bar. The gradient and the stripes are
 *                    drawn once at this size and only get uncovered while the
 *                    bar grows.
 */
export const GlossyFill = ({ fullWidth }: IGlossyFillProps) => (
    <View className="absolute inset-0 overflow-hidden rounded-r-full">
        <View className="h-full" style={{ width: fullWidth }}>
            <VerticalGradient stops={FILL_STOPS} />
            <DiagonalStripes width={fullWidth} height={GOLDEN_FRAME_CHANNEL_HEIGHT} />
        </View>
        <View className="absolute inset-0 rounded-r-full border-r-[2.5px] border-[#075E4D]/50" />
        <View
            className="absolute right-[5px] top-[3px] h-[3px] w-[7px] rounded-full bg-white/90"
            style={{ transform: [{ rotate: "28deg" }] }}
        />
    </View>
);
