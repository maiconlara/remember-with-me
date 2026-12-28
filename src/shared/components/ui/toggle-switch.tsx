import { View } from "react-native";

import { cn } from "@/shared/utils";

interface IToggleSwitchProps {
    isOn: boolean;
}

/**
 * On and off switch drawn in the cartoon style of the game: green with the
 * knob on the right when on, beige with the knob on the left when off. It
 * only shows the state, so the pressable around it handles the touch and
 * tells screen readers it is a switch.
 */
export const ToggleSwitch = ({ isOn }: IToggleSwitchProps) => (
    <View
        className={cn(
            "h-[38px] w-[66px] justify-center rounded-full border-[3px] border-outline px-[3px]",
            isOn ? "items-end bg-leaf" : "items-start bg-[#EAD7B7]",
        )}
    >
        <View className="h-[26px] w-[26px] rounded-full border-[3px] border-outline bg-white" />
    </View>
);
