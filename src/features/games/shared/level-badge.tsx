import { Text, View } from "react-native";

import { Illustration } from "@/shared/illustrations";
import { cn } from "@/shared/utils";

interface ILevelBadgeProps {
    level: number;
    className?: string;
}

/**
 * White pill with a star and the current level of a game.
 */
export const LevelBadge = ({ level, className }: ILevelBadgeProps) => (
    <View
        className={cn("flex-row items-center gap-1.5 self-center rounded-full bg-surface py-1.5 pl-2 pr-3", className)}
    >
        <Illustration name="star" size={20} />
        <Text className="font-bold text-[15px] text-ink">Nível {level}</Text>
    </View>
);
