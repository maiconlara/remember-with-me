import { View } from "react-native";

import {
    type IGradientStop,
    LetteringText,
    ProgressDots,
    type TProgressDotState,
    VerticalGradient,
} from "@/shared/components";
import { useContentWidth } from "@/shared/hooks";

import type { IShoppingItem } from "./shopping-items";
import { ShoppingShelfItem, type TShelfItemState } from "./shopping-shelf-item";
import { SHELF_COLUMN_GAP, getShoppingShelvesLayout } from "./shopping-shelves-layout";

interface IShoppingShelvesProps {
    options: IShoppingItem[];
    foundIds: readonly string[];
    wrongIds: readonly string[];
    listSize: number;
    availableHeight: number;
    onChooseItem: (item: IShoppingItem) => void;
}

const TITLE_FONT_SIZE = 24;
const TITLE_MAX_FONT_SCALE = 1.2;
const TITLE_HEIGHT = 34;
const DOTS_HEIGHT = 28;
const BLOCK_GAP = 8;
const PLANK_HEIGHT = 18;
const PLANK_BOTTOM = 22;
const PLANK_OVERHANG = 10;

const PLANK_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#C8742C" },
    { offset: 1, color: "#8A3D0E" },
];

const Plank = () => (
    <View
        className="absolute overflow-hidden border-b-[3px] border-t-[3px] border-outline"
        style={{ left: -PLANK_OVERHANG, right: -PLANK_OVERHANG, bottom: PLANK_BOTTOM, height: PLANK_HEIGHT }}
    >
        <VerticalGradient stops={PLANK_STOPS} />
    </View>
);

/**
 * Shelves of the market with the products to pick from, and one dot for each
 * item of the list, which turns green when it is found.
 */
export const ShoppingShelves = ({
    options,
    foundIds,
    wrongIds,
    listSize,
    availableHeight,
    onChooseItem,
}: IShoppingShelvesProps) => {
    const contentWidth = useContentWidth();
    const { columns, itemWidth, shelfHeight } = getShoppingShelvesLayout({
        itemCount: options.length,
        availableWidth: contentWidth,
        availableHeight: availableHeight - TITLE_HEIGHT - DOTS_HEIGHT - BLOCK_GAP * 2,
    });

    const shelves = Array.from({ length: options.length / columns }, (_, shelfIndex) =>
        options.slice(shelfIndex * columns, (shelfIndex + 1) * columns),
    );
    const dots = Array.from({ length: listSize }, (_, dotIndex): TProgressDotState => {
        if (dotIndex < foundIds.length) return "right";
        return dotIndex === foundIds.length ? "current" : "pending";
    });

    const getItemState = (itemId: string): TShelfItemState => {
        if (foundIds.includes(itemId)) return "found";
        return wrongIds.includes(itemId) ? "wrong" : "idle";
    };

    return (
        <View className="flex-1 justify-center" style={{ gap: BLOCK_GAP }}>
            <LetteringText
                text="O que estava na lista?"
                largestFontSize={TITLE_FONT_SIZE}
                maxFontScale={TITLE_MAX_FONT_SCALE}
                accessibilityRole="header"
            />
            <ProgressDots
                dots={dots}
                accessibilityLabel={`${foundIds.length} de ${listSize} itens da lista encontrados`}
            />

            <View className="self-center">
                {shelves.map((shelfItems) => (
                    <View key={shelfItems[0].id} className="flex-row" style={{ gap: SHELF_COLUMN_GAP }}>
                        <Plank />
                        {shelfItems.map((item) => (
                            <ShoppingShelfItem
                                key={item.id}
                                item={item}
                                state={getItemState(item.id)}
                                width={itemWidth}
                                height={shelfHeight}
                                onPress={onChooseItem}
                            />
                        ))}
                    </View>
                ))}
            </View>
        </View>
    );
};
