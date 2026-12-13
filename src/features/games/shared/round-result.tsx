import { ReactNode } from "react";

import { Text, View } from "react-native";

import { Illustration } from "@/shared/illustrations";
import { cn, shadows } from "@/shared/utils";

interface IRoundResultProps {
    isCorrect: boolean;
    title: string;
    detail: string;
    children?: ReactNode;
}

/**
 * Result card shown when a round ends: a green check when everything was
 * right, a red cross when something was missed, always with an encouraging
 * title.
 */
export const RoundResult = ({ isCorrect, title, detail, children }: IRoundResultProps) => (
    <View className="gap-4">
        <View className="items-center gap-4 rounded-[28px] bg-surface px-5 py-6" style={shadows.card}>
            <View
                className={cn(
                    "h-28 w-28 items-center justify-center rounded-full",
                    isCorrect ? "bg-green-200" : "bg-red-200",
                )}
            >
                <Illustration name={isCorrect ? "checkMarkButton" : "crossMark"} size={68} />
            </View>

            <View className="items-center gap-1.5">
                <Text className="text-center font-display text-[26px] leading-8 tracking-[-0.5px] text-ink">
                    {title}
                </Text>
                <Text className="text-center font-medium text-[17px] leading-6 text-ink-soft">{detail}</Text>
            </View>
        </View>

        {children}
    </View>
);
