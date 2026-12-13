import { ReactNode } from "react";

import { Text, View } from "react-native";

import { Delete, RotateCcw } from "lucide-react-native";

import { PressableScale } from "@/shared/components";
import { getGridCellWidth } from "@/shared/hooks";
import { cn, colors, shadows } from "@/shared/utils";

interface IPhoneKeypadProps {
    width: number;
    isDisabled: boolean;
    onDigitPress: (digit: number) => void;
    onDeletePress: () => void;
    onClearPress: () => void;
}

const KEY_GAP = 10;
const DIGIT_ROWS = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];

interface IKeypadKeyProps {
    width: number;
    isDisabled: boolean;
    accessibilityLabel: string;
    onPress: () => void;
    children: ReactNode;
}

const KeypadKey = ({ width, isDisabled, accessibilityLabel, onPress, children }: IKeypadKeyProps) => (
    <PressableScale
        onPress={onPress}
        isDisabled={isDisabled}
        hasHaptic
        scaleTo={0.94}
        accessibilityLabel={accessibilityLabel}
        style={[{ width }, shadows.card]}
        className={cn(
            "h-[68px] items-center justify-center rounded-2xl bg-surface active:bg-cream",
            isDisabled && "opacity-60",
        )}
    >
        {children}
    </PressableScale>
);

export const PhoneKeypad = ({ width, isDisabled, onDigitPress, onDeletePress, onClearPress }: IPhoneKeypadProps) => {
    const keyWidth = getGridCellWidth(width, 3, KEY_GAP, 140);

    const renderDigitKey = (digit: number) => (
        <KeypadKey
            key={digit}
            width={keyWidth}
            isDisabled={isDisabled}
            accessibilityLabel={String(digit)}
            onPress={() => onDigitPress(digit)}
        >
            <Text className="font-bold text-[30px] text-ink">{digit}</Text>
        </KeypadKey>
    );

    return (
        <View className="items-center" style={{ gap: KEY_GAP }}>
            {DIGIT_ROWS.map((row) => (
                <View key={row.join("-")} className="flex-row" style={{ gap: KEY_GAP }}>
                    {row.map(renderDigitKey)}
                </View>
            ))}

            <View className="flex-row" style={{ gap: KEY_GAP }}>
                <KeypadKey width={keyWidth} isDisabled={isDisabled} accessibilityLabel="Limpar" onPress={onClearPress}>
                    <RotateCcw size={22} color={colors.ink.soft} strokeWidth={2.2} />
                    <Text className="font-semibold text-xs text-ink-soft">Limpar</Text>
                </KeypadKey>

                {renderDigitKey(0)}

                <KeypadKey width={keyWidth} isDisabled={isDisabled} accessibilityLabel="Apagar" onPress={onDeletePress}>
                    <Delete size={24} color={colors.ink.soft} strokeWidth={2.2} />
                    <Text className="font-semibold text-xs text-ink-soft">Apagar</Text>
                </KeypadKey>
            </View>
        </View>
    );
};
