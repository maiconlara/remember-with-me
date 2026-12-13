import { ReactNode } from "react";

import { StyleProp, Text, ViewStyle } from "react-native";

import { cartoonLabelShadow, cn } from "@/shared/utils";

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
    testID?: string;
}

interface IRaisedVariantStyle {
    faceClassName: string;
    edgeClassName: string;
    textClassName: string;
    hasLabelShadow: boolean;
}

const BUTTON_RADIUS = 22;
const FACE_CLASS_NAME = "h-16 w-full flex-row items-center justify-center px-6";
const RAISED_FACE_CLASS_NAME = "border-[3px] border-outline";

const RAISED_VARIANT_STYLES: Record<Exclude<TButtonVariant, "ghost">, IRaisedVariantStyle> = {
    default: {
        faceClassName: cn(RAISED_FACE_CLASS_NAME, "bg-leaf"),
        edgeClassName: "bg-outline",
        textClassName: "text-white",
        hasLabelShadow: true,
    },
    highlight: {
        faceClassName: cn(RAISED_FACE_CLASS_NAME, "bg-sunny"),
        edgeClassName: "bg-outline",
        textClassName: "text-outline",
        hasLabelShadow: false,
    },
    outline: {
        faceClassName: cn(RAISED_FACE_CLASS_NAME, "bg-[#FFF8EC]"),
        edgeClassName: "bg-outline",
        textClassName: "text-outline",
        hasLabelShadow: false,
    },
    danger: {
        faceClassName: "border-[3px] border-red-300 bg-surface",
        edgeClassName: "bg-red-300",
        textClassName: "text-red-400",
        hasLabelShadow: false,
    },
};

/**
 * Main action button. The raised variants are outlined cartoon buttons
 * standing on a dark edge; the ghost variant is plain text.
 */
export const Button = ({
    children,
    onPress,
    variant = "default",
    className,
    style,
    isDisabled = false,
    testID,
}: IButtonProps) => {
    if (variant === "ghost") {
        return (
            <PressableScale
                onPress={onPress}
                isDisabled={isDisabled}
                className={cn(FACE_CLASS_NAME, "rounded-2xl active:bg-cream", isDisabled && "opacity-50", className)}
                style={style}
                testID={testID}
            >
                <Text className="font-rounded text-xl text-outline">{children}</Text>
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
            <Text
                className={cn("font-display text-[22px]", variantStyle.textClassName)}
                style={variantStyle.hasLabelShadow ? cartoonLabelShadow : undefined}
            >
                {children}
            </Text>
        </PressableDepth>
    );
};
