import type { ReactNode } from "react";

import { Pressable, ScrollView, Text, View } from "react-native";

import type { LucideIcon } from "lucide-react-native";
import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "@/shared/utils";

interface IGameModalProps {
    icon: LucideIcon;
    title: string;
    onClose: () => void;
    closeLabel: string;
    children: ReactNode;
}

const MAX_CARD_WIDTH = 420;
const MIN_SCREEN_MARGIN = 16;

const CARD_POP_IN: CSSAnimationKeyframes = {
    from: { opacity: 0, transform: [{ scale: 0.9 }] },
    to: { opacity: 1, transform: [{ scale: 1 }] },
};

/**
 * Cartoon window over a dimmed screen, with a round icon and a title on top.
 * Tapping the dimmed area outside the card calls `onClose`. On small or
 * rotated screens, or with large system text, the card content scrolls.
 *
 * @param closeLabel - What a screen reader says for the dimmed area.
 */
export const GameModal = ({ icon: Icon, title, onClose, closeLabel, children }: IGameModalProps) => {
    const insets = useSafeAreaInsets();

    return (
        <View
            className="flex-1 items-center justify-center px-5"
            style={{
                paddingTop: Math.max(insets.top, MIN_SCREEN_MARGIN),
                paddingBottom: Math.max(insets.bottom, MIN_SCREEN_MARGIN),
            }}
        >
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
                    flexShrink: 1,
                    animationName: CARD_POP_IN,
                    animationDuration: "220ms",
                    animationTimingFunction: "ease-out",
                }}
            >
                <View className="shrink overflow-hidden rounded-[28px] border-[3px] border-outline bg-[#FFF8EC]">
                    <ScrollView
                        className="grow-0"
                        contentContainerClassName="gap-6 px-6 pb-6 pt-5"
                        alwaysBounceVertical={false}
                    >
                        <View className="flex-row items-center gap-3">
                            <View className="h-14 w-14 items-center justify-center rounded-full border-[3px] border-outline bg-jade">
                                <Icon size={34} color={colors.outline} fill="#FFF8EC" strokeWidth={2.2} />
                            </View>
                            <Text
                                className="flex-1 font-display text-[28px] leading-8 text-outline"
                                accessibilityRole="header"
                            >
                                {title}
                            </Text>
                        </View>

                        {children}
                    </ScrollView>
                </View>
            </Animated.View>
        </View>
    );
};
