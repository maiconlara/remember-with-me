import { useState } from "react";

import { type LayoutChangeEvent, ScrollView, View, useWindowDimensions } from "react-native";

import { ART } from "@/shared/art";
import { ActionShelf, BundledImage, NoticeBoard, PlankWall } from "@/shared/components";
import { Button } from "@/shared/components/ui";

import { GAME_CATALOG } from "./game-catalog";
import { GameHeader } from "./game-header";
import { HowToPlaySteps } from "./how-to-play-steps";

interface ITrainingGameIntroProps {
    gameId: TGameId;
    trainingGameLabel: string;
    onStart: () => void;
    onExit: () => void;
}

const MAX_BOARD_WIDTH = 440;
const COVER_BEHIND_BOARD = 44;
const ESTIMATED_COVER_HEIGHT_RATIO = 0.47;

/**
 * Opens each game of the daily training: its painted cover on top and, over a
 * wooden wall, the board that shows how to play.
 */
export const TrainingGameIntro = ({ gameId, trainingGameLabel, onStart, onExit }: ITrainingGameIntroProps) => {
    const { height: windowHeight } = useWindowDimensions();
    const [headerHeight, setHeaderHeight] = useState(0);
    const [boardTop, setBoardTop] = useState<number | null>(null);

    const coverHeight =
        boardTop === null ? windowHeight * ESTIMATED_COVER_HEIGHT_RATIO : headerHeight + boardTop + COVER_BEHIND_BOARD;

    const storeHeaderHeight = (event: LayoutChangeEvent) => setHeaderHeight(event.nativeEvent.layout.height);
    const storeBoardTop = (event: LayoutChangeEvent) => setBoardTop(event.nativeEvent.layout.y);

    return (
        <View className="flex-1 bg-background">
            <PlankWall />
            <BundledImage
                source={ART[GAME_CATALOG[gameId].cover]}
                contentFit="cover"
                style={{ position: "absolute", left: 0, right: 0, top: 0, height: coverHeight }}
                accessible={false}
            />

            <View onLayout={storeHeaderHeight}>
                <GameHeader
                    gameId={gameId}
                    subtitle={trainingGameLabel}
                    onGoBack={onExit}
                    goBackLabel="Sair do treino"
                />
            </View>

            <ScrollView
                className="flex-1"
                contentContainerStyle={{ flexGrow: 1, justifyContent: "flex-end", alignItems: "center" }}
                contentContainerClassName="px-4 pb-8 pt-2"
                showsVerticalScrollIndicator={false}
            >
                <View className="w-full" style={{ maxWidth: MAX_BOARD_WIDTH }} onLayout={storeBoardTop}>
                    <NoticeBoard>
                        <HowToPlaySteps gameId={gameId} />
                    </NoticeBoard>
                </View>
            </ScrollView>

            <ActionShelf>
                <Button onPress={onStart} testID={`${gameId}-start`}>
                    Começar
                </Button>
            </ActionShelf>
        </View>
    );
};
