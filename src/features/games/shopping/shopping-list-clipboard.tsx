import { useState } from "react";

import { type LayoutChangeEvent, Text, View } from "react-native";

import { type IGradientStop, VerticalGradient, WoodenFrame } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { Illustration } from "@/shared/illustrations";
import { getFittingFontSize } from "@/shared/utils";

import type { IShoppingItem } from "./shopping-items";
import { getShoppingListLayout } from "./shopping-list-layout";

interface IShoppingListClipboardProps {
    items: IShoppingItem[];
    availableHeight: number;
}

const CLIP_WIDTH = 104;
const CLIP_HEIGHT = 26;
const CLIP_RISE = 12;
const TITLE_HEIGHT = 32;
const PADDING_TOP = 18;
const PADDING_BOTTOM = 8;
const PADDING_HORIZONTAL = 16;
const FRAME_BORDER = 14;
const FRAME_SHADOW = 6;
const COLUMN_GAP = 10;
const FIGURE_HEIGHT_RATIO = 0.76;
const MAX_FIGURE_SIZE = 52;
const NAME_HEIGHT_RATIO = 0.46;
const MAX_NAME_FONT_SIZE = 27;
const ONE_COLUMN_NAME_GAP = 16;
const TWO_COLUMN_NAME_GAP = 8;
const NAME_MAX_FONT_SCALE = 1.25;

const CLIP_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#F5F1E6" },
    { offset: 1, color: "#B9B2A2" },
];

/**
 * Clipboard with the shopping list to memorize. The rows take the height the
 * screen has, and every name has the same size, small enough for the longest
 * one to fit its row.
 */
export const ShoppingListClipboard = ({ items, availableHeight }: IShoppingListClipboardProps) => {
    const [paperWidth, setPaperWidth] = useState<number | null>(null);
    const nameFontScale = useFontScale(NAME_MAX_FONT_SCALE);

    const usedHeight = CLIP_RISE + (FRAME_BORDER * 2 + FRAME_SHADOW) + PADDING_TOP + TITLE_HEIGHT + PADDING_BOTTOM;
    const { columns, rowHeight } = getShoppingListLayout(items.length, availableHeight - usedHeight);

    const figureSize = Math.min(Math.round(rowHeight * FIGURE_HEIGHT_RATIO), MAX_FIGURE_SIZE);
    const nameGap = columns === 1 ? ONE_COLUMN_NAME_GAP : TWO_COLUMN_NAME_GAP;
    const largestNameFontSize = Math.min(Math.round(rowHeight * NAME_HEIGHT_RATIO), MAX_NAME_FONT_SIZE);
    const columnWidth =
        paperWidth === null ? null : (paperWidth - PADDING_HORIZONTAL * 2 - COLUMN_GAP * (columns - 1)) / columns;
    const nameFontSize =
        columnWidth === null
            ? largestNameFontSize
            : Math.min(
                  ...items.map(({ name }) =>
                      getFittingFontSize({
                          text: name,
                          font: "display",
                          availableWidth: columnWidth - figureSize - nameGap,
                          largestFontSize: largestNameFontSize,
                          fontScale: nameFontScale,
                      }),
                  ),
              );

    const rowsPerColumn = Math.ceil(items.length / columns);
    const itemColumns = Array.from({ length: columns }, (_, columnIndex) =>
        items.slice(columnIndex * rowsPerColumn, (columnIndex + 1) * rowsPerColumn),
    );

    const storePaperWidth = (event: LayoutChangeEvent) => setPaperWidth(event.nativeEvent.layout.width);

    return (
        <View className="w-full max-w-[520px] self-center" style={{ paddingTop: CLIP_RISE }}>
            <WoodenFrame size="board">
                <View
                    style={{
                        paddingTop: PADDING_TOP,
                        paddingBottom: PADDING_BOTTOM,
                        paddingHorizontal: PADDING_HORIZONTAL,
                    }}
                    onLayout={storePaperWidth}
                >
                    <Text
                        className="text-center font-display text-2xl text-outline"
                        style={{ height: TITLE_HEIGHT }}
                        numberOfLines={1}
                        maxFontSizeMultiplier={1}
                        accessibilityRole="header"
                    >
                        Lista de compras
                    </Text>

                    <View className="flex-row" style={{ gap: COLUMN_GAP }}>
                        {itemColumns.map((columnItems, columnIndex) => (
                            <View key={columnIndex} className="flex-1">
                                {columnItems.map(({ id, name, illustration }, index) => (
                                    <View
                                        key={id}
                                        className="flex-row items-center"
                                        style={{ height: rowHeight, gap: nameGap }}
                                    >
                                        {index > 0 ? (
                                            <View className="absolute left-0 right-0 top-0 h-0 border-t-[3px] border-dashed border-[#E0C08E]" />
                                        ) : null}
                                        <Illustration name={illustration} size={figureSize} />
                                        <Text
                                            className="font-display text-outline"
                                            style={{ fontSize: nameFontSize }}
                                            numberOfLines={1}
                                            maxFontSizeMultiplier={NAME_MAX_FONT_SCALE}
                                        >
                                            {name}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        ))}
                    </View>
                </View>
            </WoodenFrame>

            <View
                className="absolute top-0 items-center justify-center self-center overflow-hidden rounded-[10px] border-[3px] border-outline"
                style={{ width: CLIP_WIDTH, height: CLIP_HEIGHT }}
            >
                <VerticalGradient stops={CLIP_STOPS} />
            </View>
        </View>
    );
};
