import { useState } from "react";

import { type LayoutChangeEvent, Text, View } from "react-native";

import { useContentWidth, useFontScale } from "@/shared/hooks";
import { cn, colors, measureTextWidth } from "@/shared/utils";

import { getPhoneSymbols } from "./phone-number";

interface IPhoneDigitsProps {
    digitCount: number;
    getDigitText: (digitIndex: number) => string | null;
    getDigitCellClassName?: (digitIndex: number) => string;
    largestFontSize: number;
    accessibilityLabel: string;
}

const DIGITS_MAX_FONT_SCALE = 1.3;
const WIDEST_DIGIT = "0";
const CELL_SIDE_SPACE_RATIO = 0.03;
const CELL_HEIGHT_RATIO = 1.24;
const DASH_WIDTH_RATIO = 0.55;
const DASH_HEIGHT_RATIO = 0.12;
const DASH_BOTTOM_RATIO = 0.2;

/**
 * Number written in the phone format of its size. Every digit has a place of
 * the same width, with a dash while it was not typed, so nothing moves as the
 * number fills up. It always stays on one line: long numbers get smaller
 * digits.
 *
 * @param getDigitText - Digit to show in each place, `null` for a dash.
 * @param getDigitCellClassName - Classes of the place of a digit, to paint the
 *             ones typed right or wrong.
 */
export const PhoneDigits = ({
    digitCount,
    getDigitText,
    getDigitCellClassName,
    largestFontSize,
    accessibilityLabel,
}: IPhoneDigitsProps) => {
    const contentWidth = useContentWidth();
    const [availableWidth, setAvailableWidth] = useState(contentWidth);
    const fontScale = useFontScale(DIGITS_MAX_FONT_SCALE);

    const phoneSymbols = getPhoneSymbols(digitCount);
    const getSymbolWidth = (text: string, fontSize: number) =>
        measureTextWidth(text, "display", fontSize) + fontSize * CELL_SIDE_SPACE_RATIO * 2;
    const widthPerFontSize = phoneSymbols.reduce(
        (total, symbol) => total + getSymbolWidth(symbol.kind === "separator" ? symbol.text : WIDEST_DIGIT, 1),
        0,
    );
    const fontSize = Math.min(largestFontSize * fontScale, Math.floor(availableWidth / widthPerFontSize));
    const digitWidth = getSymbolWidth(WIDEST_DIGIT, fontSize);

    const storeAvailableWidth = (event: LayoutChangeEvent) => setAvailableWidth(event.nativeEvent.layout.width);

    return (
        <View
            className="w-full items-center"
            onLayout={storeAvailableWidth}
            accessible
            accessibilityLabel={accessibilityLabel}
        >
            <View className="flex-row" style={{ height: Math.round(fontSize * CELL_HEIGHT_RATIO) }}>
                {phoneSymbols.map((symbol, symbolIndex) => {
                    const isSeparator = symbol.kind === "separator";
                    const text = isSeparator ? symbol.text : getDigitText(symbol.digitIndex);

                    return (
                        <View
                            key={symbolIndex}
                            className={cn(
                                "items-center justify-center rounded-lg",
                                !isSeparator && getDigitCellClassName?.(symbol.digitIndex),
                            )}
                            style={{ width: isSeparator ? getSymbolWidth(symbol.text, fontSize) : digitWidth }}
                        >
                            {text === null ? (
                                <View
                                    className="absolute rounded-full bg-outline/35"
                                    style={{
                                        width: fontSize * DASH_WIDTH_RATIO,
                                        height: fontSize * DASH_HEIGHT_RATIO,
                                        bottom: fontSize * DASH_BOTTOM_RATIO,
                                    }}
                                />
                            ) : (
                                <Text
                                    className="font-display"
                                    style={{ fontSize, color: colors.outline }}
                                    allowFontScaling={false}
                                >
                                    {text}
                                </Text>
                            )}
                        </View>
                    );
                })}
            </View>
        </View>
    );
};
