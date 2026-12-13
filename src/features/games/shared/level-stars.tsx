import { View } from "react-native";

import { Star } from "lucide-react-native";

import { colors } from "@/shared/utils";

import { MAX_STARS_PER_LEVEL } from "./level-progress";

interface ILevelStarsProps {
    stars: number;
    size: number;
    emptyFillColor: string;
    strokeColor?: string;
    gap?: number;
}

const STAR_POSITIONS = Array.from({ length: MAX_STARS_PER_LEVEL }, (_, index) => index + 1);
const STAR_STROKE_WIDTH = 2.2;

/**
 * Row of the three stars of a level: earned ones in yellow, the rest in
 * `emptyFillColor`, all with the brown cartoon outline.
 */
export const LevelStars = ({
    stars,
    size,
    emptyFillColor,
    strokeColor = colors.outline,
    gap = 1,
}: ILevelStarsProps) => (
    <View className="flex-row items-center" style={{ gap }} pointerEvents="none">
        {STAR_POSITIONS.map((position) => (
            <Star
                key={position}
                size={size}
                color={strokeColor}
                fill={position <= stars ? colors.sunny : emptyFillColor}
                strokeWidth={STAR_STROKE_WIDTH}
            />
        ))}
    </View>
);
