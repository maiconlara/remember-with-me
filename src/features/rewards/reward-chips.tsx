import type { ReactNode, Ref } from "react";

import { type HostInstance, View } from "react-native";

import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";

import { AmountChip } from "./amount-chip";

interface IPoppingChipProps {
    children: ReactNode;
    delayMs: number;
    accessibilityLabel: string;
    testID: string;
}

interface IRewardChipsProps {
    reward: TRewardAmounts;
    hasLeveledUp: boolean;
    peanutIconRef: Ref<HostInstance>;
    startDelayMs: number;
}

const POP_STAGGER_MS = 130;

const POP_IN: CSSAnimationKeyframes = {
    "0%": { opacity: 0, transform: [{ scale: 0.4 }] },
    "65%": { opacity: 1, transform: [{ scale: 1.12 }] },
    "100%": { opacity: 1, transform: [{ scale: 1 }] },
};

const PoppingChip = ({ children, delayMs, accessibilityLabel, testID }: IPoppingChipProps) => (
    <Animated.View
        style={{
            animationName: POP_IN,
            animationDuration: "360ms",
            animationTimingFunction: "ease-out",
            animationDelay: `${delayMs}ms`,
            animationFillMode: "both",
        }}
    >
        <View accessible accessibilityLabel={accessibilityLabel} testID={testID}>
            {children}
        </View>
    </Animated.View>
);

/**
 * What the round gave, popping in one after the other: the peanuts of a
 * victory and the points, whose chip turns yellow when they take the player to
 * a new level.
 *
 * @param peanutIconRef - Gives the place the peanuts of the shower come from.
 * @param startDelayMs - How long the chips wait, so the stars land first.
 */
export const RewardChips = ({ reward, hasLeveledUp, peanutIconRef, startDelayMs }: IRewardChipsProps) => (
    <View className="w-full flex-row flex-wrap justify-center gap-2">
        {reward.peanuts > 0 ? (
            <PoppingChip
                delayMs={startDelayMs}
                accessibilityLabel={`Você ganhou ${reward.peanuts} amendoins`}
                testID="reward-peanuts"
            >
                <AmountChip icon="peanut" amount={`+${reward.peanuts}`} label="amendoins" iconRef={peanutIconRef} />
            </PoppingChip>
        ) : null}
        <PoppingChip
            key={hasLeveledUp ? "leveled-up" : "points"}
            delayMs={hasLeveledUp ? 0 : startDelayMs + POP_STAGGER_MS}
            accessibilityLabel={`Você ganhou ${reward.experience} pontos${hasLeveledUp ? " e subiu de nível" : ""}`}
            testID="reward-experience"
        >
            <AmountChip
                icon="experienceStar"
                amount={`+${reward.experience}`}
                label={hasLeveledUp ? "novo nível!" : "pontos"}
                isHighlighted={hasLeveledUp}
            />
        </PoppingChip>
    </View>
);
