import { StyleSheet, View } from "react-native";

import { GOLD_STOPS } from "./gold-stops";
import { type IGradientStop, VerticalGradient } from "./vertical-gradient";

export const SHELF_GOLD_EDGE_HEIGHT = 9;

const SHELF_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#A34A12" },
    { offset: 0.3, color: "#7D2C00" },
    { offset: 1, color: "#632100" },
];

/**
 * Dark wood with a golden edge on top that fills its parent, the base of the
 * tab bar and of the shelf that holds the main button of a screen.
 */
export const WoodenShelfBackground = () => (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <VerticalGradient stops={SHELF_STOPS} />
        <View className="border-b-2 border-t-[2.5px] border-outline" style={{ height: SHELF_GOLD_EDGE_HEIGHT }}>
            <VerticalGradient stops={GOLD_STOPS} />
        </View>
    </View>
);
