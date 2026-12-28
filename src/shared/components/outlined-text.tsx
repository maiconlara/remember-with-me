import { Text, type TextStyle, View } from "react-native";

import { cn, colors, tabularNums } from "@/shared/utils";

type TOutlinedTextFont = "display" | "counter";

interface IOutlinedTextProps {
    text: string;
    font?: TOutlinedTextFont;
    fontSize: number;
    maxFontSizeMultiplier: number;
    color?: string;
}

const FONT_CLASS_NAMES: Record<TOutlinedTextFont, string> = {
    display: "font-display",
    counter: "font-counter",
};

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
 * One line of light text with a dark outline, thicker at the bottom, readable
 * over any color. React Native has no text outline, so dark copies of the text
 * are drawn in a circle behind it.
 *
 * @param font - The font of the game, or the one kept for the numbers of the
 *               level and peanut bars.
 * @param color - Color of the letters, white unless something must stand out.
 */
export const OutlinedText = ({
    text,
    font = "display",
    fontSize,
    maxFontSizeMultiplier,
    color = "#FFFFFF",
}: IOutlinedTextProps) => (
    <View>
        {OUTLINE_COPY_STYLES.map((outlineCopyStyle, copyIndex) => (
            <Text
                key={copyIndex}
                className={cn("text-center", FONT_CLASS_NAMES[font])}
                style={[{ fontSize }, tabularNums, outlineCopyStyle]}
                numberOfLines={1}
                maxFontSizeMultiplier={maxFontSizeMultiplier}
                aria-hidden
            >
                {text}
            </Text>
        ))}
        <Text
            className={cn("text-center", FONT_CLASS_NAMES[font])}
            style={[{ fontSize, color }, tabularNums]}
            numberOfLines={1}
            maxFontSizeMultiplier={maxFontSizeMultiplier}
        >
            {text}
        </Text>
    </View>
);
