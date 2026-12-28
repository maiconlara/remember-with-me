import type { Ref } from "react";

import { type HostInstance, Text, View } from "react-native";

import type { TArtName } from "@/shared/art";
import { ArtPicture } from "@/shared/components";
import { cn } from "@/shared/utils";

interface IAmountChipProps {
    icon: TArtName;
    amount: string;
    label: string;
    isHighlighted?: boolean;
    iconRef?: Ref<HostInstance>;
}

const ICON_SIZE = 34;
const TEXT_MAX_FONT_SCALE = 1.25;

/**
 * Outlined chip with the picture of a reward, an amount and what it counts,
 * such as "+16" over "amendoins".
 *
 * @param isHighlighted - Turns the chip yellow for something special.
 * @param iconRef - Gives the place of the picture on the screen.
 */
export const AmountChip = ({ icon, amount, label, isHighlighted = false, iconRef }: IAmountChipProps) => (
    <View
        className={cn(
            "flex-row items-center gap-1.5 rounded-[18px] border-[3px] border-outline py-1 pl-1.5 pr-2.5",
            isHighlighted ? "bg-sunny" : "bg-[#FFF4DC]",
        )}
    >
        <View ref={iconRef} collapsable={false}>
            <ArtPicture artName={icon} size={ICON_SIZE} />
        </View>
        <View className="shrink">
            <Text
                className="font-display text-[22px] leading-[26px] text-outline"
                maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                numberOfLines={1}
            >
                {amount}
            </Text>
            <Text
                className="font-semibold text-base leading-5 text-outline"
                maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                numberOfLines={1}
            >
                {label}
            </Text>
        </View>
    </View>
);
