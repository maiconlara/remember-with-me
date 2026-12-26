import { useState } from "react";

import { type LayoutChangeEvent, Text, View } from "react-native";

import { PressableDepth } from "@/shared/components";
import { BUTTON_DEPTH } from "@/shared/components/ui";
import { useFontScale } from "@/shared/hooks";
import { cn, getFittingFontSize, getWidestLine, splitTextInTwoLines } from "@/shared/utils";

import { GoogleLogo } from "./google-logo";

interface IGoogleSignInButtonProps {
    onPress: () => void;
    isLoading: boolean;
    testID?: string;
}

const MIN_BUTTON_HEIGHT = 64;
const BORDER_WIDTH = 3;
const SIDE_PADDING = 20;
const LABEL_VERTICAL_PADDING = 8;
const LOGO_SIZE = 28;
const LOGO_GAP = 12;
const LABEL_FONT_SIZE = 22;
const LABEL_LINE_HEIGHT_RATIO = 1.15;
const LABEL_MAX_FONT_SCALE = 1.35;
const MIN_ONE_LINE_LABEL_SIZE = 18;
const SIGN_IN_LABEL = "Continuar com o Google";
const SIGN_IN_LABEL_LINES = splitTextInTwoLines(SIGN_IN_LABEL, "display");

/**
 * Raised white button with the Google "G", in the cartoon style of the other
 * buttons. The label is one of the texts the Google branding guidelines allow.
 * When one line would make it too small to read, it wraps in two lines and
 * the button grows taller.
 */
export const GoogleSignInButton = ({ onPress, isLoading, testID }: IGoogleSignInButtonProps) => {
    const [buttonWidth, setButtonWidth] = useState<number | null>(null);
    const labelFontScale = useFontScale(LABEL_MAX_FONT_SCALE);

    const getLabelFontSize = (text: string) =>
        buttonWidth === null
            ? LABEL_FONT_SIZE
            : getFittingFontSize({
                  text,
                  font: "display",
                  availableWidth: buttonWidth - (BORDER_WIDTH + SIDE_PADDING) * 2 - LOGO_SIZE - LOGO_GAP,
                  largestFontSize: LABEL_FONT_SIZE,
                  fontScale: labelFontScale,
              });
    const oneLineLabelFontSize = getLabelFontSize(SIGN_IN_LABEL);
    const isTwoLineLabel = oneLineLabelFontSize * labelFontScale < MIN_ONE_LINE_LABEL_SIZE;
    const labelFontSize = isTwoLineLabel
        ? getLabelFontSize(getWidestLine(SIGN_IN_LABEL_LINES, "display"))
        : oneLineLabelFontSize;
    const labelLineHeight = Math.round(labelFontSize * LABEL_LINE_HEIGHT_RATIO);
    const buttonHeight = isTwoLineLabel
        ? Math.max(
              MIN_BUTTON_HEIGHT,
              Math.ceil(2 * labelLineHeight * labelFontScale) + (BORDER_WIDTH + LABEL_VERTICAL_PADDING) * 2,
          )
        : MIN_BUTTON_HEIGHT;
    const signInLabel = isTwoLineLabel ? SIGN_IN_LABEL_LINES.join("\n") : SIGN_IN_LABEL;

    const storeButtonWidth = (event: LayoutChangeEvent) => setButtonWidth(event.nativeEvent.layout.width);

    return (
        <View className={cn("w-full", isLoading && "opacity-50")} onLayout={storeButtonWidth}>
            <PressableDepth
                onPress={onPress}
                isDisabled={isLoading}
                hasTapFeedback
                accessibilityLabel={SIGN_IN_LABEL}
                radius={buttonHeight / 2}
                depth={BUTTON_DEPTH}
                faceClassName="flex-row items-center justify-center border-outline bg-white"
                faceStyle={{
                    height: buttonHeight,
                    borderWidth: BORDER_WIDTH,
                    paddingHorizontal: SIDE_PADDING,
                    gap: LOGO_GAP,
                }}
                edgeClassName="border-[3px] border-outline bg-[#D9D2C5]"
                testID={testID}
            >
                <GoogleLogo size={LOGO_SIZE} />
                <Text
                    className="shrink font-display text-outline"
                    style={{ fontSize: labelFontSize, lineHeight: labelLineHeight }}
                    numberOfLines={isTwoLineLabel ? 2 : 1}
                    maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}
                >
                    {isLoading ? "Entrando..." : signInLabel}
                </Text>
            </PressableDepth>
        </View>
    );
};
