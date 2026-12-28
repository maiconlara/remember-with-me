import type { ReactNode } from "react";

import { Pressable, ScrollView, View } from "react-native";

import { X } from "lucide-react-native";
import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GOLDEN_TITLE_PLATE_HEIGHT, GoldenTitlePlate } from "./golden-title-plate";
import { IconButton } from "./ui/icon-button";
import { WoodenFrame } from "./wooden-frame";

interface IGameModalProps {
    title: string;
    onClose: () => void;
    closeLabel: string;
    children: ReactNode;
}

const MAX_CARD_WIDTH = 420;
const MIN_SCREEN_MARGIN = 16;
const FRAME_TOP = 32;
const PLATE_SIDE_INSET = 50;
const CLOSE_BUTTON_TOP = 16;
const CLOSE_BUTTON_RIGHT = -8;
const CLOSE_BUTTON_SIZE = 50;
const CONTENT_PADDING_TOP = GOLDEN_TITLE_PLATE_HEIGHT - FRAME_TOP + 8;

const CARD_POP_IN: CSSAnimationKeyframes = {
    from: { opacity: 0, transform: [{ scale: 0.9 }] },
    to: { opacity: 1, transform: [{ scale: 1 }] },
};

/**
 * Cartoon window over a dimmed screen: a wooden frame with the title on a
 * golden plate and a red button that closes it. Tapping the dimmed area outside
 * the frame also calls `onClose`. On small or rotated screens, or with large
 * system text, the content scrolls.
 *
 * @param closeLabel - What a screen reader says for the close button.
 */
export const GameModal = ({ title, onClose, closeLabel, children }: IGameModalProps) => {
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
                className="absolute inset-0 bg-[#281002]/60"
                onPress={onClose}
                accessible={false}
                aria-hidden
                tabIndex={-1}
            />

            <Animated.View
                accessibilityViewIsModal
                style={{
                    width: "100%",
                    maxWidth: MAX_CARD_WIDTH,
                    flexShrink: 1,
                    paddingTop: FRAME_TOP,
                    animationName: CARD_POP_IN,
                    animationDuration: "220ms",
                    animationTimingFunction: "ease-out",
                }}
            >
                <WoodenFrame>
                    <ScrollView
                        className="grow-0"
                        contentContainerClassName="gap-5 px-5 pb-6"
                        contentContainerStyle={{ paddingTop: CONTENT_PADDING_TOP }}
                        alwaysBounceVertical={false}
                    >
                        {children}
                    </ScrollView>
                </WoodenFrame>

                <View className="absolute top-0" style={{ left: PLATE_SIDE_INSET, right: PLATE_SIDE_INSET }}>
                    <GoldenTitlePlate title={title} />
                </View>

                <View className="absolute" style={{ top: CLOSE_BUTTON_TOP, right: CLOSE_BUTTON_RIGHT }}>
                    <IconButton
                        icon={X}
                        tone="red"
                        size={CLOSE_BUTTON_SIZE}
                        onPress={onClose}
                        accessibilityLabel={closeLabel}
                        testID="window-close"
                    />
                </View>
            </Animated.View>
        </View>
    );
};
