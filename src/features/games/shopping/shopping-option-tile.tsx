import { Text, View } from "react-native";

import { Check, X } from "lucide-react-native";

import { PressableDepth } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { Illustration } from "@/shared/illustrations";
import { cn, getFittingFontSize } from "@/shared/utils";

import type { IShoppingItem } from "./shopping-items";

export type TShoppingOptionState = "idle" | "found" | "wrong" | "missed" | "dimmed";

interface IShoppingOptionTileProps {
    item: IShoppingItem;
    state: TShoppingOptionState;
    width: number;
    isDisabled: boolean;
    onPress: (item: IShoppingItem) => void;
}

const TILE_HEIGHT = 132;
const TILE_TEXT_HEIGHT = 56;
const TILE_RADIUS = 18;
const BORDER_WIDTH = 2;
const SIDE_PADDING = 8;
const ILLUSTRATION_SIZE = 56;
const NAME_FONT_SIZE = 16;
const NAME_LINE_HEIGHT_RATIO = 1.5;
const CAPTION_LINE_HEIGHT = 16;

const FACE_CLASSES: Record<TShoppingOptionState, string> = {
    idle: "border-line bg-surface",
    found: "border-green-300 bg-green-200",
    wrong: "border-red-300 bg-red-200",
    missed: "border-jade bg-jade-soft",
    dimmed: "border-line bg-surface",
};

const EDGE_CLASSES: Record<TShoppingOptionState, string> = {
    idle: "bg-line",
    found: "bg-green-300",
    wrong: "bg-red-300",
    missed: "bg-jade",
    dimmed: "bg-line",
};

const CAPTIONS: Partial<Record<TShoppingOptionState, { text: string; className: string }>> = {
    wrong: { text: "Não estava", className: "text-red-500" },
    missed: { text: "Estava na lista", className: "text-jade-deep" },
};

/**
 * Option of the shopping recall grid. The name shrinks when a long word would
 * not fit the tile, and the tile grows with the letter size the phone uses.
 */
export const ShoppingOptionTile = ({ item, state, width, isDisabled, onPress }: IShoppingOptionTileProps) => {
    const { illustration, name } = item;
    const caption = CAPTIONS[state];
    const fontScale = useFontScale();

    const tileHeight = Math.round(TILE_HEIGHT + TILE_TEXT_HEIGHT * Math.max(0, fontScale - 1));
    const nameFontSize = getFittingFontSize({
        text: name,
        font: "bold",
        availableWidth: width - (BORDER_WIDTH + SIDE_PADDING) * 2,
        largestFontSize: NAME_FONT_SIZE,
        fontScale,
    });

    return (
        <PressableDepth
            onPress={() => onPress(item)}
            isDisabled={isDisabled}
            hasTapFeedback
            accessibilityLabel={name}
            radius={TILE_RADIUS}
            faceClassName={cn("items-center justify-center gap-1", FACE_CLASSES[state])}
            faceStyle={{ height: tileHeight, borderWidth: BORDER_WIDTH, paddingHorizontal: SIDE_PADDING }}
            edgeClassName={EDGE_CLASSES[state]}
            className={cn(state === "dimmed" && "opacity-40")}
            style={{ width }}
        >
            <Illustration name={illustration} size={ILLUSTRATION_SIZE} />

            <Text
                className="text-center font-bold text-ink"
                style={{ fontSize: nameFontSize, lineHeight: Math.round(nameFontSize * NAME_LINE_HEIGHT_RATIO) }}
                numberOfLines={1}
            >
                {name}
            </Text>

            <Text
                className={cn("text-center font-semibold text-xs", caption?.className)}
                style={{ minHeight: Math.ceil(CAPTION_LINE_HEIGHT * fontScale) }}
                numberOfLines={2}
            >
                {caption?.text ?? ""}
            </Text>

            {state === "found" ? (
                <View className="absolute right-2 top-2 h-6 w-6 items-center justify-center rounded-full bg-green-400">
                    <Check size={14} color="#FFFFFF" strokeWidth={3} />
                </View>
            ) : null}

            {state === "wrong" ? (
                <View className="absolute right-2 top-2 h-6 w-6 items-center justify-center rounded-full bg-red-400">
                    <X size={14} color="#FFFFFF" strokeWidth={3} />
                </View>
            ) : null}
        </PressableDepth>
    );
};
