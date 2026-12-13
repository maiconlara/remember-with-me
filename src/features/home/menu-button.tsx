import { Text, View } from "react-native";

import { Check } from "lucide-react-native";

import { PressableDepth } from "@/shared/components";
import { cartoonLabelShadow, cn, colors } from "@/shared/utils";

import { MENU_BUTTON_DEPTH } from "./title-scene-layout";

export type TMenuButtonColor = "brick" | "leaf" | "sky" | "cream";

interface IMenuButtonProps {
    label: string;
    color: TMenuButtonColor;
    height: number;
    onPress: () => void;
    badgeLabel?: string;
    testID?: string;
}

const BUTTON_RADIUS = 28;
const LABEL_SIZE_RATIO = 0.42;

const FACE_COLOR_CLASSES: Record<TMenuButtonColor, string> = {
    brick: "bg-brick",
    leaf: "bg-leaf",
    sky: "bg-sky",
    cream: "bg-[#FFF4DC]",
};

/**
 * Big outlined cartoon button of the title screen, with an optional cream
 * badge on its corner (such as "Feito hoje"). The cream color is the quiet
 * one, used for leaving the game.
 */
export const MenuButton = ({ label, color, height, onPress, badgeLabel, testID }: IMenuButtonProps) => {
    const isQuiet = color === "cream";

    return (
        <View>
            <PressableDepth
                onPress={onPress}
                hasHaptic
                accessibilityLabel={badgeLabel ? `${label}, ${badgeLabel}` : label}
                radius={BUTTON_RADIUS}
                depth={MENU_BUTTON_DEPTH}
                faceClassName={`items-center justify-center border-[3px] border-outline ${FACE_COLOR_CLASSES[color]}`}
                faceStyle={{ height }}
                edgeClassName="bg-outline"
                testID={testID}
            >
                <View
                    className={cn(
                        "absolute left-4 right-4 top-1.5 h-3 rounded-full",
                        isQuiet ? "bg-white/70" : "bg-white/25",
                    )}
                />
                <Text
                    className={cn("font-display", isQuiet ? "text-outline" : "text-white")}
                    style={[{ fontSize: Math.round(height * LABEL_SIZE_RATIO) }, isQuiet ? null : cartoonLabelShadow]}
                >
                    {label}
                </Text>
            </PressableDepth>

            {badgeLabel ? (
                <View
                    pointerEvents="none"
                    className="absolute -right-2 -top-3 flex-row items-center gap-1 rounded-full border-[3px] border-outline bg-[#FFF4DC] py-1 pl-2 pr-3"
                >
                    <Check size={16} color={colors.green[400]} strokeWidth={3.2} />
                    <Text className="font-rounded text-[15px] text-outline">{badgeLabel}</Text>
                </View>
            ) : null}
        </View>
    );
};
