import { type TTextFont, getCharacterWidth } from "./character-widths";

interface IGetFittingFontSizeParams {
    text: string;
    font: TTextFont;
    availableWidth: number;
    largestFontSize: number;
    fontScale: number;
    letterSpacing?: number;
}

const KERNING_SAFETY_MARGIN = 1.05;

/**
 * Width a one-line text takes in a game font, kerning aside.
 *
 * @param fontSize - Font size the text is drawn with, after any scaling.
 */
export const measureTextWidth = (text: string, font: TTextFont, fontSize: number): number =>
    [...text].reduce((width, character) => width + getCharacterWidth(character, font), 0) * fontSize;

/**
 * Largest font size, up to `largestFontSize`, that keeps a one-line text
 * inside `availableWidth` once the phone multiplies it by its text size
 * setting, so a long label gets a little smaller instead of being cut.
 *
 * @param params.fontScale - Multiplier the phone applies to the text, already
 *             limited by the `maxFontSizeMultiplier` of that text.
 * @param params.letterSpacing - Extra space after each character, in points.
 * @returns The `fontSize` to give the text.
 */
export const getFittingFontSize = ({
    text,
    font,
    availableWidth,
    largestFontSize,
    fontScale,
    letterSpacing = 0,
}: IGetFittingFontSizeParams): number => {
    const widthPerFontSize = measureTextWidth(text, font, 1) * KERNING_SAFETY_MARGIN;
    if (widthPerFontSize === 0) return largestFontSize;

    const fittingFontSize = (availableWidth / fontScale - letterSpacing * [...text].length) / widthPerFontSize;
    return Math.max(1, Math.min(largestFontSize, Math.floor(fittingFontSize)));
};

const getWidestLineWidth = (lines: string[], font: TTextFont): number =>
    Math.max(...lines.map((line) => measureTextWidth(line, font, 1)));

/**
 * Wider of the lines of a wrapped text, the one that decides if it fits.
 */
export const getWidestLine = (lines: string[], font: TTextFont): string =>
    lines.reduce((widest, line) =>
        measureTextWidth(line, font, 1) > measureTextWidth(widest, font, 1) ? line : widest,
    );

/**
 * Splits a text between two lines as evenly as possible, so a label that
 * wraps keeps both lines about the same width.
 *
 * @returns The two lines, or the text alone when it has a single word.
 */
export const splitTextInTwoLines = (text: string, font: TTextFont): string[] => {
    const words = text.split(" ");
    const twoLineSplits = words
        .slice(1)
        .map((_, index) => [words.slice(0, index + 1).join(" "), words.slice(index + 1).join(" ")]);
    if (twoLineSplits.length === 0) return [text];

    return twoLineSplits.reduce((balanced, lines) =>
        getWidestLineWidth(lines, font) < getWidestLineWidth(balanced, font) ? lines : balanced,
    );
};
