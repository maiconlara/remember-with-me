import { ReactNode, useState } from "react";

import { Pressable, StyleProp, ViewStyle } from "react-native";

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
    testID?: string;
}

/**
 * Pressable with a subtle shrink while pressed, the default touch feedback of
 * cards, tiles and buttons.
 *
 * @param hasTapFeedback - Plays the tap sound and a light vibration as soon as
 *                         the finger touches, together with the press animation.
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
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            testID={testID}
        >
            {children}
        </Pressable>
    );
};
