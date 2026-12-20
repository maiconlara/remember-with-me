import { useState } from "react";

import { type LayoutChangeEvent, type StyleProp, Text, View, type ViewStyle } from "react-native";

import { Check } from "lucide-react-native";

import { useFontScale } from "@/shared/hooks";
import { cartoonLabelShadow, cn, colors, getFittingFontSize } from "@/shared/utils";

import { PressableDepth } from "../pressable-depth";
import { PressableScale } from "../pressable-scale";

export type TButtonVariant = "default" | "outline" | "danger" | "ghost";

interface IButtonProps {
    children: string;
    onPress?: () => void;
    variant?: TButtonVariant;
    height?: number;
    badgeLabel?: string;
    className?: string;
    style?: StyleProp<ViewStyle>;
    isDisabled?: boolean;
    testID?: string;
}

interface IRaisedVariantStyle {
    faceClassName: string;
    edgeClassName: string;
    shineClassName: string;
    textClassName: string;
    hasLabelShadow: boolean;
}

export const BUTTON_DEPTH = 7;

const DEFAULT_HEIGHT = 64;
const LABEL_SIZE_RATIO = 0.4;
const LABEL_MAX_FONT_SCALE = 1.35;
const SHINE_SIDE_INSET_RATIO = 0.5;
const SHINE_HEIGHT_RATIO = 0.15;
const SHINE_TOP = 4;

const RAISED_VARIANT_STYLES: Record<Exclude<TButtonVariant, "ghost">, IRaisedVariantStyle> = {
    default: {
        faceClassName: "bg-jade",
        edgeClassName: "bg-jade-deep",
        shineClassName: "bg-white/30",
        textClassName: "text-white",
        hasLabelShadow: true,
    },
    outline: {
        faceClassName: "bg-[#FFF4DC]",
        edgeClassName: "bg-[#E0C08E]",
        shineClassName: "bg-white/80",
        textClassName: "text-outline",
        hasLabelShadow: false,
    },
    danger: {
        faceClassName: "bg-red-300",
        edgeClassName: "bg-red-500",
        shineClassName: "bg-white/30",
        textClassName: "text-white",
        hasLabelShadow: true,
    },
};

/**
 * Pill-shaped cartoon button used for every action in the game: green like
 * the logo by default, cream for the quiet choice, red for erasing data and
 * plain text for the ghost variant. Its height sets the size of the label,
 * which shrinks when a long label would not fit the width of the button,
 * counting the bigger letters the phone may be set to.
 *
 * @param badgeLabel - Optional cream badge on the top corner (such as "Feito hoje").
 */
export const Button = ({
    children,
    onPress,
    variant = "default",
    height = DEFAULT_HEIGHT,
    badgeLabel,
    className,
    style,
    isDisabled = false,
    testID,
}: IButtonProps) => {
    const [labelAreaWidth, setLabelAreaWidth] = useState<number | null>(null);
    const labelFontScale = useFontScale(LABEL_MAX_FONT_SCALE);

    const largestLabelFontSize = Math.round(height * LABEL_SIZE_RATIO);
    const labelFontSize =
        labelAreaWidth === null
            ? largestLabelFontSize
            : getFittingFontSize({
                  text: children,
                  font: "display",
                  availableWidth: labelAreaWidth,
                  largestFontSize: largestLabelFontSize,
                  fontScale: labelFontScale,
              });

    const storeLabelAreaWidth = (event: LayoutChangeEvent) => setLabelAreaWidth(event.nativeEvent.layout.width);

    if (variant === "ghost") {
        return (
            <PressableScale
                onPress={onPress}
                isDisabled={isDisabled}
                hasTapFeedback
                className={cn(
                    "w-full items-center justify-center rounded-full px-6 active:bg-cream",
                    isDisabled && "opacity-50",
                    className,
                )}
                style={[{ height }, style]}
                testID={testID}
            >
                <Text className="font-rounded text-xl text-outline">{children}</Text>
            </PressableScale>
        );
    }

    const variantStyle = RAISED_VARIANT_STYLES[variant];
    const shineSideInset = Math.round(height * SHINE_SIDE_INSET_RATIO);

    return (
        <View className={cn("w-full", isDisabled && "opacity-50", className)} style={style}>
            <PressableDepth
                onPress={onPress}
                isDisabled={isDisabled}
                hasTapFeedback
                accessibilityLabel={badgeLabel ? `${children}, ${badgeLabel}` : children}
                radius={height / 2}
                depth={BUTTON_DEPTH}
                faceClassName={cn(
                    "items-center justify-center border-[3px] border-outline px-5",
                    variantStyle.faceClassName,
                )}
                faceStyle={{ height }}
                edgeClassName={cn("border-[3px] border-outline", variantStyle.edgeClassName)}
                testID={testID}
            >
                <View
                    className={cn("absolute rounded-full", variantStyle.shineClassName)}
                    style={{
                        left: shineSideInset,
                        right: shineSideInset,
                        top: SHINE_TOP,
                        height: Math.round(height * SHINE_HEIGHT_RATIO),
                    }}
                />
                <View className="items-center self-stretch" onLayout={storeLabelAreaWidth}>
                    <Text
                        className={cn("font-display", variantStyle.textClassName)}
                        style={[{ fontSize: labelFontSize }, variantStyle.hasLabelShadow ? cartoonLabelShadow : null]}
                        numberOfLines={1}
                        maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}
                    >
                        {children}
                    </Text>
                </View>
            </PressableDepth>

            {badgeLabel ? (
                <View
                    pointerEvents="none"
                    className="absolute -right-1 -top-3 flex-row items-center gap-1 rounded-full border-[3px] border-outline bg-[#FFF4DC] py-1 pl-2 pr-3"
                >
                    <Check size={16} color={colors.green[400]} strokeWidth={3.2} />
                    <Text className="font-rounded text-[15px] text-outline">{badgeLabel}</Text>
                </View>
            ) : null}
        </View>
    );
};
