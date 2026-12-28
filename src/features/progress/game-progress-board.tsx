import { Text, View } from "react-native";

import { Triangle } from "lucide-react-native";

import { RatioMeter, WoodenFrame } from "@/shared/components";
import { cn } from "@/shared/utils";

import { GAME_CATALOG } from "@/features/games/shared";

import { GameCover } from "./game-cover";
import { type IReportPeriods, getTrend, summarizeGamePeriod } from "./progress-metrics";

interface IGameProgressBoardProps {
    gameId: TGameId;
    history: TProgressHistory;
    periods: IReportPeriods;
    level: number;
}

const COVER_SIZE = 70;
const METER_HEIGHT = 20;
const BETTER_COLOR = "#1F6B2C";
const TEXT_MAX_FONT_SCALE = 1.2;

/**
 * Board of one game: the stage the player reached on the path and how this week
 * compares with the last one, always in kind words.
 */
export const GameProgressBoard = ({ gameId, history, periods, level }: IGameProgressBoardProps) => {
    const { title, maxLevel } = GAME_CATALOG[gameId];
    const currentWeek = summarizeGamePeriod(history, gameId, periods.currentWeekDateKeys);
    const previousWeek = summarizeGamePeriod(history, gameId, periods.previousWeekDateKeys);
    const trend = getTrend(currentWeek.bestCorrectMeasure, previousWeek.bestCorrectMeasure);

    const isBetter = trend === "up";
    const getTrendText = () => {
        if (isBetter) return "melhorou";
        if (trend === "same") return "igual";
        return currentWeek.rounds > 0 ? "continue assim" : "jogue hoje";
    };

    return (
        <WoodenFrame size="board" paperStyle={{ paddingHorizontal: 10, paddingVertical: 9 }}>
            <View
                className="flex-row items-center gap-3"
                accessible
                accessibilityLabel={`${title}: fase ${level} de ${maxLevel}, ${getTrendText()}`}
            >
                <GameCover gameId={gameId} size={COVER_SIZE} />

                <View className="flex-1 gap-1.5">
                    <Text
                        className="font-display text-[21px] leading-[25px] text-outline"
                        maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                    >
                        {title}
                    </Text>
                    <RatioMeter height={METER_HEIGHT} filledRatio={level / maxLevel} />
                    <View className="flex-row flex-wrap items-center justify-between gap-x-1.5">
                        <Text
                            className="font-semibold text-base leading-5 text-outline"
                            maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                        >
                            Fase {level} de {maxLevel}
                        </Text>
                        <View className="flex-row items-center gap-1">
                            {isBetter ? <Triangle size={12} color={BETTER_COLOR} fill={BETTER_COLOR} /> : null}
                            <Text
                                className={cn(
                                    "font-semibold text-base leading-5",
                                    isBetter ? "text-[#1F6B2C]" : "text-[#7A4A12]",
                                )}
                                maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                            >
                                {getTrendText()}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        </WoodenFrame>
    );
};
