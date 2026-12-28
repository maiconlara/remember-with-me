import { Text, View } from "react-native";

import Svg, { Path } from "react-native-svg";

import { BundledImage, type IGradientStop, VerticalGradient } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { cn, colors, getFittingFontSize } from "@/shared/utils";

import { CREAM_FACE_STOPS } from "../shared/answer-gradients";
import { FACE_BACKDROP_COLOR } from "./face-photos";
import { PORTRAIT_HOOK_HEIGHT, PORTRAIT_PLATE_HEIGHT, PORTRAIT_PLATE_OVERLAP } from "./portrait-measures";

interface IHangingPortraitProps {
    photo: number;
    width: number;
    plateText: string;
    plateWidthRatio: number;
    largestPlateFontSize: number;
    isPlateRight?: boolean;
}

const HOOK_WIDTH = 46;
const OUTLINE_WIDTH = 3;
const WOOD_WIDTH = 8;
const FRAME_RADIUS = 10;
const PHOTO_RADIUS = 4;
const SHADOW_SHIFT = { x: 4, y: 6 };
const PLATE_SIDE_PADDING = 6;
const PLATE_MAX_FONT_SCALE = 1.15;

const FRAME_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#D98B45" },
    { offset: 0.55, color: "#A5521A" },
    { offset: 1, color: "#7D3A0C" },
];

/**
 * Photo in a wooden frame hanging on the wall, with a plate for the name at the
 * bottom. A long name gets a little smaller instead of being cut.
 *
 * @param plateText - Name of the person, or a question mark while it is asked.
 * @param isPlateRight - Paints the plate green, once the name was remembered.
 */
export const HangingPortrait = ({
    photo,
    width,
    plateText,
    plateWidthRatio,
    largestPlateFontSize,
    isPlateRight = false,
}: IHangingPortraitProps) => {
    const plateFontScale = useFontScale(PLATE_MAX_FONT_SCALE);
    const plateWidth = Math.round(width * plateWidthRatio);
    const plateFontSize = getFittingFontSize({
        text: plateText,
        font: "display",
        availableWidth: plateWidth - (OUTLINE_WIDTH + PLATE_SIDE_PADDING) * 2,
        largestFontSize: largestPlateFontSize,
        fontScale: plateFontScale,
    });

    return (
        <View className="items-center" style={{ width }}>
            <Svg width={HOOK_WIDTH} height={PORTRAIT_HOOK_HEIGHT}>
                <Path
                    d={`M2 ${PORTRAIT_HOOK_HEIGHT}L${HOOK_WIDTH / 2} 2L${HOOK_WIDTH - 2} ${PORTRAIT_HOOK_HEIGHT}`}
                    fill="none"
                    stroke="#5B3A22"
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                />
            </Svg>

            <View style={{ width, height: width }}>
                <View
                    className="absolute bg-[#14283C]/30"
                    style={{
                        left: SHADOW_SHIFT.x,
                        right: -SHADOW_SHIFT.x,
                        top: SHADOW_SHIFT.y,
                        bottom: -SHADOW_SHIFT.y,
                        borderRadius: FRAME_RADIUS,
                    }}
                />
                <View
                    className="flex-1 overflow-hidden border-outline"
                    style={{ borderWidth: OUTLINE_WIDTH, borderRadius: FRAME_RADIUS, padding: WOOD_WIDTH }}
                >
                    <VerticalGradient stops={FRAME_STOPS} />
                    <View
                        className="absolute inset-0 border-2 border-[#FFD682]/65"
                        style={{ borderRadius: FRAME_RADIUS - OUTLINE_WIDTH }}
                    />
                    <View
                        className="flex-1 overflow-hidden border-outline"
                        style={{
                            borderWidth: OUTLINE_WIDTH,
                            borderRadius: PHOTO_RADIUS,
                            backgroundColor: FACE_BACKDROP_COLOR,
                        }}
                    >
                        <BundledImage source={photo} contentFit="cover" style={{ flex: 1 }} accessible={false} />
                    </View>
                </View>
            </View>

            <View
                style={{ width: plateWidth, height: PORTRAIT_PLATE_HEIGHT, marginTop: -PORTRAIT_PLATE_OVERLAP }}
                className={cn(
                    "items-center justify-center overflow-hidden rounded-[10px] border-[3px] border-outline",
                    isPlateRight && "bg-[#CFEBC6]",
                )}
            >
                {isPlateRight ? null : <VerticalGradient stops={CREAM_FACE_STOPS} />}
                <Text
                    className="font-display"
                    style={{ fontSize: plateFontSize, color: colors.outline }}
                    numberOfLines={1}
                    maxFontSizeMultiplier={PLATE_MAX_FONT_SCALE}
                >
                    {plateText}
                </Text>
            </View>
        </View>
    );
};
