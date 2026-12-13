import { ReactNode, useState } from "react";

import { Pressable, StyleProp, ViewStyle } from "react-native";

import { playTapHaptic } from "@/lib";

interface IPressableScaleProps {
    children: ReactNode;
    onPress?: () => void;
    className?: string;
    style?: StyleProp<ViewStyle>;
    isDisabled?: boolean;
    scaleTo?: number;
    hasHaptic?: boolean;
    accessibilityLabel?: string;
    testID?: string;
}

/**
 * Pressable with a subtle shrink while pressed, the default touch feedback of
 * cards, tiles and buttons.
 */
export const PressableScale = ({
    children,
    onPress,
    className,
    style,
    isDisabled = false,
    scaleTo = 0.97,
    hasHaptic = false,
    accessibilityLabel,
    testID,
}: IPressableScaleProps) => {
    const [isPressed, setIsPressed] = useState(false);

    const handlePress = () => {
        if (hasHaptic) playTapHaptic();
        onPress?.();
    };

    return (
        <Pressable
            className={className}
            style={[style, isPressed && !isDisabled && { transform: [{ scale: scaleTo }] }]}
            disabled={isDisabled}
            onPress={handlePress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            testID={testID}
        >
            {children}
        </Pressable>
    );
};
