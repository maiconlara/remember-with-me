import { StyleSheet } from "react-native";

import Svg, { Path } from "react-native-svg";

interface IDiagonalStripesProps {
    width: number;
    height: number;
}

const STRIPE_WIDTH = 10;
const STRIPE_SPACING = 22;
const SLANT_PER_HEIGHT = 0.47;
const STRIPE_OPACITY = 0.3;

const buildStripesPath = (width: number, height: number): string => {
    const slant = height * SLANT_PER_HEIGHT;
    const stripeCount = Math.ceil((width + slant) / STRIPE_SPACING);

    return Array.from({ length: stripeCount }, (_, stripeIndex) => {
        const topLeft = stripeIndex * STRIPE_SPACING;
        return `M${topLeft} 0h${STRIPE_WIDTH}l${-slant} ${height}h${-STRIPE_WIDTH}z`;
    }).join("");
};

/**
 * Light stripes leaning to the right, drawn over the color of a bar.
 */
export const DiagonalStripes = ({ width, height }: IDiagonalStripesProps) => (
    <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
        <Path d={buildStripesPath(width, height)} fill="#FFFFFF" fillOpacity={STRIPE_OPACITY} />
    </Svg>
);
