import { ReactNode, useState } from "react";

import { type LayoutChangeEvent, Text, View, useWindowDimensions } from "react-native";

import { Delete, RotateCcw } from "lucide-react-native";

import { PressableDepth } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { cn, colors, getFittingFontSize } from "@/shared/utils";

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
const KEY_COLUMNS = 3;
const KEY_CONTENT_GAP = 8;
const KEY_SIDE_SPACE = 4;
const CLEAR_ICON_SIZE = 20;
const DELETE_ICON_SIZE = 22;
const ACTION_LABEL_FONT_SIZE = 18;
const DIGIT_MAX_FONT_SCALE = 1.3;
const ACTION_LABELS = ["Limpar", "Apagar"];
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
        faceClassName={cn("flex-row items-center justify-center", KEY_TONE_CLASSES[tone].face)}
        faceStyle={{ height, gap: KEY_CONTENT_GAP }}
        edgeClassName={KEY_TONE_CLASSES[tone].edge}
        className={cn("flex-1", isDisabled && "opacity-50")}
    >
        {children}
    </PressableDepth>
);

/**
 * Number pad docked at the bottom of the screen, laid out like a phone dial
 * with the clear and delete keys next to the zero. The labels of those keys
 * get a little smaller when the key is too narrow for them.
 */
export const PhoneKeypad = ({ isDisabled, onDigitPress, onDeletePress, onClearPress }: IPhoneKeypadProps) => {
    const { height: windowHeight } = useWindowDimensions();
    const [keypadWidth, setKeypadWidth] = useState<number | null>(null);
    const fontScale = useFontScale();

    const keyHeight = Math.round(
        Math.min(MAX_KEY_HEIGHT, Math.max(MIN_KEY_HEIGHT, windowHeight * KEY_HEIGHT_SCREEN_RATIO)),
    );
    const keyWidth = keypadWidth === null ? null : (keypadWidth - KEY_GAP * (KEY_COLUMNS - 1)) / KEY_COLUMNS;
    const actionLabelFontSize =
        keyWidth === null
            ? ACTION_LABEL_FONT_SIZE
            : Math.min(
                  ...ACTION_LABELS.map((label) =>
                      getFittingFontSize({
                          text: label,
                          font: "rounded",
                          availableWidth: keyWidth - DELETE_ICON_SIZE - KEY_CONTENT_GAP - KEY_SIDE_SPACE * 2,
                          largestFontSize: ACTION_LABEL_FONT_SIZE,
                          fontScale,
                      }),
                  ),
              );

    const storeKeypadWidth = (event: LayoutChangeEvent) => setKeypadWidth(event.nativeEvent.layout.width);

    const renderDigitKey = (digit: number) => (
        <KeypadKey
            key={digit}
            height={keyHeight}
            tone="digit"
            isDisabled={isDisabled}
            accessibilityLabel={String(digit)}
            onPress={() => onDigitPress(digit)}
        >
            <Text className="font-bold text-[30px] text-ink" maxFontSizeMultiplier={DIGIT_MAX_FONT_SCALE}>
                {digit}
            </Text>
        </KeypadKey>
    );

    return (
        <View style={{ gap: KEY_GAP }} onLayout={storeKeypadWidth}>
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
                    <RotateCcw size={CLEAR_ICON_SIZE} color={colors.outline} strokeWidth={2.4} />
                    <Text
                        className="font-rounded text-outline"
                        style={{ fontSize: actionLabelFontSize }}
                        numberOfLines={1}
                    >
                        Limpar
                    </Text>
                </KeypadKey>

                {renderDigitKey(0)}

                <KeypadKey
                    height={keyHeight}
                    tone="action"
                    isDisabled={isDisabled}
                    accessibilityLabel="Apagar"
                    onPress={onDeletePress}
                >
                    <Delete size={DELETE_ICON_SIZE} color={colors.outline} strokeWidth={2.4} />
                    <Text
                        className="font-rounded text-outline"
                        style={{ fontSize: actionLabelFontSize }}
                        numberOfLines={1}
                    >
                        Apagar
                    </Text>
                </KeypadKey>
            </View>
        </View>
    );
};
