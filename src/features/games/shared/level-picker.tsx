import { Text, View } from "react-native";

import { Star } from "lucide-react-native";

import { SectionLabel } from "@/shared/components";
import { getGridCellWidth, useContentWidth } from "@/shared/hooks";
import { colors } from "@/shared/utils";

import { GAME_CATALOG } from "./game-catalog";
import {
    MAX_STARS_PER_LEVEL,
    STARS_TO_OPEN_NEXT_LEVEL,
    countEarnedStars,
    getLevelStars,
    isLevelUnlocked,
} from "./level-progress";
import { LevelStars } from "./level-stars";
import { LevelTile } from "./level-tile";

interface ILevelPickerProps {
    gameId: TGameId;
    levelState: TGameLevelState;
    selectedLevel: number;
    onSelectLevel: (level: number) => void;
}

const TILE_GAP = 12;
const MAX_TILE_SIZE = 112;
const WIDE_LAYOUT_MIN_WIDTH = 560;
const LEGEND_STAR_SIZE = 20;
const LEGEND_EMPTY_STAR_FILL_COLOR = "#ECE6DC";

const formatStarCount = (stars: number) => `${stars} ${stars === 1 ? "estrela" : "estrelas"}`;

/**
 * Grid with every level of a game, shown before playing: open levels with
 * their best stars, the chosen one in orange and padlocks on the levels not
 * reached yet, under the total of stars earned in the game and above what
 * earns each star in this game.
 */
export const LevelPicker = ({ gameId, levelState, selectedLevel, onSelectLevel }: ILevelPickerProps) => {
    const contentWidth = useContentWidth();
    const { maxLevel, starGoals } = GAME_CATALOG[gameId];

    const columns = contentWidth >= WIDE_LAYOUT_MIN_WIDTH ? 5 : 4;
    const tileSize = getGridCellWidth(contentWidth, columns, TILE_GAP, MAX_TILE_SIZE);
    const gridWidth = columns * tileSize + TILE_GAP * (columns - 1);
    const levels = Array.from({ length: maxLevel }, (_, index) => index + 1);
    const earnedStars = countEarnedStars(levelState);
    const possibleStars = maxLevel * MAX_STARS_PER_LEVEL;
    const starGoalRows = [
        { stars: 3, text: starGoals.perfect },
        { stars: 2, text: starGoals.almostPerfect },
        { stars: 1, text: starGoals.finished },
    ];

    return (
        <View className="gap-4">
            <View className="flex-row items-center justify-between gap-3 px-1">
                <SectionLabel className="flex-1">Escolha o nível</SectionLabel>

                <View
                    className="flex-row items-center gap-1.5 rounded-full border-[3px] border-outline bg-[#FFF8EC] py-1 pl-2 pr-3"
                    accessible
                    accessibilityLabel={`${earnedStars} de ${possibleStars} estrelas`}
                >
                    <Star size={22} color={colors.outline} fill={colors.sunny} strokeWidth={2.2} />
                    <Text className="font-display text-[18px] leading-6 text-outline">
                        {earnedStars} de {possibleStars}
                    </Text>
                </View>
            </View>

            <View className="flex-row flex-wrap justify-center self-center" style={{ gap: TILE_GAP, width: gridWidth }}>
                {levels.map((level) => (
                    <LevelTile
                        key={level}
                        level={level}
                        stars={getLevelStars(levelState, level)}
                        isLocked={!isLevelUnlocked(levelState, level)}
                        isSelected={level === selectedLevel}
                        size={tileSize}
                        onPress={onSelectLevel}
                    />
                ))}
            </View>

            <View className="gap-2.5 rounded-2xl bg-white px-4 py-3.5">
                <Text className="font-rounded text-[17px] text-outline">Como ganhar estrelas</Text>

                {starGoalRows.map(({ stars, text }) => (
                    <View
                        key={stars}
                        className="flex-row items-center gap-3"
                        accessible
                        accessibilityLabel={`${formatStarCount(stars)}: ${text}`}
                    >
                        <LevelStars
                            stars={stars}
                            size={LEGEND_STAR_SIZE}
                            emptyFillColor={LEGEND_EMPTY_STAR_FILL_COLOR}
                            gap={2}
                        />
                        <Text className="flex-1 font-medium text-[16px] leading-[21px] text-ink">{text}</Text>
                    </View>
                ))}

                <Text className="font-semibold text-[15px] leading-5 text-jade-deep">
                    Com {formatStarCount(STARS_TO_OPEN_NEXT_LEVEL)}, o próximo nível abre. Com{" "}
                    {formatStarCount(MAX_STARS_PER_LEVEL)}, você também ganha amendoins.
                </Text>
            </View>
        </View>
    );
};
