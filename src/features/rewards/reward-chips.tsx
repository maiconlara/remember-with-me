import type { Ref } from "react";

import { type HostInstance, Text, View } from "react-native";

import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";
import { cn } from "@/shared/utils";

interface IRewardChipProps {
    icon: number;
    amount: number;
    label: string;
    order: number;
    accessibilityLabel: string;
    isHighlighted?: boolean;
    iconRef?: Ref<HostInstance>;
    testID: string;
}

interface IRewardChipsProps {
    reward: TRewardAmounts;
    hasLeveledUp: boolean;
    peanutIconRef: Ref<HostInstance>;
}

const ICON_SIZE = 38;
const MAX_CHIP_WIDTH = 170;
const CHIP_RADIUS = 20;
const CHIP_DEPTH = 5;
const POP_STAGGER_MS = 130;
const TEXT_MAX_FONT_SCALE = 1.3;

const POP_IN: CSSAnimationKeyframes = {
    "0%": { opacity: 0, transform: [{ scale: 0.4 }] },
    "65%": { opacity: 1, transform: [{ scale: 1.12 }] },
    "100%": { opacity: 1, transform: [{ scale: 1 }] },
};

const RewardChip = ({
    icon,
    amount,
    label,
    order,
    accessibilityLabel,
    isHighlighted = false,
    iconRef,
    testID,
}: IRewardChipProps) => (
    <Animated.View
        key={isHighlighted ? "highlighted" : "regular"}
        style={{
            flex: 1,
            maxWidth: MAX_CHIP_WIDTH,
            animationName: POP_IN,
            animationDuration: "360ms",
            animationTimingFunction: "ease-out",
            animationDelay: `${order * POP_STAGGER_MS}ms`,
            animationFillMode: "both",
        }}
    >
        <View style={{ paddingBottom: CHIP_DEPTH }} accessible accessibilityLabel={accessibilityLabel} testID={testID}>
            <View
                className={cn(
                    "absolute bottom-0 left-0 right-0 border-[3px] border-outline",
                    isHighlighted ? "bg-[#D98A1E]" : "bg-[#E0C08E]",
                )}
                style={{ top: CHIP_DEPTH, borderRadius: CHIP_RADIUS }}
            />
            <View
                className={cn(
                    "items-center border-[3px] border-outline px-1.5 pb-1.5 pt-2",
                    isHighlighted ? "bg-sunny" : "bg-[#FFF4DC]",
                )}
                style={{ borderRadius: CHIP_RADIUS }}
            >
                <View
                    className={cn(
                        "absolute left-4 right-4 top-[3px] h-1.5 rounded-full",
                        isHighlighted ? "bg-white/50" : "bg-white/80",
                    )}
                />
                <View className="flex-row items-center gap-1.5">
                    <View ref={iconRef} collapsable={false}>
                        <BundledImage
                            source={icon}
                            style={{ width: ICON_SIZE, height: ICON_SIZE }}
                            contentFit="contain"
                            accessible={false}
                        />
                    </View>
                    <Text
                        className="font-display text-[27px] leading-9 text-outline"
                        maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                    >
                        +{amount}
                    </Text>
                </View>
                <Text
                    className="text-center font-bold text-[15px] leading-5 text-outline"
                    maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                >
                    {label}
                </Text>
            </View>
        </View>
    </Animated.View>
);

/**
 * What the round gave, popping in one after the other: the peanuts of a
 * victory and the experience, which turns yellow when it takes the player to
 * a new level. Without a victory, a line tells how to earn peanuts.
 *
 * @param peanutIconRef - Gives the place the peanuts of the shower come from.
 */
export const RewardChips = ({ reward, hasLeveledUp, peanutIconRef }: IRewardChipsProps) => (
    <View className="w-full items-center gap-2">
        <View className="w-full flex-row justify-center gap-3">
            {reward.peanuts > 0 ? (
                <RewardChip
                    icon={ART.peanut}
                    amount={reward.peanuts}
                    label="amendoins"
                    order={0}
                    accessibilityLabel={`Você ganhou ${reward.peanuts} amendoins`}
                    iconRef={peanutIconRef}
                    testID="reward-peanuts"
                />
            ) : null}
            <RewardChip
                icon={ART.experienceStar}
                amount={reward.experience}
                label={hasLeveledUp ? "subiu de nível!" : "experiência"}
                order={hasLeveledUp ? 0 : 1}
                accessibilityLabel={`Você ganhou ${reward.experience} pontos de experiência${hasLeveledUp ? " e subiu de nível" : ""}`}
                isHighlighted={hasLeveledUp}
                testID="reward-experience"
            />
        </View>

        {reward.peanuts === 0 ? (
            <Text className="text-center font-semibold text-[15px] leading-5 text-ink">
                Com 3 estrelas você ganha amendoins.
            </Text>
        ) : null}
    </View>
);
