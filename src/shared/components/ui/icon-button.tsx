import { View } from "react-native";

import type { LucideIcon } from "lucide-react-native";

import { cn, colors } from "@/shared/utils";

import { PressableDepth } from "../pressable-depth";

interface IIconButtonProps {
    icon: LucideIcon;
    onPress?: () => void;
    accessibilityLabel: string;
    size?: number;
    depth?: number;
    hasFilledIcon?: boolean;
    isDisabled?: boolean;
    testID?: string;
}

const DEFAULT_SIZE = 52;
const DEFAULT_DEPTH = 5;
const FILLED_ICON_SIZE_RATIO = 0.56;
const LINE_ICON_SIZE_RATIO = 0.5;
const FILLED_ICON_STROKE_WIDTH = 2.2;
const LINE_ICON_STROKE_WIDTH = 3.2;
const ICON_FILL_COLOR = "#FFF8EC";
const SHINE_SIZE_RATIO = 0.3;
const SHINE_HEIGHT_RATIO = 0.6;
const SHINE_OFFSET_RATIO = 0.14;

/**
 * Round cartoon button in the green of the logo, holding a single icon (back,
 * settings, leaving the game).
 *
 * @param hasFilledIcon - Paints the icon cream with a brown outline, for closed
 *                        shapes such as a gear or a door. Open shapes such as
 *                        arrows are drawn as cream lines instead.
 */
export const IconButton = ({
    icon: Icon,
    onPress,
    accessibilityLabel,
    size = DEFAULT_SIZE,
    depth = DEFAULT_DEPTH,
    hasFilledIcon = false,
    isDisabled = false,
    testID,
}: IIconButtonProps) => {
    const shineSize = Math.round(size * SHINE_SIZE_RATIO);
    const shineOffset = Math.round(size * SHINE_OFFSET_RATIO);

    return (
        <PressableDepth
            onPress={onPress}
            isDisabled={isDisabled}
            hasTapFeedback
            accessibilityLabel={accessibilityLabel}
            radius={size / 2}
            depth={depth}
            faceClassName="items-center justify-center border-[3px] border-outline bg-jade"
            faceStyle={{ width: size, height: size }}
            edgeClassName="border-[3px] border-outline bg-jade-deep"
            className={cn(isDisabled && "opacity-50")}
            testID={testID}
        >
            <View
                className="absolute rounded-full bg-white/35"
                style={{
                    top: shineOffset,
                    left: shineOffset,
                    width: shineSize,
                    height: Math.round(shineSize * SHINE_HEIGHT_RATIO),
                    transform: [{ rotate: "-30deg" }],
                }}
            />
            {hasFilledIcon ? (
                <Icon
                    size={Math.round(size * FILLED_ICON_SIZE_RATIO)}
                    color={colors.outline}
                    fill={ICON_FILL_COLOR}
                    strokeWidth={FILLED_ICON_STROKE_WIDTH}
                />
            ) : (
                <Icon
                    size={Math.round(size * LINE_ICON_SIZE_RATIO)}
                    color={ICON_FILL_COLOR}
                    strokeWidth={LINE_ICON_STROKE_WIDTH}
                />
            )}
        </PressableDepth>
    );
};
