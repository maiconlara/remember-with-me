import { Text } from "react-native";

import { cn, tabularNums } from "@/shared/utils";

import { getPhoneSymbols } from "./phone-number";

interface IPhoneDigitsProps {
    digitCount: number;
    getDigitText: (digitIndex: number) => string;
    getDigitClassName?: (digitIndex: number) => string;
}

const getFontSizeClassName = (digitCount: number) => {
    if (digitCount <= 8) return "text-[44px]";
    if (digitCount === 9) return "text-[38px]";
    return "text-[32px]";
};

/**
 * Number written in the phone format of its size, with a hook to color each
 * digit (typed, missing, right or wrong).
 */
export const PhoneDigits = ({ digitCount, getDigitText, getDigitClassName }: IPhoneDigitsProps) => (
    <Text
        className={cn("text-center font-display tracking-[1px] text-ink", getFontSizeClassName(digitCount))}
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
