import type { Ref } from "react";

import { type HostInstance, Text, View } from "react-native";

import Animated, { type CSSAnimationKeyframes, useReducedMotion } from "react-native-reanimated";

import { AnswerBadge, ArtPicture } from "@/shared/components";

import { TRAINING_PRIZE_PEANUTS } from "@/features/games/shared";

interface ITrainingPrizeProps {
    isReceived: boolean;
    peanutIconRef: Ref<HostInstance>;
}

const CHEST_SIZE = 96;
const PEANUT_SIZE = 38;
const BADGE_SIZE = 28;

const CHEST_JUMP: CSSAnimationKeyframes = {
    "0%": { transform: [{ scale: 1 }, { rotate: "0deg" }] },
    "25%": { transform: [{ scale: 0.92 }, { rotate: "-4deg" }] },
    "55%": { transform: [{ scale: 1.14 }, { rotate: "4deg" }] },
    "100%": { transform: [{ scale: 1 }, { rotate: "0deg" }] },
};

/**
 * Chest full of peanuts, the prize of the complete training. It jumps when the
 * player takes the prize and then shows a check.
 *
 * @param peanutIconRef - Gives the place the peanuts of the shower come from.
 */
export const TrainingPrize = ({ isReceived, peanutIconRef }: ITrainingPrizeProps) => {
    const isMotionReduced = useReducedMotion();

    return (
        <View
            className="flex-row items-center justify-center gap-3.5"
            accessible
            accessibilityLabel={`Prêmio do dia: ${TRAINING_PRIZE_PEANUTS} amendoins${isReceived ? ", recebido" : ""}`}
        >
            <Animated.View
                style={
                    isReceived && !isMotionReduced
                        ? { animationName: CHEST_JUMP, animationDuration: "520ms", animationTimingFunction: "ease-out" }
                        : null
                }
            >
                <View ref={peanutIconRef} collapsable={false}>
                    <ArtPicture artName="openChest" size={CHEST_SIZE} />
                </View>
            </Animated.View>

            <View>
                <Text className="font-display text-xl leading-7 text-outline" maxFontSizeMultiplier={1.2}>
                    Prêmio do dia
                </Text>
                <View className="flex-row items-center gap-1.5">
                    <ArtPicture artName="peanut" size={PEANUT_SIZE} />
                    <Text className="font-display text-[26px] text-outline" maxFontSizeMultiplier={1.2}>
                        +{TRAINING_PRIZE_PEANUTS}
                    </Text>
                    {isReceived ? <AnswerBadge isCorrect size={BADGE_SIZE} /> : null}
                </View>
            </View>
        </View>
    );
};
