import { Text, View } from "react-native";

import { cn } from "@/shared/utils";

export type TChipTone = "primary" | "green" | "yellow" | "red" | "neutral";

interface IChipProps {
    label: string;
    tone?: TChipTone;
    hasDot?: boolean;
    className?: string;
}

const TONE_CLASSES: Record<TChipTone, { container: string; text: string; dot: string }> = {
    primary: { container: "bg-jade-soft", text: "text-jade-deep", dot: "bg-jade-deep" },
    green: { container: "bg-green-200", text: "text-green-500", dot: "bg-green-400" },
    yellow: { container: "bg-yellow-200", text: "text-yellow-400", dot: "bg-yellow-300" },
    red: { container: "bg-red-200", text: "text-red-500", dot: "bg-red-400" },
    neutral: { container: "bg-cream", text: "text-ink-soft", dot: "bg-ink-muted" },
};

export const Chip = ({ label, tone = "neutral", hasDot = false, className }: IChipProps) => {
    const toneClasses = TONE_CLASSES[tone];

    return (
        <View
            className={cn(
                "flex-row items-center gap-1.5 self-start rounded-full px-3 py-1.5",
                toneClasses.container,
                className,
            )}
        >
            {hasDot ? <View className={cn("h-2 w-2 rounded-full", toneClasses.dot)} /> : null}
            <Text className={cn("text-[13px] font-semibold", toneClasses.text)}>{label}</Text>
        </View>
    );
};
