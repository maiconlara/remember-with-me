import { ReactNode, useState } from "react";

import { type AccessibilityRole, type AccessibilityState, Pressable, StyleProp, ViewStyle } from "react-native";

import { playTapFeedback } from "@/lib";

interface IPressableScaleProps {
    children: ReactNode;
    onPress?: () => void;
    className?: string;
    style?: StyleProp<ViewStyle>;
    isDisabled?: boolean;
    scaleTo?: number;
    hasTapFeedback?: boolean;
    accessibilityLabel?: string;
    accessibilityHint?: string;
    accessibilityRole?: AccessibilityRole;
    accessibilityState?: AccessibilityState;
    testID?: string;
}

/**
 * Pressable with a subtle shrink while pressed, the default touch feedback of
 * cards, tiles and buttons.
 *
 * @param hasTapFeedback - Plays the tap sound and a light vibration as soon as
 *                         the finger touches, together with the press animation.
 * @param accessibilityRole - What screen readers announce, a button unless
 *                            the pressable is something else, such as a switch.
 */
export const PressableScale = ({
    children,
    onPress,
    className,
    style,
    isDisabled = false,
    scaleTo = 0.97,
    hasTapFeedback = false,
    accessibilityLabel,
    accessibilityHint,
    accessibilityRole = "button",
    accessibilityState,
    testID,
}: IPressableScaleProps) => {
    const [isPressed, setIsPressed] = useState(false);

    const pressIn = () => {
        setIsPressed(true);
        if (hasTapFeedback) playTapFeedback();
    };

    return (
        <Pressable
            className={className}
            style={[style, isPressed && !isDisabled && { transform: [{ scale: scaleTo }] }]}
            disabled={isDisabled}
            onPress={onPress}
            onPressIn={pressIn}
            onPressOut={() => setIsPressed(false)}
            accessibilityRole={accessibilityRole}
            accessibilityState={accessibilityState}
            accessibilityLabel={accessibilityLabel}
            accessibilityHint={accessibilityHint}
            testID={testID}
        >
            {children}
        </Pressable>
    );
};
