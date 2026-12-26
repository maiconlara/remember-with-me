import { Text } from "react-native";

import { CircleCheck, CircleX } from "lucide-react-native";

import { PressableDepth } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { cn, colors, getFittingFontSize } from "@/shared/utils";

export type TNameOptionState = "idle" | "correct" | "chosen-wrong" | "dimmed";

interface INameOptionButtonProps {
    name: string;
    state: TNameOptionState;
    width: number;
    isDisabled: boolean;
    onPress: (name: string) => void;
}

const OPTION_HEIGHT = 64;
const OPTION_RADIUS = 18;
const BORDER_WIDTH = 2;
const SIDE_PADDING = 12;
const ICON_SIZE = 22;
const ICON_GAP = 8;
const NAME_FONT_SIZE = 18;
const NAME_MAX_FONT_SCALE = 1.6;

const FACE_CLASSES: Record<TNameOptionState, string> = {
    idle: "border-line bg-surface",
    correct: "border-green-300 bg-green-200",
    "chosen-wrong": "border-red-300 bg-red-200",
    dimmed: "border-line bg-surface",
};

const EDGE_CLASSES: Record<TNameOptionState, string> = {
    idle: "bg-line",
    correct: "bg-green-300",
    "chosen-wrong": "bg-red-300",
    dimmed: "bg-line",
};

const TEXT_CLASSES: Record<TNameOptionState, string> = {
    idle: "text-ink",
    correct: "text-green-500",
    "chosen-wrong": "text-red-500",
    dimmed: "text-ink",
};

/**
 * Name to pick for the face on screen. The name keeps room for the right or
 * wrong icon, so its size does not jump when the answer is shown.
 */
export const NameOptionButton = ({ name, state, width, isDisabled, onPress }: INameOptionButtonProps) => {
    const nameFontScale = useFontScale(NAME_MAX_FONT_SCALE);
    const nameFontSize = getFittingFontSize({
        text: name,
        font: "bold",
        availableWidth: width - (BORDER_WIDTH + SIDE_PADDING) * 2 - ICON_SIZE - ICON_GAP,
        largestFontSize: NAME_FONT_SIZE,
        fontScale: nameFontScale,
    });

    return (
        <PressableDepth
            onPress={() => onPress(name)}
            isDisabled={isDisabled}
            hasTapFeedback
            accessibilityLabel={name}
            radius={OPTION_RADIUS}
            faceClassName={cn("flex-row items-center justify-center", FACE_CLASSES[state])}
            faceStyle={{
                height: OPTION_HEIGHT,
                borderWidth: BORDER_WIDTH,
                paddingHorizontal: SIDE_PADDING,
                gap: ICON_GAP,
            }}
            edgeClassName={EDGE_CLASSES[state]}
            className={cn(state === "dimmed" && "opacity-40")}
            style={{ width }}
        >
            {state === "correct" ? <CircleCheck size={ICON_SIZE} color={colors.green[400]} strokeWidth={2.2} /> : null}
            {state === "chosen-wrong" ? <CircleX size={ICON_SIZE} color={colors.red[400]} strokeWidth={2.2} /> : null}
            <Text
                className={cn("font-bold", TEXT_CLASSES[state])}
                style={{ fontSize: nameFontSize }}
                numberOfLines={1}
                maxFontSizeMultiplier={NAME_MAX_FONT_SCALE}
            >
                {name}
            </Text>
        </PressableDepth>
    );
};
