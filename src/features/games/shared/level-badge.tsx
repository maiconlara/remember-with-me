import { Text, View } from "react-native";

import { cn } from "@/shared/utils";

interface ILevelBadgeProps {
    level: number;
    className?: string;
}

/**
 * Small outlined pill with the current level of a game.
 */
export const LevelBadge = ({ level, className }: ILevelBadgeProps) => (
    <View className={cn("self-center rounded-full border-2 border-outline bg-sunny px-3 py-0.5", className)}>
        <Text className="font-rounded text-[15px] text-outline">Nível {level}</Text>
    </View>
);
