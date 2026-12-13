import { ReactNode } from "react";

import { StyleProp, Text, View, ViewStyle } from "react-native";

import { type VariantProps, cva } from "class-variance-authority";

import { cn, colors } from "@/shared/utils";

import { PressableScale } from "../pressable-scale";

const buttonVariants = cva("h-16 w-full flex-row items-center justify-center gap-2.5 rounded-2xl px-6", {
    variants: {
        variant: {
            default: "bg-primary-500 active:bg-primary-600",
            outline: "border border-line bg-surface active:bg-cream",
            ghost: "bg-transparent active:bg-primary-50",
            danger: "bg-red-200 active:bg-red-200",
        },
        isDisabled: {
            true: "opacity-50",
            false: "",
        },
    },
    defaultVariants: {
        variant: "default",
        isDisabled: false,
    },
});

const buttonTextVariants = cva("font-semibold text-lg", {
    variants: {
        variant: {
            default: "text-white",
            outline: "text-ink",
            ghost: "text-accent",
            danger: "text-red-400",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});

const FOREGROUND_BY_VARIANT = {
    default: "#FFFFFF",
    outline: colors.ink.DEFAULT,
    ghost: colors.accent,
    danger: colors.red[400],
};

interface IButtonProps extends Omit<VariantProps<typeof buttonVariants>, "isDisabled"> {
    children: ReactNode;
    onPress?: () => void;
    className?: string;
    style?: StyleProp<ViewStyle>;
    isDisabled?: boolean;
    iconLeft?: TIcon;
    iconRight?: TIcon;
    testID?: string;
}

/**
 * Main action button. In the solid variant the right icon sits in its own
 * bubble against the edge, keeping the label centered.
 */
export const Button = ({
    children,
    onPress,
    variant,
    className,
    style,
    isDisabled = false,
    iconLeft,
    iconRight,
    testID,
}: IButtonProps) => {
    const resolvedVariant = variant ?? "default";
    const foreground = FOREGROUND_BY_VARIANT[resolvedVariant];
    const hasBubbleIcon = Boolean(iconRight) && resolvedVariant === "default";

    const { icon: IconLeft, size: iconLeftSize = 20, color: iconLeftColor = foreground } = iconLeft ?? {};
    const { icon: IconRight, size: iconRightSize = 18, color: iconRightColor = foreground } = iconRight ?? {};

    return (
        <PressableScale
            onPress={onPress}
            isDisabled={isDisabled}
            hasHaptic={resolvedVariant === "default"}
            className={cn(buttonVariants({ variant, isDisabled }), className)}
            style={style}
            testID={testID}
        >
            {IconLeft ? <IconLeft size={iconLeftSize} color={iconLeftColor} strokeWidth={2.2} /> : null}

            <Text className={buttonTextVariants({ variant })}>{children}</Text>

            {IconRight && hasBubbleIcon ? (
                <View className="absolute right-3 h-10 w-10 items-center justify-center rounded-full bg-white/15">
                    <IconRight size={iconRightSize} color={iconRightColor} strokeWidth={2.2} />
                </View>
            ) : IconRight ? (
                <IconRight size={iconRightSize} color={iconRightColor} strokeWidth={2.2} />
            ) : null}
        </PressableScale>
    );
};
