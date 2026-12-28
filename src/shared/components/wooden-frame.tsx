import type { ReactNode } from "react";

import { type StyleProp, View, type ViewStyle } from "react-native";

import { WoodFill } from "./wood-fill";

type TWoodenFrameSize = "window" | "board";

interface IWoodenFrameProps {
    children: ReactNode;
    size?: TWoodenFrameSize;
    paperStyle?: StyleProp<ViewStyle>;
}

interface IWoodenFrameMeasures {
    outerRadius: number;
    innerRadius: number;
    woodWidth: number;
    shadowHeight: number;
}

const FRAME_MEASURES: Record<TWoodenFrameSize, IWoodenFrameMeasures> = {
    window: { outerRadius: 32, innerRadius: 23, woodWidth: 9, shadowHeight: 7 },
    board: { outerRadius: 28, innerRadius: 20, woodWidth: 8, shadowHeight: 6 },
};

const OUTLINE_WIDTH = 3;
const PAPER_SHADE_HEIGHT = 5;

/** Space the board frame takes on each side of its paper. */
export const WOODEN_BOARD_BORDER = OUTLINE_WIDTH * 2 + FRAME_MEASURES.board.woodWidth;

/**
 * Cream paper inside a varnished wooden frame with a golden line, the frame of
 * every window and board. It shrinks with its parent, so the content can
 * scroll inside.
 *
 * @param size - `window` for what opens over a screen, `board` for the thinner
 *               frame of what belongs to the screen.
 */
export const WoodenFrame = ({ children, size = "window", paperStyle }: IWoodenFrameProps) => {
    const { outerRadius, innerRadius, woodWidth, shadowHeight } = FRAME_MEASURES[size];

    return (
        <View className="shrink">
            <View
                className="absolute left-0 right-0 bg-[#1E0A00]/50"
                style={{ top: shadowHeight, bottom: -shadowHeight, borderRadius: outerRadius }}
            />
            <View
                className="shrink overflow-hidden border-outline"
                style={{ borderWidth: OUTLINE_WIDTH, borderRadius: outerRadius, padding: woodWidth }}
            >
                <WoodFill />
                <View
                    pointerEvents="none"
                    className="absolute inset-0 border-2 border-[#F5BC48]"
                    style={{ borderRadius: outerRadius - OUTLINE_WIDTH }}
                />
                <View
                    className="shrink overflow-hidden border-outline bg-[#FFF8EC]"
                    style={{ borderWidth: OUTLINE_WIDTH, borderRadius: innerRadius }}
                >
                    <View className="shrink" style={paperStyle}>
                        {children}
                    </View>
                    <View
                        pointerEvents="none"
                        className="absolute left-0 right-0 top-0 bg-[#E0C08E]/40"
                        style={{ height: PAPER_SHADE_HEIGHT }}
                    />
                </View>
            </View>
        </View>
    );
};
