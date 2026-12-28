import { Text, View } from "react-native";

import { NoticeBoard } from "@/shared/components";

import { GAME_CATALOG } from "@/features/games/shared";

import { GameCover } from "./game-cover";
import type { IWeekHighlight } from "./progress-metrics";

interface IWeekHighlightBoardProps {
    highlight: IWeekHighlight;
}

const COVER_SIZE = 76;

const compareWithLastWeek = ({ bestMeasure, previousBestMeasure }: IWeekHighlight): string => {
    if (!previousBestMeasure || previousBestMeasure > bestMeasure) return "";
    if (previousBestMeasure === bestMeasure) return " Igual à semana passada.";
    return ` Semana passada foram ${previousBestMeasure}.`;
};

/**
 * Board with the best news of the week, one result in a full sentence.
 */
export const WeekHighlightBoard = ({ highlight }: IWeekHighlightBoardProps) => {
    const { recordSentence, formatMeasure } = GAME_CATALOG[highlight.gameId];

    return (
        <NoticeBoard>
            <Text className="font-display text-[22px] leading-7 text-outline" maxFontSizeMultiplier={1.25}>
                Destaque da semana
            </Text>
            <View className="flex-row items-center gap-3">
                <GameCover gameId={highlight.gameId} size={COVER_SIZE} />
                <Text className="flex-1 font-medium text-lg leading-6 text-outline">
                    {recordSentence.beforeAmount}{" "}
                    <Text className="font-display">{formatMeasure(highlight.bestMeasure)}</Text>
                    {recordSentence.afterAmount}
                    {compareWithLastWeek(highlight)}
                </Text>
            </View>
        </NoticeBoard>
    );
};
