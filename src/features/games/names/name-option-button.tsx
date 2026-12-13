import { Text } from "react-native";

import { CircleCheck, CircleX } from "lucide-react-native";

import { PressableDepth } from "@/shared/components";
import { cn, colors } from "@/shared/utils";

export type TNameOptionState = "idle" | "correct" | "chosen-wrong" | "dimmed";

interface INameOptionButtonProps {
    name: string;
    state: TNameOptionState;
    width: number;
    isDisabled: boolean;
    onPress: (name: string) => void;
}

const OPTION_RADIUS = 18;

const FACE_CLASSES: Record<TNameOptionState, string> = {
    idle: "border-line bg-surface",
    correct: "border-green-300 bg-green-200",
    "chosen-wrong": "border-red-300 bg-red-200",
    dimmed: "border-line bg-surface",
};

const EDGE_CLASSES: Record<TNameOptionState, string> = {
    idle: "bg-line",
    correct: "bg-green-300",
    "chosen-wrong": "bg-red-300",
    dimmed: "bg-line",
};

const TEXT_CLASSES: Record<TNameOptionState, string> = {
    idle: "text-ink",
    correct: "text-green-500",
    "chosen-wrong": "text-red-500",
    dimmed: "text-ink",
};

export const NameOptionButton = ({ name, state, width, isDisabled, onPress }: INameOptionButtonProps) => (
    <PressableDepth
        onPress={() => onPress(name)}
        isDisabled={isDisabled}
        hasTapFeedback
        accessibilityLabel={name}
        radius={OPTION_RADIUS}
        faceClassName={cn("h-16 flex-row items-center justify-center gap-2 border-2 px-3", FACE_CLASSES[state])}
        edgeClassName={EDGE_CLASSES[state]}
        className={cn(state === "dimmed" && "opacity-40")}
        style={{ width }}
    >
        {state === "correct" ? <CircleCheck size={22} color={colors.green[400]} strokeWidth={2.2} /> : null}
        {state === "chosen-wrong" ? <CircleX size={22} color={colors.red[400]} strokeWidth={2.2} /> : null}
        <Text className={cn("font-bold text-lg", TEXT_CLASSES[state])} numberOfLines={1}>
            {name}
        </Text>
    </PressableDepth>
);
