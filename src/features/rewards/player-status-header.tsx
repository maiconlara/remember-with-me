import type { ReactNode } from "react";

import { View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useGetPeanutBalance, useGetRewardTotals } from "@/services";

import { getPlayerLevel } from "./player-level";
import { PLAYER_STATUS_BAR_HEIGHT, PlayerStatusBar } from "./player-status-bar";

export const PLAYER_STATUS_HEADER_TOP_GAP = 12;
export const PLAYER_STATUS_HEADER_MAX_WIDTH = 420;

interface IPlayerStatusHeaderFrameProps {
    children: ReactNode;
}

/**
 * Place of the level and peanuts at the top of a screen, the same on every one
 * that shows them.
 */
export const PlayerStatusHeaderFrame = ({ children }: IPlayerStatusHeaderFrameProps) => {
    const insets = useSafeAreaInsets();

    return (
        <View className="w-full items-center px-5" style={{ paddingTop: insets.top + PLAYER_STATUS_HEADER_TOP_GAP }}>
            <View
                className="w-full"
                style={{ height: PLAYER_STATUS_BAR_HEIGHT, maxWidth: PLAYER_STATUS_HEADER_MAX_WIDTH }}
            >
                {children}
            </View>
        </View>
    );
};

/**
 * Level and peanuts of the player at the top of the main screens. It keeps its
 * room while the amounts load.
 */
export const PlayerStatusHeader = () => {
    const { data: rewardTotals } = useGetRewardTotals();
    const peanutBalance = useGetPeanutBalance();

    return (
        <PlayerStatusHeaderFrame>
            {rewardTotals ? (
                <PlayerStatusBar playerLevel={getPlayerLevel(rewardTotals.experience)} peanuts={peanutBalance} />
            ) : null}
        </PlayerStatusHeaderFrame>
    );
};
