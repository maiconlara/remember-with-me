import { Text } from "react-native";

import { AnswerBadge, PressableDepth, VerticalGradient } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { cn, getFittingFontSize } from "@/shared/utils";

import { CREAM_FACE_STOPS } from "../shared/answer-gradients";
import { NAME_OPTION_DEPTH, NAME_OPTION_HEIGHT } from "./question-layout";

export type TNameOptionState = "idle" | "correct" | "chosen-wrong" | "dimmed";

interface INameOptionButtonProps {
    name: string;
    state: TNameOptionState;
    width: number;
    largestFontSize: number;
    isDisabled: boolean;
    onPress: (name: string) => void;
}

const OPTION_RADIUS = 18;
const OUTLINE_WIDTH = 3;
const SIDE_PADDING = 10;
const BADGE_SIZE = 28;
const BADGE_GAP = 8;
const NAME_MAX_FONT_SCALE = 1.4;

const FACE_CLASS_NAMES: Record<TNameOptionState, string> = {
    idle: "bg-[#FFF8E6]",
    correct: "bg-[#CFEBC6]",
    "chosen-wrong": "bg-[#EAD3B4]",
    dimmed: "bg-[#FFF8E6]",
};

const EDGE_CLASS_NAMES: Record<TNameOptionState, string> = {
    idle: "bg-[#E0C08E]",
    correct: "bg-[#7DBB74]",
    "chosen-wrong": "bg-[#C9A878]",
    dimmed: "bg-[#E0C08E]",
};

/**
 * Name to pick for the face on screen. The right one turns green with a check
 * and the wrong choice turns beige. The name keeps room for the check, so its
 * size does not jump when the answer is shown.
 */
export const NameOptionButton = ({
    name,
    state,
    width,
    largestFontSize,
    isDisabled,
    onPress,
}: INameOptionButtonProps) => {
    const nameFontScale = useFontScale(NAME_MAX_FONT_SCALE);
    const nameFontSize = getFittingFontSize({
        text: name,
        font: "display",
        availableWidth: width - (OUTLINE_WIDTH + SIDE_PADDING) * 2 - BADGE_SIZE - BADGE_GAP,
        largestFontSize,
        fontScale: nameFontScale,
    });
    const hasCreamFace = state === "idle" || state === "dimmed";

    return (
        <PressableDepth
            onPress={() => onPress(name)}
            isDisabled={isDisabled}
            hasTapFeedback
            accessibilityLabel={name}
            radius={OPTION_RADIUS}
            depth={NAME_OPTION_DEPTH}
            faceClassName={cn(
                "flex-row items-center justify-center overflow-hidden border-outline",
                FACE_CLASS_NAMES[state],
            )}
            faceStyle={{ height: NAME_OPTION_HEIGHT, borderWidth: OUTLINE_WIDTH, gap: BADGE_GAP }}
            edgeClassName={cn("border-[3px] border-outline", EDGE_CLASS_NAMES[state])}
            className={cn(state === "dimmed" && "opacity-50")}
            style={{ width }}
        >
            {hasCreamFace ? <VerticalGradient stops={CREAM_FACE_STOPS} /> : null}
            <Text
                className="font-display text-outline"
                style={{ fontSize: nameFontSize }}
                numberOfLines={1}
                maxFontSizeMultiplier={NAME_MAX_FONT_SCALE}
            >
                {name}
            </Text>
            {state === "correct" ? <AnswerBadge isCorrect size={BADGE_SIZE} /> : null}
        </PressableDepth>
    );
};
