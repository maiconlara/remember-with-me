import { useState } from "react";

import { useWindowDimensions } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const ESTIMATED_CHROME_HEIGHT = 210;

/**
 * Height the content of a game can use without scrolling: an estimate until
 * the screen is measured, then the real one.
 *
 * @returns The height and `storeGameAreaHeight`, to give to the game layout.
 */
export const useGameAreaHeight = () => {
    const { height: windowHeight } = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);

    return {
        gameAreaHeight: measuredHeight ?? windowHeight - insets.top - insets.bottom - ESTIMATED_CHROME_HEIGHT,
        storeGameAreaHeight: setMeasuredHeight,
    };
};
