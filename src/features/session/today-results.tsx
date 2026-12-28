import { useState } from "react";

import { type LayoutChangeEvent, Text, View } from "react-native";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { getFittingFontSize } from "@/shared/utils";

import { GAME_CATALOG, GAME_ORDER } from "@/features/games/shared";

interface ITodayResultsProps {
    dayLog: TDayLog | undefined;
}

const COLUMNS = 2;
const COVER_SIZE = 50;
const COVER_TO_TEXT_GAP = 8;
const CELL_RIGHT_SPACE = 4;
const SPARE_TEXT_WIDTH = 8;
const RESULT_FONT_SIZE = 19;
const RESULT_MAX_FONT_SCALE = 1.2;

/**
 * The best result of today in each game, such as "6 itens", beside its round
 * cover. The four share one text size, small enough for the longest to fit.
 */
export const TodayResults = ({ dayLog }: ITodayResultsProps) => {
    const [gridWidth, setGridWidth] = useState<number | null>(null);
    const fontScale = useFontScale(RESULT_MAX_FONT_SCALE);

    const todayResults = GAME_ORDER.map((gameId) => {
        const { cover, title, formatMeasure } = GAME_CATALOG[gameId];
        const bestMeasure = dayLog?.games[gameId]?.bestCorrectMeasure ?? 0;
        return { gameId, cover, title, result: bestMeasure > 0 ? formatMeasure(bestMeasure) : "Jogou hoje" };
    });

    const resultFontSize =
        gridWidth === null
            ? RESULT_FONT_SIZE
            : Math.min(
                  ...todayResults.map(({ result }) =>
                      getFittingFontSize({
                          text: result,
                          font: "display",
                          availableWidth:
                              gridWidth / COLUMNS -
                              COVER_SIZE -
                              COVER_TO_TEXT_GAP -
                              CELL_RIGHT_SPACE -
                              SPARE_TEXT_WIDTH,
                          largestFontSize: RESULT_FONT_SIZE,
                          fontScale,
                      }),
                  ),
              );

    const storeGridWidth = (event: LayoutChangeEvent) => setGridWidth(event.nativeEvent.layout.width);

    return (
        <View className="w-full flex-row flex-wrap gap-y-3" onLayout={storeGridWidth}>
            {todayResults.map(({ gameId, cover, title, result }) => (
                <View
                    key={gameId}
                    className="flex-row items-center"
                    style={{ width: `${100 / COLUMNS}%`, gap: COVER_TO_TEXT_GAP, paddingRight: CELL_RIGHT_SPACE }}
                    accessible
                    accessibilityLabel={`${title}: ${result}`}
                >
                    <View
                        className="overflow-hidden rounded-full border-[3px] border-outline"
                        style={{ width: COVER_SIZE, height: COVER_SIZE }}
                    >
                        <BundledImage source={ART[cover]} contentFit="cover" style={{ flex: 1 }} accessible={false} />
                    </View>
                    <Text
                        className="flex-1 font-display text-outline"
                        style={{ fontSize: resultFontSize }}
                        numberOfLines={1}
                        maxFontSizeMultiplier={RESULT_MAX_FONT_SCALE}
                    >
                        {result}
                    </Text>
                </View>
            ))}
        </View>
    );
};
