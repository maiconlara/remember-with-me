import { View } from "react-native";

import { Check, X } from "lucide-react-native";

import { cn } from "@/shared/utils";

interface IAnswerBadgeProps {
    isCorrect: boolean;
    size: number;
}

/**
 * Round mark of an answer: a check over green when right, a cross over beige
 * when missed. Red is left for closing windows, so a mistake never looks like
 * an alarm.
 */
export const AnswerBadge = ({ isCorrect, size }: IAnswerBadgeProps) => {
    const Icon = isCorrect ? Check : X;

    return (
        <View
            className={cn(
                "items-center justify-center rounded-full border-[2.5px] border-outline",
                isCorrect ? "bg-leaf" : "bg-[#B98A5A]",
            )}
            style={{ width: size, height: size }}
            pointerEvents="none"
        >
            <Icon size={Math.round(size * 0.58)} color="#FFFFFF" strokeWidth={4} />
        </View>
    );
};
