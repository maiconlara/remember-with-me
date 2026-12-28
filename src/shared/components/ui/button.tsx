import { useState } from "react";

import { type LayoutChangeEvent, type StyleProp, Text, View, type ViewStyle } from "react-native";

import { useFontScale } from "@/shared/hooks";
import { cn, getFittingFontSize } from "@/shared/utils";

import { LetteringText } from "../lettering-text";
import { PressableDepth } from "../pressable-depth";
import { type IGradientStop, VerticalGradient } from "../vertical-gradient";

export type TButtonVariant = "default" | "special" | "outline";

interface IButtonProps {
    children: string;
    onPress?: () => void;
    variant?: TButtonVariant;
    height?: number;
    detail?: string;
    canWrapLabel?: boolean;
    className?: string;
    style?: StyleProp<ViewStyle>;
    isDisabled?: boolean;
    testID?: string;
}

interface IRaisedVariantStyle {
    faceClassName: string;
    edgeClassName: string;
    shineClassName: string;
    faceStops?: readonly IGradientStop[];
}

export const BUTTON_DEPTH = 7;

const DEFAULT_HEIGHT = 64;
const LABEL_SIZE_RATIO = 0.4;
const LABEL_SIZE_RATIO_WITH_DETAIL = 0.36;
const WRAPPED_LABEL_SIZE_RATIO = 0.33;
const WRAPPED_LABEL_LINE_HEIGHT_RATIO = 1.05;
const WRAPPED_LABEL_MAX_FONT_SCALE = 1.2;
const DETAIL_FONT_SIZE = 16;
const DETAIL_MAX_FONT_SCALE = 1.15;
const LABEL_MAX_FONT_SCALE = 1.35;
const SHINE_SIDE_INSET_RATIO = 0.5;
const SHINE_HEIGHT_RATIO = 0.15;
const SHINE_TOP = 4;

const RAISED_VARIANT_STYLES: Record<TButtonVariant, IRaisedVariantStyle> = {
    default: {
        faceClassName: "bg-jade",
        edgeClassName: "bg-jade-deep",
        shineClassName: "bg-white/30",
    },
    special: {
        faceClassName: "bg-[#FBB034]",
        edgeClassName: "bg-[#B75F26]",
        shineClassName: "bg-white/40",
        faceStops: [
            { offset: 0, color: "#FFD75E" },
            { offset: 0.45, color: "#FBB034" },
            { offset: 1, color: "#F08A1C" },
        ],
    },
    outline: {
        faceClassName: "bg-[#FFF4DC]",
        edgeClassName: "bg-[#E0C08E]",
        shineClassName: "bg-white/80",
        faceStops: [
            { offset: 0, color: "#FFFBF0" },
            { offset: 1, color: "#FFF0D0" },
        ],
    },
};

interface IButtonLabelProps {
    label: string;
    isPlain: boolean;
    canWrap: boolean;
    largestFontSize: number;
}

const getLongestWord = (label: string): string =>
    label.split(" ").reduce((longestWord, word) => (word.length > longestWord.length ? word : longestWord), "");

const ButtonLabel = ({ label, isPlain, canWrap, largestFontSize }: IButtonLabelProps) => {
    const [labelAreaWidth, setLabelAreaWidth] = useState<number | null>(null);
    const maxFontScale = canWrap ? WRAPPED_LABEL_MAX_FONT_SCALE : LABEL_MAX_FONT_SCALE;
    const labelFontScale = useFontScale(maxFontScale);

    if (!isPlain) {
        return (
            <LetteringText
                text={label}
                largestFontSize={largestFontSize}
                maxFontScale={LABEL_MAX_FONT_SCALE}
                shade="cream"
            />
        );
    }

    const labelFontSize =
        labelAreaWidth === null
            ? largestFontSize
            : getFittingFontSize({
                  text: canWrap ? getLongestWord(label) : label,
                  font: "display",
                  availableWidth: labelAreaWidth,
                  largestFontSize,
                  fontScale: labelFontScale,
              });

    const storeLabelAreaWidth = (event: LayoutChangeEvent) => setLabelAreaWidth(event.nativeEvent.layout.width);

    return (
        <View className="items-center self-stretch" onLayout={storeLabelAreaWidth}>
            <Text
                className="text-center font-display text-outline"
                style={{
                    fontSize: labelFontSize,
                    lineHeight: canWrap ? labelFontSize * WRAPPED_LABEL_LINE_HEIGHT_RATIO : undefined,
                }}
                numberOfLines={canWrap ? 2 : 1}
                maxFontSizeMultiplier={maxFontScale}
            >
                {label}
            </Text>
        </View>
    );
};

/**
 * Pill-shaped cartoon button used for every action in the game: green like
 * the logo by default, golden only for the daily training and its prize, and
 * cream for the quiet choice. Its height sets the size of the label, which
 * shrinks when a long label would not fit the width of the button, counting the
 * bigger letters the phone may be set to.
 *
 * @param detail - Optional small line under the label, such as the time left.
 * @param canWrapLabel - Lets the label of a cream button take two lines, for a
 *             long one in a narrow place.
 */
export const Button = ({
    children,
    onPress,
    variant = "default",
    height = DEFAULT_HEIGHT,
    detail,
    canWrapLabel = false,
    className,
    style,
    isDisabled = false,
    testID,
}: IButtonProps) => {
    const variantStyle = RAISED_VARIANT_STYLES[variant];
    const labelSizeRatio = detail ? LABEL_SIZE_RATIO_WITH_DETAIL : LABEL_SIZE_RATIO;
    const shineSideInset = Math.round(height * SHINE_SIDE_INSET_RATIO);

    return (
        <View className={cn("w-full", isDisabled && "opacity-50", className)} style={style}>
            <PressableDepth
                onPress={onPress}
                isDisabled={isDisabled}
                hasTapFeedback
                accessibilityLabel={detail ? `${children}, ${detail}` : children}
                radius={height / 2}
                depth={BUTTON_DEPTH}
                faceClassName={cn(
                    "items-center justify-center overflow-hidden border-[3px] border-outline px-5",
                    variantStyle.faceClassName,
                )}
                faceStyle={{ height }}
                edgeClassName={cn("border-[3px] border-outline", variantStyle.edgeClassName)}
                testID={testID}
            >
                {variantStyle.faceStops ? <VerticalGradient stops={variantStyle.faceStops} /> : null}
                <View
                    className={cn("absolute rounded-full", variantStyle.shineClassName)}
                    style={{
                        left: shineSideInset,
                        right: shineSideInset,
                        top: SHINE_TOP,
                        height: Math.round(height * SHINE_HEIGHT_RATIO),
                    }}
                />
                <ButtonLabel
                    label={children}
                    isPlain={variant === "outline"}
                    canWrap={canWrapLabel}
                    largestFontSize={Math.round(height * (canWrapLabel ? WRAPPED_LABEL_SIZE_RATIO : labelSizeRatio))}
                />
                {detail ? (
                    <LetteringText
                        text={detail}
                        largestFontSize={DETAIL_FONT_SIZE}
                        maxFontScale={DETAIL_MAX_FONT_SCALE}
                        shade="cream"
                    />
                ) : null}
            </PressableDepth>
        </View>
    );
};
