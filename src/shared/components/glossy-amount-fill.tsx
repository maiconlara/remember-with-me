import { View } from "react-native";

import Animated from "react-native-reanimated";

import { GlossyFill } from "./glossy-fill";

interface IGlossyAmountFillProps {
    fullWidth: number;
    filledRatio: number;
    fillMs: number;
    widthAlwaysFilled?: number;
}

/**
 * Glossy liquid that shows an amount and slides to a new one when it changes.
 * An empty bar shows no liquid at all.
 *
 * @param filledRatio - How much of the bar is full, from 0 to 1.
 * @param fillMs - How long it takes to move to a new amount.
 * @param widthAlwaysFilled - Part of `fullWidth`, at the start of the bar, that
 *                            stays behind a picture and does not count.
 */
export const GlossyAmountFill = ({ fullWidth, filledRatio, fillMs, widthAlwaysFilled = 0 }: IGlossyAmountFillProps) => {
    const shownRatio = Math.min(Math.max(filledRatio, 0), 1);
    const emptyWidth = (fullWidth - widthAlwaysFilled) * (1 - shownRatio);

    return (
        <View className="absolute inset-0" style={{ opacity: shownRatio > 0 ? 1 : 0 }}>
            <GlossyFill
                fullWidth={fullWidth}
                renderSlide={(content, direction) => (
                    <Animated.View
                        style={{
                            width: fullWidth,
                            height: "100%",
                            transform: [{ translateX: direction * emptyWidth }],
                            transitionProperty: "transform",
                            transitionDuration: fillMs,
                            transitionTimingFunction: "ease-out",
                        }}
                    >
                        {content}
                    </Animated.View>
                )}
            />
        </View>
    );
};
