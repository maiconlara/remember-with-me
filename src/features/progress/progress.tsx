import { useState } from "react";

import { View } from "react-native";

import { useRouter } from "expo-router";

import { Button, SegmentedTabs } from "@/shared/components/ui";
import { useGetTodayKey } from "@/shared/hooks";
import { fromDateKey } from "@/shared/utils";

import { useGetGameLevels, useGetProgressHistory } from "@/services";

import { GAME_ORDER } from "@/features/games/shared";
import { MainScreenLayout } from "@/features/main-tabs";

import { GameProgressBoard } from "./game-progress-board";
import { getReportPeriods, getWeekHighlight } from "./progress-metrics";
import { WeekBoard } from "./week-board";
import { WeekHighlightBoard } from "./week-highlight-board";

type TProgressTabId = "week" | "games";

const PROGRESS_TABS = [
    { id: "week", label: "Semana" },
    { id: "games", label: "Jogos" },
] as const;

const SHARE_BUTTON_HEIGHT = 58;

/**
 * How the player is doing, in two parts: the week in plain words, ready to show
 * to the family, and the stage reached in each game.
 */
export const Progress = () => {
    const router = useRouter();
    const todayKey = useGetTodayKey();
    const { data: history = {} } = useGetProgressHistory();
    const { data: gameLevels } = useGetGameLevels();
    const [selectedTabId, setSelectedTabId] = useState<TProgressTabId>("week");

    const periods = getReportPeriods(fromDateKey(todayKey));
    const weekHighlight = getWeekHighlight(history, periods);

    return (
        <MainScreenLayout screenTab="progress">
            <View className="w-full max-w-[560px] gap-3 self-center">
                <SegmentedTabs
                    tabs={PROGRESS_TABS}
                    selectedTabId={selectedTabId}
                    onSelectTab={setSelectedTabId}
                    testIDPrefix="progress"
                />

                {selectedTabId === "week" ? (
                    <>
                        <WeekBoard history={history} periods={periods} />
                        {weekHighlight ? <WeekHighlightBoard highlight={weekHighlight} /> : null}
                        <Button
                            variant="outline"
                            height={SHARE_BUTTON_HEIGHT}
                            onPress={() => router.push("/share-week")}
                            testID="progress-share"
                        >
                            Mostrar para a família
                        </Button>
                    </>
                ) : (
                    GAME_ORDER.map((gameId) => (
                        <GameProgressBoard
                            key={gameId}
                            gameId={gameId}
                            history={history}
                            periods={periods}
                            level={gameLevels?.[gameId].highestUnlockedLevel ?? 1}
                        />
                    ))
                )}
            </View>
        </MainScreenLayout>
    );
};
