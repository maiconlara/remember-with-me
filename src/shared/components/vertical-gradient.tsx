import { StyleSheet, View } from "react-native";

export interface IGradientStop {
    offset: number;
    color: string;
}

interface IVerticalGradientProps {
    stops: readonly IGradientStop[];
}

const buildGradient = (stops: readonly IGradientStop[]): string => {
    const colorStops = stops.map(({ offset, color }) => `${color} ${offset * 100}%`);
    return `linear-gradient(to bottom, ${colorStops.join(", ")})`;
};

/**
 * Fills its parent, padding included, with colors that blend from top to
 * bottom. The phone paints it as the background of a view, so it always
 * follows the size of the parent, which an SVG drawing does not on Android.
 *
 * @param stops - Colors and where each one sits, from 0 (top) to 1 (bottom).
 */
export const VerticalGradient = ({ stops }: IVerticalGradientProps) => (
    <View style={[StyleSheet.absoluteFill, { backgroundImage: buildGradient(stops) }]} pointerEvents="none" />
);
