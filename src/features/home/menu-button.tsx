import { Text, View } from "react-native";

import { Check } from "lucide-react-native";

import { PressableDepth } from "@/shared/components";
import { cartoonLabelShadow, colors } from "@/shared/utils";

export type TMenuButtonColor = "brick" | "leaf" | "sky";

interface IMenuButtonProps {
    label: string;
    color: TMenuButtonColor;
    onPress: () => void;
    badgeLabel?: string;
    testID?: string;
}

const BUTTON_RADIUS = 28;

export const MENU_BUTTON_HEIGHT = 76;
export const MENU_BUTTON_DEPTH = 7;

const FACE_COLOR_CLASSES: Record<TMenuButtonColor, string> = {
    brick: "bg-brick",
    leaf: "bg-leaf",
    sky: "bg-sky",
};

/**
 * Big outlined cartoon button of the title screen, with an optional cream
 * badge on its corner (such as "Feito hoje").
 */
export const MenuButton = ({ label, color, onPress, badgeLabel, testID }: IMenuButtonProps) => (
    <View>
        <PressableDepth
            onPress={onPress}
            hasHaptic
            accessibilityLabel={badgeLabel ? `${label}, ${badgeLabel}` : label}
            radius={BUTTON_RADIUS}
            depth={MENU_BUTTON_DEPTH}
            faceClassName={`items-center justify-center border-[3px] border-outline ${FACE_COLOR_CLASSES[color]}`}
            faceStyle={{ height: MENU_BUTTON_HEIGHT }}
            edgeClassName="bg-outline"
            testID={testID}
        >
            <View className="absolute left-4 right-4 top-1.5 h-3 rounded-full bg-white/25" />
            <Text className="font-display text-[32px] text-white" style={cartoonLabelShadow}>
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
