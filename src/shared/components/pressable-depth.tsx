import { ReactNode, useState } from "react";

import { Pressable, StyleProp, View, ViewStyle } from "react-native";

import { playTapHaptic } from "@/lib";

import { cn } from "@/shared/utils";

interface IPressableDepthProps {
    children: ReactNode;
    onPress?: () => void;
    radius: number;
    faceClassName?: string;
    faceStyle?: StyleProp<ViewStyle>;
    edgeClassName: string;
    depth?: number;
    className?: string;
    style?: StyleProp<ViewStyle>;
    isDisabled?: boolean;
    isSelected?: boolean;
    hasHaptic?: boolean;
    accessibilityLabel?: string;
    testID?: string;
}

const DEFAULT_DEPTH = 5;

/**
 * Raised, game-like pressable: a colored face sitting on a darker edge that
 * sinks into it while pressed, so it reads as a physical button.
 *
 * @param radius - Corner radius shared by the face and the edge.
 * @param faceClassName - Classes of the face (background, border, padding, layout).
 * @param edgeClassName - Background class of the edge visible under the face.
 * @param depth - How far the face stands above the edge, in pixels.
 */
export const PressableDepth = ({
    children,
    onPress,
    radius,
    faceClassName,
    faceStyle,
    edgeClassName,
    depth = DEFAULT_DEPTH,
    className,
    style,
    isDisabled = false,
    isSelected,
    hasHaptic = false,
    accessibilityLabel,
    testID,
}: IPressableDepthProps) => {
    const [isPressed, setIsPressed] = useState(false);
    const isSunk = isPressed && !isDisabled;

    const handlePress = () => {
        if (hasHaptic) playTapHaptic();
        onPress?.();
    };

    return (
        <Pressable
            className={className}
            style={[{ paddingBottom: depth }, style]}
            disabled={isDisabled}
            onPress={handlePress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            accessibilityState={{ disabled: isDisabled, selected: isSelected }}
            testID={testID}
        >
            <View
                pointerEvents="none"
                className={cn("absolute bottom-0 left-0 right-0", edgeClassName)}
                style={{ top: depth, borderRadius: radius }}
            />
            <View
                className={faceClassName}
                style={[{ borderRadius: radius }, faceStyle, isSunk && { transform: [{ translateY: depth }] }]}
            >
                {children}
            </View>
        </Pressable>
    );
};
