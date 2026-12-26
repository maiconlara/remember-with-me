import { useState } from "react";

import { type LayoutChangeEvent, Text, View } from "react-native";

import { useFontScale } from "@/shared/hooks";
import { cn, getFittingFontSize, shadows } from "@/shared/utils";

interface IPairsStatProps {
    label: string;
    value: string;
    isOverLimit?: boolean;
}

const SIDE_PADDING = 16;
const LABEL_FONT_SIZE = 15;
const VALUE_FONT_SIZE = 20;
const VALUE_LINE_HEIGHT_RATIO = 1.4;

/**
 * Small card with one number of the memory game, such as the pairs found.
 * Its texts get a little smaller when the card is too narrow for them.
 */
export const PairsStat = ({ label, value, isOverLimit = false }: IPairsStatProps) => {
    const [textAreaWidth, setTextAreaWidth] = useState<number | null>(null);
    const fontScale = useFontScale();

    const getStatFontSize = (text: string, font: "semibold" | "bold", largestFontSize: number) =>
        textAreaWidth === null
            ? largestFontSize
            : getFittingFontSize({ text, font, availableWidth: textAreaWidth, largestFontSize, fontScale });
    const valueFontSize = getStatFontSize(value, "bold", VALUE_FONT_SIZE);

    const storeTextAreaWidth = (event: LayoutChangeEvent) =>
        setTextAreaWidth(event.nativeEvent.layout.width - SIDE_PADDING * 2);

    return (
        <View
            className="flex-1 gap-0.5 rounded-2xl bg-surface py-3"
            style={[{ paddingHorizontal: SIDE_PADDING }, shadows.card]}
            onLayout={storeTextAreaWidth}
        >
            <Text
                className="font-semibold text-ink-soft"
                style={{ fontSize: getStatFontSize(label, "semibold", LABEL_FONT_SIZE) }}
                numberOfLines={1}
            >
                {label}
            </Text>
            <Text
                className={cn("font-bold", isOverLimit ? "text-red-400" : "text-ink")}
                style={{ fontSize: valueFontSize, lineHeight: Math.round(valueFontSize * VALUE_LINE_HEIGHT_RATIO) }}
                numberOfLines={1}
            >
                {value}
            </Text>
        </View>
    );
};
