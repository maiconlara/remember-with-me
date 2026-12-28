import { Platform, useWindowDimensions } from "react-native";

/** Widest the game gets in a browser, about the size of a large phone. */
export const MAX_BROWSER_GAME_WIDTH = 480;

/**
 * Size of the area the game is drawn in. It is the whole screen on phones and
 * tablets. In a browser the game stays as wide as a phone, however wide the
 * window is.
 */
export const useGetGameScreenSize = () => {
    const { width, height } = useWindowDimensions();

    return { width: Platform.OS === "web" ? Math.min(width, MAX_BROWSER_GAME_WIDTH) : width, height };
};
