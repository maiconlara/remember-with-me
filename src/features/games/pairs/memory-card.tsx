import { Text, View, type ViewStyle } from "react-native";

import { Check } from "lucide-react-native";
import Animated from "react-native-reanimated";

import { PressableScale } from "@/shared/components";
import { Illustration } from "@/shared/illustrations";
import { cn, shadows } from "@/shared/utils";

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

const FLIP_DURATION_MS = 320;
const CARD_PERSPECTIVE = 800;
const ILLUSTRATION_SCALE = 0.62;

const FRONT_CLASSES: Record<Exclude<TMemoryCardState, "hidden">, string> = {
    revealed: "border-primary-200 bg-surface",
    matched: "border-green-300 bg-green-200",
    mismatched: "border-red-300 bg-red-200",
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
 * Card of the memory game. Both faces turn around the vertical axis, so the
 * card flips like a real one when it is opened or closed.
 */
export const MemoryCard = ({ card, state, width, height, isDisabled, onPress }: IMemoryCardProps) => {
    const isFaceUp = state !== "hidden";
    const illustrationSize = Math.round(Math.min(width, height) * ILLUSTRATION_SCALE);

    return (
        <PressableScale
            onPress={() => onPress(card)}
            isDisabled={isDisabled || isFaceUp}
            hasHaptic
            scaleTo={0.95}
            accessibilityLabel={isFaceUp ? card.figure.name : "Carta virada para baixo"}
            style={[{ width, height }, shadows.card]}
            className="rounded-2xl"
        >
            <Animated.View style={[getFaceStyle(isFaceUp ? "180deg" : "0deg"), faceTransition]}>
                <View className="flex-1 items-center justify-center rounded-2xl bg-primary-500 p-1.5">
                    <View className="h-full w-full items-center justify-center rounded-xl border-2 border-white/20">
                        <Text className="font-display text-white/80" style={{ fontSize: Math.round(width * 0.34) }}>
                            ?
                        </Text>
                    </View>
                </View>
            </Animated.View>

            <Animated.View style={[getFaceStyle(isFaceUp ? "0deg" : "-180deg"), faceTransition]}>
                <View
                    className={cn(
                        "flex-1 items-center justify-center rounded-2xl border-2",
                        FRONT_CLASSES[state === "hidden" ? "revealed" : state],
                    )}
                >
                    <Illustration name={card.figure.id} size={illustrationSize} />

                    {state === "matched" ? (
                        <View className="absolute right-1.5 top-1.5 h-5 w-5 items-center justify-center rounded-full bg-green-400">
                            <Check size={12} color="#FFFFFF" strokeWidth={3} />
                        </View>
                    ) : null}
                </View>
            </Animated.View>
        </PressableScale>
    );
};
