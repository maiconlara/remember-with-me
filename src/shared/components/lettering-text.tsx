import { useId } from "react";

import { type AccessibilityRole, type LayoutChangeEvent, View } from "react-native";

import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from "react-native-svg";

import { useFontScale, useGetGameScreenSize, useRememberedMeasure } from "@/shared/hooks";
import { LETTERING_RATIOS, cn, colors, getFittingLetteringFontSize, measureLetteringWidth } from "@/shared/utils";

import type { IGradientStop } from "./vertical-gradient";

export type TLetteringShade = "gold" | "cream" | "sand";

type TLetteringAlignment = "left" | "center" | "right";

interface IPaintedLetteringProps {
    text: string;
    fontSize: number;
    shade: TLetteringShade;
}

interface ILetteringTextProps {
    text: string;
    largestFontSize: number;
    maxFontScale: number;
    shade?: TLetteringShade;
    alignment?: TLetteringAlignment;
    accessibilityRole?: AccessibilityRole;
}

const LETTERING_FONT = "DynaPuff_700Bold";

/** Part of the screen width that a line can always count on. */
const SAFE_WIDTH_SCREEN_RATIO = 0.4;

const ALIGNMENT_CLASS_NAMES: Record<TLetteringAlignment, string> = {
    left: "items-start",
    center: "items-center",
    right: "items-end",
};

const SHADE_STOPS: Record<TLetteringShade, readonly IGradientStop[]> = {
    gold: [
        { offset: 0.38, color: "#FFFFFF" },
        { offset: 0.62, color: "#FFF0BD" },
        { offset: 0.92, color: "#FFD25A" },
    ],
    cream: [
        { offset: 0.45, color: "#FFFFFF" },
        { offset: 0.9, color: "#FFF3C9" },
    ],
    sand: [
        { offset: 0, color: "#FFE9A8" },
        { offset: 1, color: "#FFE9A8" },
    ],
};

const PaintedLettering = ({ text, fontSize, shade }: IPaintedLetteringProps) => {
    const gradientId = useId();

    const outlineWidth = fontSize * LETTERING_RATIOS.outline;
    const dropHeight = fontSize * LETTERING_RATIOS.drop;
    const lineHeight = fontSize * LETTERING_RATIOS.lineHeight;
    const width = Math.ceil(measureLetteringWidth(text, fontSize) + outlineWidth * 2);
    const height = Math.ceil(lineHeight + outlineWidth * 2 + dropHeight);
    const baseline = outlineWidth + fontSize * LETTERING_RATIOS.baseline;

    const letterProps = {
        x: outlineWidth * 2,
        fontFamily: LETTERING_FONT,
        fontSize,
        wordSpacing: fontSize * LETTERING_RATIOS.wordSpacing,
    } as const;
    const outlineProps = {
        fill: colors.outline,
        stroke: colors.outline,
        strokeWidth: outlineWidth * 2,
        strokeLinejoin: "round",
    } as const;

    return (
        <View style={{ width, height: lineHeight }}>
            <Svg
                width={width}
                height={height}
                style={{ position: "absolute", left: 0, top: -outlineWidth }}
                pointerEvents="none"
            >
                <Defs>
                    <LinearGradient
                        id={gradientId}
                        gradientUnits="userSpaceOnUse"
                        x1="0"
                        y1={outlineWidth}
                        x2="0"
                        y2={outlineWidth + lineHeight}
                    >
                        {SHADE_STOPS[shade].map(({ offset, color }) => (
                            <Stop key={offset} offset={offset} stopColor={color} />
                        ))}
                    </LinearGradient>
                </Defs>
                <SvgText {...letterProps} {...outlineProps} y={baseline + dropHeight}>
                    {text}
                </SvgText>
                <SvgText {...letterProps} {...outlineProps} y={baseline}>
                    {text}
                </SvgText>
                <SvgText {...letterProps} fill={`url(#${gradientId})`} y={baseline}>
                    {text}
                </SvgText>
            </Svg>
        </View>
    );
};

/**
 * One line of text painted like the logo of the game: thick dark outline, a
 * darker base and a shine that goes from white to gold. It fills the width of
 * its parent and shrinks the text when it would not fit. Meant for titles and
 * buttons; running text stays plain. A short line is painted at once, and a
 * long one that was never measured waits for the width of its parent.
 *
 * @param largestFontSize - Font size used when the text fits.
 * @param maxFontScale - How much the text size setting of the phone may enlarge it.
 * @param shade - Color of the letters: `gold` for titles, `cream` for buttons,
 *                `sand` for the small line under a title.
 * @param alignment - Side of the parent the text stays on, the middle by default.
 * @param accessibilityRole - What screen readers announce. Leave it out when
 *                            the parent already says the text.
 */
export const LetteringText = ({
    text,
    largestFontSize,
    maxFontScale,
    shade = "gold",
    alignment = "center",
    accessibilityRole,
}: ILetteringTextProps) => {
    const { width: screenWidth } = useGetGameScreenSize();
    const largestScaledFontSize = largestFontSize * useFontScale(maxFontScale);
    const { measure: availableWidth, storeMeasure: setAvailableWidth } = useRememberedMeasure(
        `lettering-${largestScaledFontSize}-${text}`,
    );

    const safeWidth = screenWidth * SAFE_WIDTH_SCREEN_RATIO;
    const isSureToFit = measureLetteringWidth(text, largestScaledFontSize) <= safeWidth;
    const paintedWidth = availableWidth ?? (isSureToFit ? safeWidth : null);

    const storeAvailableWidth = (event: LayoutChangeEvent) => setAvailableWidth(event.nativeEvent.layout.width);

    return (
        <View
            className={cn("justify-center self-stretch", ALIGNMENT_CLASS_NAMES[alignment])}
            style={{ minHeight: largestScaledFontSize * LETTERING_RATIOS.lineHeight }}
            onLayout={storeAvailableWidth}
            {...(accessibilityRole ? { accessible: true, accessibilityRole, accessibilityLabel: text } : null)}
        >
            {paintedWidth === null ? null : (
                <PaintedLettering
                    text={text}
                    fontSize={getFittingLetteringFontSize({
                        text,
                        availableWidth: paintedWidth,
                        largestFontSize: largestScaledFontSize,
                    })}
                    shade={shade}
                />
            )}
        </View>
    );
};
