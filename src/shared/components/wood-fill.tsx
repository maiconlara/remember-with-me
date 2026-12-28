import { StyleSheet, View } from "react-native";

import { ART } from "@/shared/art";

import { BundledImage } from "./bundled-image";
import { type IGradientStop, VerticalGradient } from "./vertical-gradient";

const GRAIN_WIDTH = 760;
const GRAIN_HEIGHT = 1080;

const WOOD_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#C8742C" },
    { offset: 0.55, color: "#A5521A" },
    { offset: 1, color: "#8A3D0E" },
];

/**
 * Fills its parent with varnished wood: a brown gradient crossed by thin,
 * slightly slanted grain lines.
 */
export const WoodFill = () => (
    <View style={[StyleSheet.absoluteFill, { overflow: "hidden" }]} pointerEvents="none">
        <VerticalGradient stops={WOOD_STOPS} />
        <BundledImage
            source={ART.woodGrain}
            style={{ position: "absolute", left: 0, top: 0, width: GRAIN_WIDTH, height: GRAIN_HEIGHT }}
            contentFit="fill"
            accessible={false}
        />
    </View>
);
