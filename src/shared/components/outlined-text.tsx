import { Text, type TextStyle, View } from "react-native";

import { colors, tabularNums } from "@/shared/utils";

interface IOutlinedTextProps {
    text: string;
    fontSize: number;
    maxFontSizeMultiplier: number;
}

const OUTLINE_WIDTH = 1.75;
const OUTLINE_COPY_COUNT = 12;
const DROP_HEIGHT = 1.5;

const getOutlineCopyStyle = (copyIndex: number): TextStyle => {
    const angle = (copyIndex / OUTLINE_COPY_COUNT) * 2 * Math.PI;
    const horizontalShift = Math.cos(angle) * OUTLINE_WIDTH;
    const isLowerHalf = Math.sin(angle) > 0;

    return {
        position: "absolute",
        left: horizontalShift,
        right: -horizontalShift,
        top: Math.sin(angle) * OUTLINE_WIDTH + (isLowerHalf ? DROP_HEIGHT : 0),
        color: colors.outline,
    };
};

const OUTLINE_COPY_STYLES = Array.from({ length: OUTLINE_COPY_COUNT }, (_, copyIndex) =>
    getOutlineCopyStyle(copyIndex),
);

/**
 * One line of white text with a dark outline, thicker at the bottom, readable
 * over any color. React Native has no text outline, so dark copies of the text
 * are drawn in a circle behind it.
 */
export const OutlinedText = ({ text, fontSize, maxFontSizeMultiplier }: IOutlinedTextProps) => (
    <View>
        {OUTLINE_COPY_STYLES.map((outlineCopyStyle, copyIndex) => (
            <Text
                key={copyIndex}
                className="text-center font-display"
                style={[{ fontSize }, tabularNums, outlineCopyStyle]}
                numberOfLines={1}
                maxFontSizeMultiplier={maxFontSizeMultiplier}
                aria-hidden
            >
                {text}
            </Text>
        ))}
        <Text
            className="text-center font-display text-white"
            style={[{ fontSize }, tabularNums]}
            numberOfLines={1}
            maxFontSizeMultiplier={maxFontSizeMultiplier}
        >
            {text}
        </Text>
    </View>
);
