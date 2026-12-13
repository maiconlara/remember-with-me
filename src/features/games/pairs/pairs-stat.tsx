import { Text, View } from "react-native";

import { cn, shadows } from "@/shared/utils";

interface IPairsStatProps {
    label: string;
    value: string;
    isOverLimit?: boolean;
}

export const PairsStat = ({ label, value, isOverLimit = false }: IPairsStatProps) => (
    <View className="flex-1 gap-0.5 rounded-2xl bg-surface px-4 py-3" style={shadows.card}>
        <Text className="font-semibold text-[15px] text-ink-soft" numberOfLines={1}>
            {label}
        </Text>
        <Text className={cn("font-bold text-xl", isOverLimit ? "text-red-400" : "text-ink")} numberOfLines={1}>
            {value}
        </Text>
    </View>
);
