import { View } from "react-native";

import { ArtPicture } from "@/shared/components";

import { MAX_STARS_PER_LEVEL } from "./level-progress";

interface ILevelStarsProps {
    stars: number;
    size: number;
}

const STAR_POSITIONS = Array.from({ length: MAX_STARS_PER_LEVEL }, (_, index) => index + 1);

/**
 * Row of the three stars of a level: earned ones in gold, the rest empty.
 */
export const LevelStars = ({ stars, size }: ILevelStarsProps) => (
    <View className="flex-row items-center" pointerEvents="none">
        {STAR_POSITIONS.map((position) => (
            <ArtPicture key={position} artName={position <= stars ? "star" : "emptyStar"} size={size} />
        ))}
    </View>
);
