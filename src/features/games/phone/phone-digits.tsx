import { useState } from "react";

import { type LayoutChangeEvent, Text, View } from "react-native";

import { useContentWidth, useFontScale } from "@/shared/hooks";
import { getFittingFontSize, tabularNums } from "@/shared/utils";

import { getPhoneSymbols } from "./phone-number";

interface IPhoneDigitsProps {
    digitCount: number;
    getDigitText: (digitIndex: number) => string;
    getDigitClassName?: (digitIndex: number) => string;
    isLarge?: boolean;
    hasPlaceholderDigits?: boolean;
}

const LARGE_FONT_SIZE = 56;
const REGULAR_FONT_SIZE = 44;
const LETTER_SPACING = 1;
const DIGITS_MAX_FONT_SCALE = 1.3;
const WIDEST_DIGIT = "0";
const PLACEHOLDER_DIGIT = "_";

/**
 * Number written in the phone format of its size, with a hook to color each
 * digit (typed, missing, right or wrong). It always stays on one line: long
 * numbers get a smaller font on narrow screens.
 *
 * @param hasPlaceholderDigits - Some digits may show as "_", which is wider
 *             than a digit, so the size is chosen for that case.
 */
export const PhoneDigits = ({
    digitCount,
    getDigitText,
    getDigitClassName,
    isLarge = false,
    hasPlaceholderDigits = false,
}: IPhoneDigitsProps) => {
    const contentWidth = useContentWidth();
    const [availableWidth, setAvailableWidth] = useState(contentWidth);
    const fontScale = useFontScale(DIGITS_MAX_FONT_SCALE);

    const phoneSymbols = getPhoneSymbols(digitCount);
    const widestDigitText = hasPlaceholderDigits ? PLACEHOLDER_DIGIT : WIDEST_DIGIT;
    const widestNumberText = phoneSymbols
        .map((symbol) => (symbol.kind === "separator" ? symbol.text : widestDigitText))
        .join("");
    const fontSize = getFittingFontSize({
        text: widestNumberText,
        font: "display",
        availableWidth,
        largestFontSize: isLarge ? LARGE_FONT_SIZE : REGULAR_FONT_SIZE,
        fontScale,
        letterSpacing: LETTER_SPACING,
    });

    const storeAvailableWidth = (event: LayoutChangeEvent) => setAvailableWidth(event.nativeEvent.layout.width);

    return (
        <View className="w-full items-center" onLayout={storeAvailableWidth}>
            <Text
                className="text-center font-display text-ink"
                style={[{ fontSize, letterSpacing: LETTER_SPACING }, tabularNums]}
                numberOfLines={1}
                maxFontSizeMultiplier={DIGITS_MAX_FONT_SCALE}
            >
                {phoneSymbols.map((symbol, symbolIndex) =>
                    symbol.kind === "separator" ? (
                        <Text key={`separator-${symbolIndex}`} className="text-ink-muted">
                            {symbol.text}
                        </Text>
                    ) : (
                        <Text key={`digit-${symbol.digitIndex}`} className={getDigitClassName?.(symbol.digitIndex)}>
                            {getDigitText(symbol.digitIndex)}
                        </Text>
                    ),
                )}
            </Text>
        </View>
    );
};
