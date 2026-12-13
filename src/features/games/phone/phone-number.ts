import { PHONE_LEVELS, getPhoneViewMs } from "./phone-levels";

export interface IPhoneRound {
    level: number;
    digits: number[];
    viewMs: number;
}

export type TPhoneSymbol = { kind: "digit"; digitIndex: number } | { kind: "separator"; text: string };

const DIGIT_SLOT = "#";

const PHONE_PATTERNS: Record<number, string> = {
    4: "####",
    5: "#####",
    6: "##-####",
    7: "###-####",
    8: "####-####",
    9: "#####-####",
    10: "(##) ####-####",
    11: "(##) #####-####",
};

/**
 * Draws random digits that look like a real number: it never starts with
 * zero, never repeats a digit twice in a row and never runs 1-2-3 or 3-2-1,
 * which would be far easier to remember than the rest.
 *
 * @param digitCount - How many digits to draw.
 */
export const generatePhoneDigits = (digitCount: number): number[] => {
    const digits: number[] = [];

    while (digits.length < digitCount) {
        const candidate = Math.floor(Math.random() * 10);
        const previous = digits[digits.length - 1];
        const beforePrevious = digits[digits.length - 2];
        const isLeadingZero = digits.length === 0 && candidate === 0;
        const isRepeated = candidate === previous;
        const isRun =
            beforePrevious !== undefined &&
            Math.abs(candidate - previous) === 1 &&
            candidate - previous === previous - beforePrevious;

        if (!isLeadingZero && !isRepeated && !isRun) digits.push(candidate);
    }

    return digits;
};

export const buildPhoneRound = (level: number): IPhoneRound => {
    const phoneLevel = PHONE_LEVELS[level - 1];

    return {
        level,
        digits: generatePhoneDigits(phoneLevel.digitCount),
        viewMs: getPhoneViewMs(phoneLevel),
    };
};

/**
 * Splits the phone format of a number size into digits and separators, e.g.
 * 9 digits become "#####-####", the way cell numbers are written in Brazil.
 */
export const getPhoneSymbols = (digitCount: number): TPhoneSymbol[] => {
    let digitIndex = 0;

    return [...(PHONE_PATTERNS[digitCount] ?? DIGIT_SLOT.repeat(digitCount))].map((character) => {
        if (character !== DIGIT_SLOT) return { kind: "separator", text: character };

        const symbol: TPhoneSymbol = { kind: "digit", digitIndex };
        digitIndex += 1;
        return symbol;
    });
};
