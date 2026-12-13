import { ReactNode } from "react";

import { StyleProp, Text, View, ViewStyle } from "react-native";

import { cn, colors } from "@/shared/utils";

import { PressableDepth } from "../pressable-depth";
import { PressableScale } from "../pressable-scale";

type TButtonVariant = "default" | "highlight" | "outline" | "ghost" | "danger";

interface IButtonProps {
    children: ReactNode;
    onPress?: () => void;
    variant?: TButtonVariant;
    className?: string;
    style?: StyleProp<ViewStyle>;
    isDisabled?: boolean;
    iconLeft?: TIcon;
    iconRight?: TIcon;
    testID?: string;
}

interface IRaisedVariantStyle {
    faceClassName: string;
    edgeClassName: string;
    textClassName: string;
    foreground: string;
    bubbleClassName: string | null;
}

const BUTTON_RADIUS = 18;
const FACE_CLASS_NAME = "h-16 w-full flex-row items-center justify-center gap-2.5 px-6";

const RAISED_VARIANT_STYLES: Record<Exclude<TButtonVariant, "ghost">, IRaisedVariantStyle> = {
    default: {
        faceClassName: "bg-primary-500",
        edgeClassName: "bg-primary-700",
        textClassName: "text-white",
        foreground: "#FFFFFF",
        bubbleClassName: "bg-white/15",
    },
    highlight: {
        faceClassName: "bg-sunny",
        edgeClassName: "bg-sunny-edge",
        textClassName: "text-ink",
        foreground: colors.ink.DEFAULT,
        bubbleClassName: "bg-white/45",
    },
    outline: {
        faceClassName: "border-2 border-line bg-surface",
        edgeClassName: "bg-line",
        textClassName: "text-ink",
        foreground: colors.ink.DEFAULT,
        bubbleClassName: null,
    },
    danger: {
        faceClassName: "border-2 border-red-300 bg-surface",
        edgeClassName: "bg-red-300",
        textClassName: "text-red-400",
        foreground: colors.red[400],
        bubbleClassName: null,
    },
};

const renderIcon = ({ icon: Icon, size, color }: TIcon, fallbackColor: string, fallbackSize: number) => (
    <Icon size={size ?? fallbackSize} color={color ?? fallbackColor} strokeWidth={2.2} />
);

/**
 * Main action button. The solid variants stand on a darker edge, like a game
 * button, and their right icon sits in its own bubble against the edge,
 * keeping the label centered.
 */
export const Button = ({
    children,
    onPress,
    variant = "default",
    className,
    style,
    isDisabled = false,
    iconLeft,
    iconRight,
    testID,
}: IButtonProps) => {
    if (variant === "ghost") {
        return (
            <PressableScale
                onPress={onPress}
                isDisabled={isDisabled}
                className={cn(
                    FACE_CLASS_NAME,
                    "rounded-2xl active:bg-primary-50",
                    isDisabled && "opacity-50",
                    className,
                )}
                style={style}
                testID={testID}
            >
                {iconLeft ? renderIcon(iconLeft, colors.accent, 20) : null}
                <Text className="font-semibold text-lg text-accent">{children}</Text>
                {iconRight ? renderIcon(iconRight, colors.accent, 18) : null}
            </PressableScale>
        );
    }

    const variantStyle = RAISED_VARIANT_STYLES[variant];

    return (
        <PressableDepth
            onPress={onPress}
            isDisabled={isDisabled}
            hasHaptic={variant === "default" || variant === "highlight"}
            radius={BUTTON_RADIUS}
            faceClassName={cn(FACE_CLASS_NAME, variantStyle.faceClassName)}
            edgeClassName={variantStyle.edgeClassName}
            className={cn("w-full", isDisabled && "opacity-50", className)}
            style={style}
            testID={testID}
        >
            {iconLeft ? renderIcon(iconLeft, variantStyle.foreground, 20) : null}

            <Text className={cn("font-bold text-lg", variantStyle.textClassName)}>{children}</Text>

            {iconRight && variantStyle.bubbleClassName ? (
                <View
                    className={cn(
                        "absolute right-3 h-10 w-10 items-center justify-center rounded-full",
                        variantStyle.bubbleClassName,
                    )}
                >
                    {renderIcon(iconRight, variantStyle.foreground, 18)}
                </View>
            ) : iconRight ? (
                renderIcon(iconRight, variantStyle.foreground, 18)
            ) : null}
        </PressableDepth>
    );
};
