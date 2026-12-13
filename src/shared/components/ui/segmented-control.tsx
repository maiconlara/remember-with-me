import { Text, View } from "react-native";

import { cn } from "@/shared/utils";

import { PressableScale } from "../pressable-scale";

export interface ISegmentedOption<TValue extends string> {
    value: TValue;
    label: string;
}

interface ISegmentedControlProps<TValue extends string> {
    options: ISegmentedOption<TValue>[];
    value: TValue;
    onChange: (value: TValue) => void;
    className?: string;
}

export const SegmentedControl = <TValue extends string>({
    options,
    value,
    onChange,
    className,
}: ISegmentedControlProps<TValue>) => (
    <View className={cn("flex-row gap-1 rounded-full bg-cream p-1", className)}>
        {options.map((option) => {
            const isActive = option.value === value;

            return (
                <PressableScale
                    key={option.value}
                    onPress={() => onChange(option.value)}
                    scaleTo={0.96}
                    className={cn("h-11 flex-1 items-center justify-center rounded-full", isActive && "bg-surface")}
                >
                    <Text className={cn("text-[15px]", isActive ? "font-bold text-ink" : "font-medium text-ink-soft")}>
                        {option.label}
                    </Text>
                </PressableScale>
            );
        })}
    </View>
);
