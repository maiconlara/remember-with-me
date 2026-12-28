import { type ReactNode, useState } from "react";

import { type LayoutChangeEvent, View } from "react-native";

import { GlossyAmountFill } from "./glossy-amount-fill";

interface IStripedMeterProps {
    height: number;
    renderFill: (trackWidth: number) => ReactNode;
}

interface IRatioMeterProps {
    height: number;
    filledRatio: number;
}

const FILL_MS = 600;

/**
 * Outlined bar that fills with the same shiny green of the experience bar.
 *
 * @param renderFill - Draws the green fill, once the width of the bar is known.
 */
export const StripedMeter = ({ height, renderFill }: IStripedMeterProps) => {
    const [trackWidth, setTrackWidth] = useState<number | null>(null);

    const storeTrackWidth = (event: LayoutChangeEvent) => setTrackWidth(event.nativeEvent.layout.width);

    return (
        <View
            className="w-full overflow-hidden rounded-full border-[3px] border-outline bg-[#EADBC0]"
            style={{ height }}
        >
            <View className="flex-1" onLayout={storeTrackWidth}>
                {trackWidth === null ? null : renderFill(trackWidth)}
            </View>
        </View>
    );
};

/**
 * Striped meter that shows an amount and slides to a new one when it changes.
 *
 * @param filledRatio - How much of it is full, from 0 to 1.
 */
export const RatioMeter = ({ height, filledRatio }: IRatioMeterProps) => (
    <StripedMeter
        height={height}
        renderFill={(trackWidth) => (
            <GlossyAmountFill fullWidth={trackWidth} filledRatio={filledRatio} fillMs={FILL_MS} />
        )}
    />
);
