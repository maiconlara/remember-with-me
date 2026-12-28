import type { ReactNode } from "react";

import { View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SHELF_GOLD_EDGE_HEIGHT, WoodenShelfBackground } from "./wooden-shelf-background";

interface IActionShelfProps {
    children: ReactNode;
}

const PADDING_TOP = SHELF_GOLD_EDGE_HEIGHT + 14;
const MIN_PADDING_BOTTOM = 16;

/**
 * Wooden shelf at the bottom of a screen that holds its main button and, at
 * most, a second one. It reaches the edge of the phone, under the system bar.
 */
export const ActionShelf = ({ children }: IActionShelfProps) => {
    const insets = useSafeAreaInsets();

    return (
        <View
            className="w-full px-4"
            style={{ paddingTop: PADDING_TOP, paddingBottom: Math.max(insets.bottom + 8, MIN_PADDING_BOTTOM) }}
        >
            <WoodenShelfBackground />
            <View className="w-full max-w-[480px] gap-2.5 self-center">{children}</View>
        </View>
    );
};
