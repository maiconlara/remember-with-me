import type { ReactNode } from "react";

import { View } from "react-native";

import { type IGradientStop, VerticalGradient } from "@/shared/components";

interface IPairsBoardProps {
    children: ReactNode;
}

const BOARD_RADIUS = 30;
const BOARD_EDGE = 8;
const OUTLINE_WIDTH = 3;
const BOARD_PADDING = { top: 14, side: 12, bottom: 16 };

/** Space the wooden board takes around the cards. */
export const PAIRS_BOARD_FRAME = {
    width: (OUTLINE_WIDTH + BOARD_PADDING.side) * 2,
    height: OUTLINE_WIDTH * 2 + BOARD_PADDING.top + BOARD_PADDING.bottom + BOARD_EDGE,
} as const;

const BOARD_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#C98448" },
    { offset: 1, color: "#A5612A" },
];

/**
 * Thick wooden tray where the cards of the memory game lie.
 */
export const PairsBoard = ({ children }: IPairsBoardProps) => (
    <View className="self-center" style={{ paddingBottom: BOARD_EDGE }}>
        <View
            className="absolute bottom-0 left-0 right-0 border-outline bg-[#7A3F14]"
            style={{ top: BOARD_EDGE, borderWidth: OUTLINE_WIDTH, borderRadius: BOARD_RADIUS }}
        />
        <View
            className="overflow-hidden border-outline"
            style={{
                borderWidth: OUTLINE_WIDTH,
                borderRadius: BOARD_RADIUS,
                paddingTop: BOARD_PADDING.top,
                paddingHorizontal: BOARD_PADDING.side,
                paddingBottom: BOARD_PADDING.bottom,
            }}
        >
            <VerticalGradient stops={BOARD_STOPS} />
            <View
                className="absolute inset-0 border-2 border-[#F5BC48]/70"
                style={{ borderRadius: BOARD_RADIUS - OUTLINE_WIDTH }}
            />
            {children}
        </View>
    </View>
);
