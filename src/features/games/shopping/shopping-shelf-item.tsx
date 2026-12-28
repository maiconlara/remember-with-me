import { Text, View } from "react-native";

import { AnswerBadge, PressableScale } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { Illustration } from "@/shared/illustrations";
import { cn, getFittingFontSize } from "@/shared/utils";

import type { IShoppingItem } from "./shopping-items";

export type TShelfItemState = "idle" | "found" | "wrong";

interface IShoppingShelfItemProps {
    item: IShoppingItem;
    state: TShelfItemState;
    width: number;
    height: number;
    onPress: (item: IShoppingItem) => void;
}

const TAG_HEIGHT = 34;
const TAG_BOTTOM = 2;
const TAG_SIDE_PADDING = 8;
const TAG_OUTLINE_WIDTH = 3;
const TAG_MIN_WIDTH = 66;
const FIGURE_BOTTOM = 41;
const FIGURE_TOP_SPACE = 5;
const MAX_FIGURE_SIZE = 82;
const NAME_FONT_SIZE = 17;
const NAME_MAX_FONT_SCALE = 1.15;
const BADGE_SIZE = 32;
const PRESSED_SCALE = 0.94;

const TAG_CLASS_NAMES: Record<TShelfItemState, string> = {
    idle: "bg-[#FFF8E6]",
    found: "bg-[#CFEBC6]",
    wrong: "bg-[#EAD3B4]",
};

const STATE_DESCRIPTIONS: Record<TShelfItemState, string> = {
    idle: "",
    found: ", estava na lista",
    wrong: ", não estava na lista",
};

/**
 * Product standing on a shelf, with its name on a tag over the plank. A right
 * pick gets a green tag and a check, and a wrong one fades with a beige tag.
 */
export const ShoppingShelfItem = ({ item, state, width, height, onPress }: IShoppingShelfItemProps) => {
    const { illustration, name } = item;
    const nameFontScale = useFontScale(NAME_MAX_FONT_SCALE);
    const figureSize = Math.min(height - FIGURE_BOTTOM - FIGURE_TOP_SPACE, width - 12, MAX_FIGURE_SIZE);
    const nameFontSize = getFittingFontSize({
        text: name,
        font: "display",
        availableWidth: width - (TAG_SIDE_PADDING + TAG_OUTLINE_WIDTH) * 2,
        largestFontSize: NAME_FONT_SIZE,
        fontScale: nameFontScale,
    });

    return (
        <PressableScale
            onPress={() => onPress(item)}
            isDisabled={state !== "idle"}
            hasTapFeedback
            scaleTo={PRESSED_SCALE}
            accessibilityLabel={`${name}${STATE_DESCRIPTIONS[state]}`}
            className="items-center"
            style={{ width, height }}
            testID={`shopping-option-${item.id}`}
        >
            <View
                className={cn("absolute", state === "wrong" && "opacity-60")}
                style={{ bottom: FIGURE_BOTTOM, width: figureSize, height: figureSize }}
            >
                <Illustration name={illustration} size={figureSize} />
            </View>

            <View
                className={cn(
                    "absolute items-center justify-center rounded-[9px] border-outline",
                    TAG_CLASS_NAMES[state],
                )}
                style={{
                    bottom: TAG_BOTTOM,
                    height: TAG_HEIGHT,
                    minWidth: TAG_MIN_WIDTH,
                    borderWidth: TAG_OUTLINE_WIDTH,
                    paddingHorizontal: TAG_SIDE_PADDING,
                }}
            >
                <Text
                    className="font-display text-outline"
                    style={{ fontSize: nameFontSize }}
                    numberOfLines={1}
                    maxFontSizeMultiplier={NAME_MAX_FONT_SCALE}
                >
                    {name}
                </Text>
            </View>

            {state === "idle" ? null : (
                <View className="absolute right-0.5 top-0">
                    <AnswerBadge isCorrect={state === "found"} size={BADGE_SIZE} />
                </View>
            )}
        </PressableScale>
    );
};
