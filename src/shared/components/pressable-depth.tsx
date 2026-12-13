import { ReactNode, useState } from "react";

import { Pressable, StyleProp, View, ViewStyle } from "react-native";

import { playTapFeedback } from "@/lib";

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
    hasTapFeedback?: boolean;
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
 * @param hasTapFeedback - Plays the tap sound and a light vibration as soon as
 *                         the finger touches, together with the press animation.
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
    hasTapFeedback = false,
    accessibilityLabel,
    testID,
}: IPressableDepthProps) => {
    const [isPressed, setIsPressed] = useState(false);
    const isSunk = isPressed && !isDisabled;

    const pressIn = () => {
        setIsPressed(true);
        if (hasTapFeedback) playTapFeedback();
    };

    return (
        <Pressable
            className={className}
            style={[{ paddingBottom: depth }, style]}
            disabled={isDisabled}
            onPress={onPress}
            onPressIn={pressIn}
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
