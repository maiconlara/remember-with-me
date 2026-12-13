import { Text, View } from "react-native";

import { SectionLabel } from "@/shared/components";
import { cn, shadows } from "@/shared/utils";

interface IPairsStatProps {
    label: string;
    value: string;
    isOverLimit?: boolean;
}

export const PairsStat = ({ label, value, isOverLimit = false }: IPairsStatProps) => (
    <View className="flex-1 gap-0.5 rounded-2xl bg-surface px-4 py-3" style={shadows.card}>
        <SectionLabel numberOfLines={1}>{label}</SectionLabel>
        <Text className={cn("font-bold text-xl", isOverLimit ? "text-red-400" : "text-ink")} numberOfLines={1}>
            {value}
        </Text>
    </View>
);
