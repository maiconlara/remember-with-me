import { ReactNode } from "react";

import { Text, View, useWindowDimensions } from "react-native";

import { Delete, RotateCcw } from "lucide-react-native";

import { PressableDepth } from "@/shared/components";
import { cn, colors } from "@/shared/utils";

interface IPhoneKeypadProps {
    isDisabled: boolean;
    onDigitPress: (digit: number) => void;
    onDeletePress: () => void;
    onClearPress: () => void;
}

type TKeypadKeyTone = "digit" | "action";

interface IKeypadKeyProps {
    height: number;
    tone: TKeypadKeyTone;
    isDisabled: boolean;
    accessibilityLabel: string;
    onPress: () => void;
    children: ReactNode;
}

const KEY_GAP = 8;
const KEY_RADIUS = 16;
const KEY_DEPTH = 4;
const MIN_KEY_HEIGHT = 56;
const MAX_KEY_HEIGHT = 76;
const KEY_HEIGHT_SCREEN_RATIO = 0.08;
const DIGIT_ROWS = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];

const KEY_TONE_CLASSES: Record<TKeypadKeyTone, { face: string; edge: string }> = {
    digit: { face: "bg-background", edge: "bg-line" },
    action: { face: "bg-[#FFF4DC]", edge: "bg-[#E0C08E]" },
};

const KeypadKey = ({ height, tone, isDisabled, accessibilityLabel, onPress, children }: IKeypadKeyProps) => (
    <PressableDepth
        onPress={onPress}
        isDisabled={isDisabled}
        hasTapFeedback
        accessibilityLabel={accessibilityLabel}
        radius={KEY_RADIUS}
        depth={KEY_DEPTH}
        faceClassName={cn("flex-row items-center justify-center gap-2", KEY_TONE_CLASSES[tone].face)}
        faceStyle={{ height }}
        edgeClassName={KEY_TONE_CLASSES[tone].edge}
        className={cn("flex-1", isDisabled && "opacity-50")}
    >
        {children}
    </PressableDepth>
);

/**
 * Number pad docked at the bottom of the screen, laid out like a phone dial
 * with the clear and delete keys next to the zero.
 */
export const PhoneKeypad = ({ isDisabled, onDigitPress, onDeletePress, onClearPress }: IPhoneKeypadProps) => {
    const { height: windowHeight } = useWindowDimensions();
    const keyHeight = Math.round(
        Math.min(MAX_KEY_HEIGHT, Math.max(MIN_KEY_HEIGHT, windowHeight * KEY_HEIGHT_SCREEN_RATIO)),
    );

    const renderDigitKey = (digit: number) => (
        <KeypadKey
            key={digit}
            height={keyHeight}
            tone="digit"
            isDisabled={isDisabled}
            accessibilityLabel={String(digit)}
            onPress={() => onDigitPress(digit)}
        >
            <Text className="font-bold text-[30px] text-ink">{digit}</Text>
        </KeypadKey>
    );

    return (
        <View style={{ gap: KEY_GAP }}>
            {DIGIT_ROWS.map((row) => (
                <View key={row.join("-")} className="flex-row" style={{ gap: KEY_GAP }}>
                    {row.map(renderDigitKey)}
                </View>
            ))}

            <View className="flex-row" style={{ gap: KEY_GAP }}>
                <KeypadKey
                    height={keyHeight}
                    tone="action"
                    isDisabled={isDisabled}
                    accessibilityLabel="Limpar"
                    onPress={onClearPress}
                >
                    <RotateCcw size={20} color={colors.outline} strokeWidth={2.4} />
                    <Text className="font-rounded text-lg text-outline">Limpar</Text>
                </KeypadKey>

                {renderDigitKey(0)}

                <KeypadKey
                    height={keyHeight}
                    tone="action"
                    isDisabled={isDisabled}
                    accessibilityLabel="Apagar"
                    onPress={onDeletePress}
                >
                    <Delete size={22} color={colors.outline} strokeWidth={2.4} />
                    <Text className="font-rounded text-lg text-outline">Apagar</Text>
                </KeypadKey>
            </View>
        </View>
    );
};
