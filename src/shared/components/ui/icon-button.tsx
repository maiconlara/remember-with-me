import { Text, View } from "react-native";

import type { LucideIcon } from "lucide-react-native";

import { cn, colors } from "@/shared/utils";

import { PressableDepth } from "../pressable-depth";

type TIconButtonTone = "jade" | "red" | "cream";

interface IIconButtonProps {
    icon: LucideIcon | string;
    onPress?: () => void;
    accessibilityLabel: string;
    tone?: TIconButtonTone;
    size?: number;
    depth?: number;
    isDisabled?: boolean;
    testID?: string;
}

export const ICON_BUTTON_SIZE = 52;

const DEFAULT_DEPTH = 5;
const ICON_SIZE_RATIO = 0.5;
const ICON_STROKE_WIDTH = 3.2;
const SYMBOL_SIZE_RATIO = 0.54;
const SHINE_SIZE_RATIO = 0.3;
const SHINE_HEIGHT_RATIO = 0.6;
const SHINE_OFFSET_RATIO = 0.14;

const FACE_CLASS_NAMES: Record<TIconButtonTone, string> = {
    jade: "bg-jade",
    red: "bg-red-300",
    cream: "bg-[#FFF4DC]",
};

const EDGE_CLASS_NAMES: Record<TIconButtonTone, string> = {
    jade: "bg-jade-deep",
    red: "bg-red-500",
    cream: "bg-[#E0C08E]",
};

const ICON_COLORS: Record<TIconButtonTone, string> = {
    jade: "#FFF8EC",
    red: "#FFF8EC",
    cream: colors.outline,
};

/**
 * Round cartoon button holding a single icon, such as the arrow that goes back.
 *
 * @param icon - A line icon, or a character written with the font of the game,
 *               such as the question mark that opens the help.
 * @param tone - The green of the logo, cream for the help, or the red kept for
 *               closing a window.
 */
export const IconButton = ({
    icon,
    onPress,
    accessibilityLabel,
    tone = "jade",
    size = ICON_BUTTON_SIZE,
    depth = DEFAULT_DEPTH,
    isDisabled = false,
    testID,
}: IIconButtonProps) => {
    const shineSize = Math.round(size * SHINE_SIZE_RATIO);
    const shineOffset = Math.round(size * SHINE_OFFSET_RATIO);

    const renderIcon = () => {
        if (typeof icon === "string") {
            return (
                <Text
                    className="font-display text-outline"
                    style={{ fontSize: Math.round(size * SYMBOL_SIZE_RATIO) }}
                    allowFontScaling={false}
                >
                    {icon}
                </Text>
            );
        }

        const Icon = icon;
        return (
            <Icon size={Math.round(size * ICON_SIZE_RATIO)} color={ICON_COLORS[tone]} strokeWidth={ICON_STROKE_WIDTH} />
        );
    };

    return (
        <PressableDepth
            onPress={onPress}
            isDisabled={isDisabled}
            hasTapFeedback
            accessibilityLabel={accessibilityLabel}
            radius={size / 2}
            depth={depth}
            faceClassName={cn("items-center justify-center border-[3px] border-outline", FACE_CLASS_NAMES[tone])}
            faceStyle={{ width: size, height: size }}
            edgeClassName={cn("border-[3px] border-outline", EDGE_CLASS_NAMES[tone])}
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
            {renderIcon()}
        </PressableDepth>
    );
};
