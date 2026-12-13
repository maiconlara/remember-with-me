import { Text } from "react-native";

import { cn, tabularNums } from "@/shared/utils";

import { getPhoneSymbols } from "./phone-number";

interface IPhoneDigitsProps {
    digitCount: number;
    getDigitText: (digitIndex: number) => string;
    getDigitClassName?: (digitIndex: number) => string;
    isLarge?: boolean;
}

const getFontSizeClassName = (digitCount: number, isLarge: boolean) => {
    if (digitCount <= 8) return isLarge ? "text-[56px]" : "text-[44px]";
    if (digitCount === 9) return isLarge ? "text-[46px]" : "text-[38px]";
    return "text-[32px]";
};

/**
 * Number written in the phone format of its size, with a hook to color each
 * digit (typed, missing, right or wrong).
 */
export const PhoneDigits = ({ digitCount, getDigitText, getDigitClassName, isLarge = false }: IPhoneDigitsProps) => (
    <Text
        className={cn("text-center font-display tracking-[1px] text-ink", getFontSizeClassName(digitCount, isLarge))}
        style={tabularNums}
    >
        {getPhoneSymbols(digitCount).map((symbol, symbolIndex) =>
            symbol.kind === "separator" ? (
                <Text key={`separator-${symbolIndex}`} className="text-ink-muted">
                    {symbol.text}
                </Text>
            ) : (
                <Text key={`digit-${symbol.digitIndex}`} className={getDigitClassName?.(symbol.digitIndex)}>
                    {getDigitText(symbol.digitIndex)}
                </Text>
            ),
        )}
    </Text>
);
