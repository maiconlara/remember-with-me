import { useWindowDimensions } from "react-native";

/**
 * Multiplier the phone applies to every text from its text size setting
 * (1.3 when the player chose letters 30% bigger). Updates when the setting
 * changes while the game is open.
 *
 * @param maxFontSizeMultiplier - Same limit given to the text through its
 *             `maxFontSizeMultiplier` prop, when it has one.
 */
export const useFontScale = (maxFontSizeMultiplier = Number.POSITIVE_INFINITY): number =>
    Math.min(useWindowDimensions().fontScale, maxFontSizeMultiplier);
