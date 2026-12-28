import { StyleSheet, View } from "react-native";

import { useGetGameScreenSize } from "@/shared/hooks";

import { type IGradientStop, VerticalGradient } from "./vertical-gradient";

const PLANK_WIDTH = 56;
const GAP_WIDTH = 2;

const WALL_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#B5713A" },
    { offset: 1, color: "#8E4C1C" },
];

/**
 * Wall of upright wooden planks that fills its parent.
 */
export const PlankWall = () => {
    const { width } = useGetGameScreenSize();
    const gapCount = Math.floor(width / PLANK_WIDTH);

    return (
        <View style={[StyleSheet.absoluteFill, { overflow: "hidden" }]} pointerEvents="none">
            <VerticalGradient stops={WALL_STOPS} />
            {Array.from({ length: gapCount }, (_, gapIndex) => (
                <View
                    key={gapIndex}
                    className="absolute bottom-0 top-0 bg-[#4A1400]/20"
                    style={{ left: (gapIndex + 1) * PLANK_WIDTH - GAP_WIDTH / 2, width: GAP_WIDTH }}
                />
            ))}
        </View>
    );
};
