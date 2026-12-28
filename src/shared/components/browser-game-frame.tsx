import type { ReactNode } from "react";

import { Platform, View } from "react-native";

import { MAX_BROWSER_GAME_WIDTH } from "@/shared/hooks";

interface IBrowserGameFrameProps {
    children: ReactNode;
}

const GAME_EDGE_SHADOW = "0 0 0 3px #351200, 0 0 44px rgba(20, 6, 0, 0.7)";

/**
 * Keeps the game as wide as a phone in the middle of a wide browser window,
 * with a shadow over the wooden planks of the page. Phones and tablets with
 * the app show the game on the whole screen.
 */
export const BrowserGameFrame = ({ children }: IBrowserGameFrameProps) => {
    if (Platform.OS !== "web") return <>{children}</>;

    return (
        <View
            className="w-full flex-1 self-center overflow-hidden"
            style={{ maxWidth: MAX_BROWSER_GAME_WIDTH, boxShadow: GAME_EDGE_SHADOW }}
        >
            {children}
        </View>
    );
};
