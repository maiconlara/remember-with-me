import { useState } from "react";

import { useWindowDimensions } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const ESTIMATED_CHROME_HEIGHT = 210;

const lastHeights = new Map<string, number>();

/**
 * Height the content of a game can use without scrolling: the one measured the
 * last time the same part of the game was open, or an estimate before that, so
 * the pictures do not change size right after they show up.
 *
 * @param areaKey - Names the part of the game, since each one leaves a
 *             different height free.
 * @returns The height and `storeGameAreaHeight`, to give to the game layout.
 */
export const useGameAreaHeight = (areaKey: string) => {
    const { height: windowHeight } = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const [heights, setHeights] = useState<ReadonlyMap<string, number>>(() => new Map(lastHeights));

    const storeGameAreaHeight = (height: number) => {
        lastHeights.set(areaKey, height);
        if (heights.get(areaKey) !== height) setHeights(new Map(heights).set(areaKey, height));
    };

    return {
        gameAreaHeight: heights.get(areaKey) ?? windowHeight - insets.top - insets.bottom - ESTIMATED_CHROME_HEIGHT,
        storeGameAreaHeight,
    };
};
