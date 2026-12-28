import { type ReactNode, useState } from "react";

import { type LayoutChangeEvent, Text, View, useWindowDimensions } from "react-native";

import { Delete } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { type IGradientStop, PressableDepth, VerticalGradient } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { cn, colors, getFittingFontSize } from "@/shared/utils";

import { CREAM_FACE_STOPS } from "../shared/answer-gradients";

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
    testID: string;
    onPress: () => void;
    children: ReactNode;
}

const PHONE_RADIUS = 34;
const PHONE_DEPTH = 7;
const PHONE_PADDING = { top: 18, side: 18, bottom: 20 };
const MIN_BOTTOM_SPACE = 14;
const KEY_ROW_GAP = 10;
const KEY_COLUMN_GAP = 12;
const KEY_RADIUS = 20;
const KEY_DEPTH = 5;
const MIN_KEY_HEIGHT = 50;
const MAX_KEY_HEIGHT = 66;
const KEY_HEIGHT_SCREEN_RATIO = 0.078;
const KEY_COLUMNS = 3;
const KEY_SIDE_SPACE = 8;
const DELETE_ICON_SIZE = 32;
const CLEAR_LABEL = "Limpar";
const CLEAR_LABEL_FONT_SIZE = 20;
const DIGIT_FONT_SIZE = 32;
const KEY_MAX_FONT_SCALE = 1.2;
const DIGIT_ROWS = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];

const PHONE_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#5CC9B2" },
    { offset: 0.4, color: "#3A9D89" },
    { offset: 1, color: "#2A7F6E" },
];

const KEY_STOPS: Record<TKeypadKeyTone, readonly IGradientStop[]> = {
    digit: CREAM_FACE_STOPS,
    action: [
        { offset: 0, color: "#FFD98A" },
        { offset: 1, color: "#F9BC55" },
    ],
};

const KEY_EDGE_CLASS_NAMES: Record<TKeypadKeyTone, string> = {
    digit: "bg-[#E0C08E]",
    action: "bg-[#C9822A]",
};

const KeypadKey = ({ height, tone, isDisabled, accessibilityLabel, testID, onPress, children }: IKeypadKeyProps) => (
    <PressableDepth
        onPress={onPress}
        isDisabled={isDisabled}
        hasTapFeedback
        accessibilityLabel={accessibilityLabel}
        radius={KEY_RADIUS}
        depth={KEY_DEPTH}
        faceClassName="items-center justify-center overflow-hidden border-[3px] border-outline"
        faceStyle={{ height }}
        edgeClassName={cn("border-[3px] border-outline", KEY_EDGE_CLASS_NAMES[tone])}
        className="flex-1"
        testID={testID}
    >
        <VerticalGradient stops={KEY_STOPS[tone]} />
        {children}
    </PressableDepth>
);

/**
 * Body of a phone at the bottom of the screen, with the ten digits and golden
 * keys to erase the last digit or all of them. The keys get lower on short
 * screens, and the label of the golden one shrinks to fit.
 */
export const PhoneKeypad = ({ isDisabled, onDigitPress, onDeletePress, onClearPress }: IPhoneKeypadProps) => {
    const insets = useSafeAreaInsets();
    const { height: windowHeight } = useWindowDimensions();
    const [keysWidth, setKeysWidth] = useState<number | null>(null);
    const fontScale = useFontScale(KEY_MAX_FONT_SCALE);

    const keyHeight = Math.round(
        Math.min(MAX_KEY_HEIGHT, Math.max(MIN_KEY_HEIGHT, windowHeight * KEY_HEIGHT_SCREEN_RATIO)),
    );
    const clearLabelFontSize =
        keysWidth === null
            ? CLEAR_LABEL_FONT_SIZE
            : getFittingFontSize({
                  text: CLEAR_LABEL,
                  font: "display",
                  availableWidth: (keysWidth - KEY_COLUMN_GAP * (KEY_COLUMNS - 1)) / KEY_COLUMNS - KEY_SIDE_SPACE * 2,
                  largestFontSize: CLEAR_LABEL_FONT_SIZE,
                  fontScale,
              });

    const storeKeysWidth = (event: LayoutChangeEvent) => setKeysWidth(event.nativeEvent.layout.width);

    const renderDigitKey = (digit: number) => (
        <KeypadKey
            key={digit}
            height={keyHeight}
            tone="digit"
            isDisabled={isDisabled}
            accessibilityLabel={String(digit)}
            testID={`phone-key-${digit}`}
            onPress={() => onDigitPress(digit)}
        >
            <Text
                className="font-display text-outline"
                style={{ fontSize: DIGIT_FONT_SIZE }}
                maxFontSizeMultiplier={KEY_MAX_FONT_SCALE}
            >
                {digit}
            </Text>
        </KeypadKey>
    );

    return (
        <View className="w-full px-4" style={{ paddingBottom: Math.max(insets.bottom + 6, MIN_BOTTOM_SPACE) }}>
            <View className="w-full max-w-[430px] self-center" style={{ paddingBottom: PHONE_DEPTH }}>
                <View
                    className="absolute bottom-0 left-0 right-0 border-[3px] border-outline bg-jade-deep"
                    style={{ top: PHONE_DEPTH, borderRadius: PHONE_RADIUS }}
                />
                <View
                    className="overflow-hidden border-[3px] border-outline"
                    style={{
                        borderRadius: PHONE_RADIUS,
                        paddingTop: PHONE_PADDING.top,
                        paddingHorizontal: PHONE_PADDING.side,
                        paddingBottom: PHONE_PADDING.bottom,
                    }}
                >
                    <VerticalGradient stops={PHONE_STOPS} />
                    <View className="absolute left-8 right-8 top-[5px] h-[5px] rounded-full bg-white/35" />

                    <View style={{ gap: KEY_ROW_GAP }} onLayout={storeKeysWidth}>
                        {DIGIT_ROWS.map((row) => (
                            <View key={row.join("-")} className="flex-row" style={{ gap: KEY_COLUMN_GAP }}>
                                {row.map(renderDigitKey)}
                            </View>
                        ))}

                        <View className="flex-row" style={{ gap: KEY_COLUMN_GAP }}>
                            <KeypadKey
                                height={keyHeight}
                                tone="action"
                                isDisabled={isDisabled}
                                accessibilityLabel="Limpar tudo"
                                testID="phone-key-clear"
                                onPress={onClearPress}
                            >
                                <Text
                                    className="font-display text-outline"
                                    style={{ fontSize: clearLabelFontSize }}
                                    numberOfLines={1}
                                    maxFontSizeMultiplier={KEY_MAX_FONT_SCALE}
                                >
                                    {CLEAR_LABEL}
                                </Text>
                            </KeypadKey>

                            {renderDigitKey(0)}

                            <KeypadKey
                                height={keyHeight}
                                tone="action"
                                isDisabled={isDisabled}
                                accessibilityLabel="Apagar o último número"
                                testID="phone-key-delete"
                                onPress={onDeletePress}
                            >
                                <View>
                                    <Delete size={DELETE_ICON_SIZE} color={colors.outline} strokeWidth={2.8} />
                                </View>
                            </KeypadKey>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};
