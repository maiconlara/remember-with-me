import { ReactNode } from "react";

import { Text, View } from "react-native";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";
import { cn, shadows } from "@/shared/utils";

interface IRoundResultProps {
    isCorrect: boolean;
    title: string;
    detail: string;
    children?: ReactNode;
}

const MASCOT_SIZE = 132;

/**
 * Result card shown when a round ends: the mascot celebrating when everything
 * was right, or encouraging when something was missed, always with a kind
 * title.
 */
export const RoundResult = ({ isCorrect, title, detail, children }: IRoundResultProps) => (
    <View className="gap-4">
        <View
            className={cn(
                "items-center gap-3 rounded-[28px] border-[3px] px-5 pb-6 pt-4",
                isCorrect ? "border-green-300 bg-green-200" : "border-red-300 bg-red-200",
            )}
            style={shadows.card}
        >
            <BundledImage
                source={isCorrect ? ART.mascotCheering : ART.mascotEncouraging}
                style={{ width: MASCOT_SIZE, height: MASCOT_SIZE }}
                contentFit="contain"
                accessible={false}
            />

            <View className="items-center gap-1.5">
                <Text
                    className={cn(
                        "text-center font-display text-[28px] leading-9",
                        isCorrect ? "text-green-400" : "text-red-400",
                    )}
                >
                    {title}
                </Text>
                <Text className="text-center font-medium text-[17px] leading-6 text-ink">{detail}</Text>
            </View>
        </View>

        {children}
    </View>
);
