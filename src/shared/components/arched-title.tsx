import { useId, useState } from "react";

import { type LayoutChangeEvent, View } from "react-native";

import Animated, { type CSSAnimationKeyframes, useReducedMotion } from "react-native-reanimated";
import Svg, { Defs, G, LinearGradient, Stop, Text as SvgText } from "react-native-svg";

import { LETTERING_RATIOS, colors, getFittingLetteringFontSize, measureTextWidth } from "@/shared/utils";

interface IArchedTitleProps {
    title: string;
    largestFontSize: number;
}

interface IPaintedArchProps {
    title: string;
    fontSize: number;
}

interface IArchedLetter {
    character: string;
    centerX: number;
    dropFromTop: number;
    tiltDegrees: number;
}

const LETTERING_FONT = "DynaPuff_700Bold";
const RADIUS_PER_WIDTH = 3;
const OUTLINE_RATIO = 0.15;
const DROP_RATIO = 0.1;

const POP_IN: CSSAnimationKeyframes = {
    "0%": { opacity: 0, transform: [{ scale: 0.5 }] },
    "70%": { opacity: 1, transform: [{ scale: 1.08 }] },
    "100%": { opacity: 1, transform: [{ scale: 1 }] },
};

/**
 * Places each letter on a wide arch, highest in the middle.
 *
 * @returns The letters with their place counted from the middle of the title.
 */
const placeLettersOnArch = (title: string, fontSize: number): IArchedLetter[] => {
    const letterWidths = [...title].map(
        (character) =>
            measureTextWidth(character, "display", fontSize) +
            (character === " " ? fontSize * LETTERING_RATIOS.wordSpacing : 0),
    );
    const titleWidth = letterWidths.reduce((total, letterWidth) => total + letterWidth, 0);
    const radius = titleWidth * RADIUS_PER_WIDTH;
    let distanceFromStart = 0;

    return [...title].map((character, index) => {
        const angle = (distanceFromStart + letterWidths[index] / 2 - titleWidth / 2) / radius;
        distanceFromStart += letterWidths[index];

        return {
            character,
            centerX: radius * Math.sin(angle),
            dropFromTop: radius * (1 - Math.cos(angle)),
            tiltDegrees: (angle * 180) / Math.PI,
        };
    });
};

const PaintedArch = ({ title, fontSize }: IPaintedArchProps) => {
    const gradientId = useId();
    const letters = placeLettersOnArch(title, fontSize);

    const outlineWidth = fontSize * OUTLINE_RATIO;
    const dropHeight = fontSize * DROP_RATIO;
    const lowestLetterDrop = Math.max(...letters.map(({ dropFromTop }) => dropFromTop));
    const halfWidth = Math.max(...letters.map(({ centerX }) => Math.abs(centerX))) + fontSize;
    const baseline = outlineWidth + fontSize * LETTERING_RATIOS.baseline;
    const height = fontSize * LETTERING_RATIOS.lineHeight + outlineWidth * 2 + dropHeight + lowestLetterDrop;

    const paintLetters = (lowering: number, isOutline: boolean) =>
        letters.map(({ character, centerX, dropFromTop, tiltDegrees }, index) =>
            character === " " ? null : (
                <G
                    key={index}
                    transform={`translate(${halfWidth + centerX} ${baseline + dropFromTop + lowering}) rotate(${tiltDegrees})`}
                >
                    <SvgText
                        x={0}
                        y={0}
                        textAnchor="middle"
                        fontFamily={LETTERING_FONT}
                        fontSize={fontSize}
                        fill={isOutline ? colors.outline : `url(#${gradientId})`}
                        stroke={isOutline ? colors.outline : "none"}
                        strokeWidth={isOutline ? outlineWidth * 2 : 0}
                        strokeLinejoin="round"
                    >
                        {character}
                    </SvgText>
                </G>
            ),
        );

    return (
        <Svg width={halfWidth * 2} height={height} pointerEvents="none">
            <Defs>
                <LinearGradient
                    id={gradientId}
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1={-fontSize * 0.8}
                    x2="0"
                    y2={fontSize * 0.12}
                >
                    <Stop offset={0} stopColor="#FFF6C9" />
                    <Stop offset={0.45} stopColor="#FFD84F" />
                    <Stop offset={1} stopColor="#F59A1E" />
                </LinearGradient>
            </Defs>
            {paintLetters(dropHeight, true)}
            {paintLetters(0, true)}
            {paintLetters(0, false)}
        </Svg>
    );
};

/**
 * Big golden title bent in an arch, for the moments of celebration. It fills
 * the width of its parent and shrinks when the title would not fit.
 */
export const ArchedTitle = ({ title, largestFontSize }: IArchedTitleProps) => {
    const [availableWidth, setAvailableWidth] = useState<number | null>(null);
    const isMotionReduced = useReducedMotion();

    const storeAvailableWidth = (event: LayoutChangeEvent) => setAvailableWidth(event.nativeEvent.layout.width);

    return (
        <View
            className="items-center self-stretch"
            style={{ minHeight: largestFontSize * LETTERING_RATIOS.lineHeight }}
            onLayout={storeAvailableWidth}
            accessible
            accessibilityRole="header"
            accessibilityLabel={title}
        >
            {availableWidth === null ? null : (
                <Animated.View
                    style={
                        isMotionReduced
                            ? null
                            : { animationName: POP_IN, animationDuration: "420ms", animationTimingFunction: "ease-out" }
                    }
                >
                    <PaintedArch
                        title={title}
                        fontSize={getFittingLetteringFontSize({ text: title, availableWidth, largestFontSize })}
                    />
                </Animated.View>
            )}
        </View>
    );
};
