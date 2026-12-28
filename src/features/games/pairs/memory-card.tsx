import { View, type ViewStyle } from "react-native";

import Animated from "react-native-reanimated";

import { ArtPicture, type IGradientStop, PressableScale, VerticalGradient } from "@/shared/components";
import { Illustration } from "@/shared/illustrations";
import { cn } from "@/shared/utils";

import type { IPairsCard } from "./pairs-round";

export type TMemoryCardState = "hidden" | "revealed" | "matched" | "mismatched";

interface IMemoryCardProps {
    card: IPairsCard;
    state: TMemoryCardState;
    width: number;
    height: number;
    isDisabled: boolean;
    onPress: (card: IPairsCard) => void;
}

export const MEMORY_CARD_DEPTH = 5;

const CARD_RADIUS = 16;
const OUTLINE_WIDTH = 3;
const INNER_BORDER_WIDTH = 4;
const FLIP_DURATION_MS = 320;
const CARD_PERSPECTIVE = 800;
const FIGURE_SIZE_RATIO = 0.72;
const STAR_SIZE_RATIO = 0.46;
const PRESSED_SCALE = 0.95;

const BACK_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#A98AD6" },
    { offset: 1, color: "#7A57B0" },
];

const FRONT_CLASS_NAMES: Record<TMemoryCardState, { face: string; innerBorder: string; edge: string }> = {
    hidden: { face: "bg-[#FFF8EC]", innerBorder: "border-[#F3DFB6]", edge: "bg-[#E0C08E]" },
    revealed: { face: "bg-[#FFF8EC]", innerBorder: "border-[#F3DFB6]", edge: "bg-[#E0C08E]" },
    matched: { face: "bg-[#FFF8EC]", innerBorder: "border-[#A9D79E]", edge: "bg-[#7DBB74]" },
    mismatched: { face: "bg-[#F6E6CC]", innerBorder: "border-[#D9BC90]", edge: "bg-[#C9A878]" },
};

const getFaceStyle = (rotateY: string): ViewStyle => ({
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backfaceVisibility: "hidden",
    transform: [{ perspective: CARD_PERSPECTIVE }, { rotateY }],
});

const faceTransition = {
    transitionProperty: "transform",
    transitionDuration: FLIP_DURATION_MS,
    transitionTimingFunction: "ease-in-out",
} as const;

/**
 * Card of the memory game, purple with a golden star on the back. Both faces
 * turn around the vertical axis, so it flips like a real one when it is opened
 * or closed. Found pairs stay open with a green edge.
 */
export const MemoryCard = ({ card, state, width, height, isDisabled, onPress }: IMemoryCardProps) => {
    const isFaceUp = state !== "hidden";
    const frontClassNames = FRONT_CLASS_NAMES[state];
    const smallestSide = Math.min(width, height);

    return (
        <PressableScale
            onPress={() => onPress(card)}
            isDisabled={isDisabled || isFaceUp}
            hasTapFeedback
            scaleTo={PRESSED_SCALE}
            accessibilityLabel={isFaceUp ? card.figure.name : "Carta virada para baixo"}
            style={{ width, height: height + MEMORY_CARD_DEPTH }}
            testID={`pairs-card-${card.figure.id}`}
        >
            <Animated.View style={[getFaceStyle(isFaceUp ? "180deg" : "0deg"), faceTransition]}>
                <View
                    className="absolute bottom-0 left-0 right-0 border-outline bg-[#50367E]"
                    style={{ top: MEMORY_CARD_DEPTH, borderWidth: OUTLINE_WIDTH, borderRadius: CARD_RADIUS }}
                />
                <View
                    className="overflow-hidden border-outline"
                    style={{ height, borderWidth: OUTLINE_WIDTH, borderRadius: CARD_RADIUS }}
                >
                    <VerticalGradient stops={BACK_STOPS} />
                    <View
                        className="flex-1 items-center justify-center border-[#C9B4EA]"
                        style={{ borderWidth: INNER_BORDER_WIDTH, borderRadius: CARD_RADIUS - OUTLINE_WIDTH }}
                    >
                        <ArtPicture artName="star" size={Math.round(smallestSide * STAR_SIZE_RATIO)} />
                    </View>
                </View>
            </Animated.View>

            <Animated.View style={[getFaceStyle(isFaceUp ? "0deg" : "-180deg"), faceTransition]}>
                <View
                    className={cn("absolute bottom-0 left-0 right-0 border-outline", frontClassNames.edge)}
                    style={{ top: MEMORY_CARD_DEPTH, borderWidth: OUTLINE_WIDTH, borderRadius: CARD_RADIUS }}
                />
                <View
                    className={cn("overflow-hidden border-outline", frontClassNames.face)}
                    style={{ height, borderWidth: OUTLINE_WIDTH, borderRadius: CARD_RADIUS }}
                >
                    <View
                        className={cn("flex-1 items-center justify-center", frontClassNames.innerBorder)}
                        style={{ borderWidth: INNER_BORDER_WIDTH, borderRadius: CARD_RADIUS - OUTLINE_WIDTH }}
                    >
                        <Illustration name={card.figure.id} size={Math.round(smallestSide * FIGURE_SIZE_RATIO)} />
                    </View>
                </View>
            </Animated.View>
        </PressableScale>
    );
};
