import { measureTextWidth } from "./fitting-font-size";

/** Measures of the painted lettering, as fractions of its font size. */
export const LETTERING_RATIOS = {
    outline: 0.115,
    drop: 0.085,
    wordSpacing: 0.14,
    baseline: 0.965,
    lineHeight: 1.2,
} as const;

interface IGetFittingLetteringFontSizeParams {
    text: string;
    availableWidth: number;
    largestFontSize: number;
}

/**
 * Width a one-line painted lettering takes, with the outline on both sides.
 *
 * @param fontSize - Font size the lettering is drawn with on the screen.
 */
export const measureLetteringWidth = (text: string, fontSize: number): number => {
    const spaceCount = text.split(" ").length - 1;
    const extraWidth = spaceCount * LETTERING_RATIOS.wordSpacing + LETTERING_RATIOS.outline * 2;

    return measureTextWidth(text, "display", fontSize) + extraWidth * fontSize;
};

/**
 * Largest font size, up to `largestFontSize`, that keeps a one-line painted
 * lettering inside `availableWidth`.
 */
export const getFittingLetteringFontSize = ({
    text,
    availableWidth,
    largestFontSize,
}: IGetFittingLetteringFontSizeParams): number =>
    Math.max(1, Math.min(largestFontSize, availableWidth / measureLetteringWidth(text, 1)));
