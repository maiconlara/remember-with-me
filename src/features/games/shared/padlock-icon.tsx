import Svg, { Circle, Path, Rect } from "react-native-svg";

import { colors } from "@/shared/utils";

interface IPadlockIconProps {
    size: number;
}

const METAL_COLOR = "#C9C4BB";
const SHACKLE_METAL_COLOR = "#B3ADA3";
const SHINE_COLOR = "#FFFFFF";

/**
 * Cartoon padlock with a brown outline and a keyhole, drawn in the style of
 * the rest of the game art.
 */
export const PadlockIcon = ({ size }: IPadlockIconProps) => (
    <Svg width={size} height={size} viewBox="0 0 48 48">
        <Path
            d="M15 23 V16 a9 9 0 0 1 18 0 V23"
            fill="none"
            stroke={colors.outline}
            strokeWidth={8}
            strokeLinecap="round"
        />
        <Path
            d="M15 23 V16 a9 9 0 0 1 18 0 V23"
            fill="none"
            stroke={SHACKLE_METAL_COLOR}
            strokeWidth={3.4}
            strokeLinecap="round"
        />
        <Rect x={8} y={20} width={32} height={25} rx={7} fill={METAL_COLOR} stroke={colors.outline} strokeWidth={3} />
        <Rect x={12.5} y={23.5} width={13} height={3} rx={1.5} fill={SHINE_COLOR} opacity={0.7} />
        <Circle cx={24} cy={31} r={3.8} fill={colors.outline} />
        <Path d="M22.1 32.5 L21 39 H27 L25.9 32.5 Z" fill={colors.outline} />
    </Svg>
);
