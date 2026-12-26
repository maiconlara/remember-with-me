import { useId } from "react";

import { StyleSheet } from "react-native";

import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";

export interface IGradientStop {
    offset: number;
    color: string;
}

interface IVerticalGradientProps {
    stops: readonly IGradientStop[];
}

/**
 * Fills its parent with colors that blend from top to bottom.
 *
 * @param stops - Colors and where each one sits, from 0 (top) to 1 (bottom).
 */
export const VerticalGradient = ({ stops }: IVerticalGradientProps) => {
    const gradientId = useId();

    return (
        <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
            <Defs>
                <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    {stops.map(({ offset, color }) => (
                        <Stop key={offset} offset={offset} stopColor={color} />
                    ))}
                </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
        </Svg>
    );
};
