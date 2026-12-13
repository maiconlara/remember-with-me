import type { ReactNode } from "react";

import { Pressable, Text, View } from "react-native";

import type { LucideIcon } from "lucide-react-native";
import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";

import { colors } from "@/shared/utils";

interface IGameModalProps {
    icon: LucideIcon;
    title: string;
    onClose: () => void;
    closeLabel: string;
    children: ReactNode;
}

const MAX_CARD_WIDTH = 420;

const CARD_POP_IN: CSSAnimationKeyframes = {
    from: { opacity: 0, transform: [{ scale: 0.9 }] },
    to: { opacity: 1, transform: [{ scale: 1 }] },
};

/**
 * Cartoon window over a dimmed screen, with a round icon and a title on top.
 * Tapping the dimmed area outside the card calls `onClose`.
 *
 * @param closeLabel - What a screen reader says for the dimmed area.
 */
export const GameModal = ({ icon: Icon, title, onClose, closeLabel, children }: IGameModalProps) => (
    <View className="flex-1 items-center justify-center px-5">
        <Pressable
            className="absolute inset-0 bg-[#2A1608]/60"
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={closeLabel}
        />

        <Animated.View
            accessibilityViewIsModal
            style={{
                width: "100%",
                maxWidth: MAX_CARD_WIDTH,
                animationName: CARD_POP_IN,
                animationDuration: "220ms",
                animationTimingFunction: "ease-out",
            }}
        >
            <View className="gap-6 rounded-[28px] border-[3px] border-outline bg-[#FFF8EC] px-6 pb-6 pt-5">
                <View className="flex-row items-center gap-3">
                    <View className="h-14 w-14 items-center justify-center rounded-full border-[3px] border-outline bg-jade">
                        <Icon size={34} color={colors.outline} fill="#FFF8EC" strokeWidth={2.2} />
                    </View>
                    <Text className="flex-1 font-display text-[28px] leading-8 text-outline" accessibilityRole="header">
                        {title}
                    </Text>
                </View>

                {children}
            </View>
        </Animated.View>
    </View>
);
