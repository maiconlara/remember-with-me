import { Text } from "react-native";

import { CircleCheck, CircleX } from "lucide-react-native";

import { PressableScale } from "@/shared/components";
import { cn, colors, shadows } from "@/shared/utils";

export type TNameOptionState = "idle" | "correct" | "chosen-wrong" | "dimmed";

interface INameOptionButtonProps {
    name: string;
    state: TNameOptionState;
    width: number;
    isDisabled: boolean;
    onPress: (name: string) => void;
}

const CONTAINER_CLASSES: Record<TNameOptionState, string> = {
    idle: "border-line bg-surface",
    correct: "border-green-300 bg-green-200",
    "chosen-wrong": "border-red-300 bg-red-200",
    dimmed: "border-line bg-surface opacity-40",
};

const TEXT_CLASSES: Record<TNameOptionState, string> = {
    idle: "text-ink",
    correct: "text-green-500",
    "chosen-wrong": "text-red-500",
    dimmed: "text-ink",
};

export const NameOptionButton = ({ name, state, width, isDisabled, onPress }: INameOptionButtonProps) => (
    <PressableScale
        onPress={() => onPress(name)}
        isDisabled={isDisabled}
        hasHaptic
        accessibilityLabel={name}
        style={[{ width }, state === "idle" ? shadows.card : null]}
        className={cn(
            "h-16 flex-row items-center justify-center gap-2 rounded-2xl border px-3",
            CONTAINER_CLASSES[state],
        )}
    >
        {state === "correct" ? <CircleCheck size={22} color={colors.green[400]} strokeWidth={2.2} /> : null}
        {state === "chosen-wrong" ? <CircleX size={22} color={colors.red[400]} strokeWidth={2.2} /> : null}
        <Text className={cn("font-semibold text-lg", TEXT_CLASSES[state])} numberOfLines={1}>
            {name}
        </Text>
    </PressableScale>
);
