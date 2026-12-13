import { ReactNode } from "react";

import { Text, View } from "react-native";

import { CircleCheck, CircleX } from "lucide-react-native";

import { RingedIcon } from "@/shared/components";
import { shadows } from "@/shared/utils";

interface IRoundResultProps {
    isCorrect: boolean;
    title: string;
    detail: string;
    children?: ReactNode;
}

/**
 * Result card shown when a round ends: green when everything was right, red
 * when something was missed, always with an encouraging title.
 */
export const RoundResult = ({ isCorrect, title, detail, children }: IRoundResultProps) => (
    <View className="gap-4">
        <View className="items-center gap-4 rounded-2xl bg-surface px-5 py-6" style={shadows.card}>
            <RingedIcon icon={isCorrect ? CircleCheck : CircleX} tone={isCorrect ? "green" : "red"} />

            <View className="items-center gap-1.5">
                <Text className="text-center font-bold text-2xl tracking-[-0.5px] text-ink">{title}</Text>
                <Text className="text-center font-sans text-[17px] leading-6 text-ink-soft">{detail}</Text>
            </View>
        </View>

        {children}
    </View>
);
