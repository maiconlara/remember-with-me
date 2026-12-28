import { View } from "react-native";

import { cn } from "@/shared/utils";

export type TProgressDotState = "right" | "missed" | "current" | "pending";

interface IProgressDotsProps {
    dots: readonly TProgressDotState[];
    accessibilityLabel: string;
}

const DOT_SIZE = 20;
const CURRENT_DOT_SCALE = 1.25;

const DOT_CLASS_NAMES: Record<TProgressDotState, string> = {
    right: "bg-leaf",
    missed: "bg-[#B98A5A]",
    current: "bg-sunny",
    pending: "bg-white",
};

/**
 * Row of dots that shows how far the round is: green for each right answer,
 * beige for a missed one, yellow and larger for the one being answered.
 */
export const ProgressDots = ({ dots, accessibilityLabel }: IProgressDotsProps) => (
    <View
        className="flex-row flex-wrap items-center justify-center gap-2.5 self-center py-1"
        accessible
        accessibilityLabel={accessibilityLabel}
    >
        {dots.map((dotState, index) => (
            <View
                key={index}
                className={cn("rounded-full border-[3px] border-outline", DOT_CLASS_NAMES[dotState])}
                style={{
                    width: DOT_SIZE,
                    height: DOT_SIZE,
                    transform: [{ scale: dotState === "current" ? CURRENT_DOT_SCALE : 1 }],
                }}
            />
        ))}
    </View>
);
