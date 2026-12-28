import { useRef, useState } from "react";

import { View } from "react-native";

import { Button } from "@/shared/components/ui";
import { useScheduledTimeouts } from "@/shared/hooks";
import { Illustration } from "@/shared/illustrations";

import { useRecordRound } from "@/services";

import { MascotSpeech } from "@/features/mascot";

import {
    GameLayout,
    GameStartScreen,
    type IResultPicture,
    ResultPictures,
    RoundResult,
    useGameAreaHeight,
    useGameLevel,
    useGameSession,
    usePreparedRounds,
} from "../shared";
import type { IShoppingItem } from "./shopping-items";
import { SHOPPING_LEVELS } from "./shopping-levels";
import { ShoppingListClipboard } from "./shopping-list-clipboard";
import { type IShoppingRound, buildShoppingRound, listShoppingRoundPictures } from "./shopping-round";
import { ShoppingShelves } from "./shopping-shelves";
import { getShoppingRoundStars } from "./shopping-stars";

type TShoppingPhase = "start" | "study" | "recall" | "result";

interface IShoppingGameProps {
    savedLevelState: TGameLevelState;
}

const SPEECH_HEIGHT = 92;
const SPEECH_TO_LIST_GAP = 10;
const SECOND_BUTTON_HEIGHT = 56;
const LAST_ITEM_VISIBLE_MS = 700;
const RESULT_FIGURE_SIZE = 48;

const describeShoppingResult = (foundCount: number, wrongCount: number, listSize: number): string => {
    if (foundCount === listSize && wrongCount === 0) return `Você lembrou os ${listSize} itens.`;

    const foundText =
        foundCount === listSize
            ? `Você achou os ${listSize} itens`
            : `Você lembrou ${foundCount} dos ${listSize} itens`;
    if (wrongCount === 0) return `${foundText}.`;

    return `${foundText} e marcou ${wrongCount === 1 ? "1 que não estava" : `${wrongCount} que não estavam`} na lista.`;
};

/**
 * Shopping list: the player reads a list, then finds its items among other
 * products on the shelves of the market.
 */
export const ShoppingGame = ({ savedLevelState }: IShoppingGameProps) => {
    const session = useGameSession("shopping");
    const recordRound = useRecordRound();
    const { level, levelState, chooseLevel, registerRoundResult } = useGameLevel({
        gameId: "shopping",
        savedLevelState,
        maxLevel: SHOPPING_LEVELS.length,
        canChooseLevel: !session.isTraining,
    });
    const { scheduleTimeout, clearScheduledTimeouts } = useScheduledTimeouts();

    const [phase, setPhase] = useState<TShoppingPhase>("start");
    const { gameAreaHeight, storeGameAreaHeight } = useGameAreaHeight(`shopping-${phase}`);
    const [round, setRound] = useState<IShoppingRound | null>(null);
    const [foundIds, setFoundIds] = useState<string[]>([]);
    const [wrongIds, setWrongIds] = useState<string[]>([]);
    const roundStartedAtRef = useRef(0);
    const recallStartedAtRef = useRef(0);

    const takeRound = usePreparedRounds({
        gameId: "shopping",
        levels: phase === "result" && round ? [level, round.level] : [level],
        isWaitingToPlay: phase === "start" || phase === "result",
        buildRound: buildShoppingRound,
        listRoundPictures: listShoppingRoundPictures,
    });

    const showLevels = () => {
        clearScheduledTimeouts();
        setPhase("start");
    };

    const playLevel = (levelToPlay: number) => {
        chooseLevel(levelToPlay);
        setRound(takeRound(levelToPlay));
        setFoundIds([]);
        setWrongIds([]);
        setPhase("study");
        roundStartedAtRef.current = Date.now();
    };

    if (phase === "start" || !round) {
        return (
            <GameStartScreen
                gameId="shopping"
                session={session}
                levelState={levelState}
                selectedLevel={level}
                onSelectLevel={chooseLevel}
                onStart={() => playLevel(level)}
            />
        );
    }

    const listSize = round.listItems.length;
    const hasFoundEverything = foundIds.length === listSize;

    if (phase === "result") {
        const pictures: IResultPicture[] = round.listItems.map(({ id, name, illustration }) => ({
            id,
            name,
            isRight: foundIds.includes(id),
            picture: <Illustration name={illustration} size={RESULT_FIGURE_SIZE} />,
        }));

        return (
            <RoundResult
                gameId="shopping"
                session={session}
                playedLevel={round.level}
                nextLevel={level}
                stars={getShoppingRoundStars({
                    listSize,
                    foundCount: foundIds.length,
                    wrongCount: wrongIds.length,
                })}
                detail={describeShoppingResult(foundIds.length, wrongIds.length, listSize)}
                onPlayLevel={playLevel}
                onShowLevels={showLevels}
            >
                <ResultPictures pictures={pictures} pictureSize={RESULT_FIGURE_SIZE} />
            </RoundResult>
        );
    }

    const finishStudy = () => {
        setPhase("recall");
        recallStartedAtRef.current = Date.now();
    };

    const finishRound = (finalFoundIds: string[]) => {
        const now = Date.now();

        recordRound.mutate({
            gameId: "shopping",
            level: round.level,
            measure: listSize,
            isCorrect: finalFoundIds.length === listSize && wrongIds.length === 0,
            responseMs: now - recallStartedAtRef.current,
            durationMs: now - roundStartedAtRef.current,
        });
        registerRoundResult(
            getShoppingRoundStars({ listSize, foundCount: finalFoundIds.length, wrongCount: wrongIds.length }),
        );
        session.countFinishedRound();
        setPhase("result");
    };

    const chooseItem = (item: IShoppingItem) => {
        if (hasFoundEverything || foundIds.includes(item.id) || wrongIds.includes(item.id)) return;

        const isOnList = round.listItems.some(({ id }) => id === item.id);
        if (!isOnList) {
            setWrongIds([...wrongIds, item.id]);
            return;
        }

        const nextFoundIds = [...foundIds, item.id];
        setFoundIds(nextFoundIds);
        if (nextFoundIds.length === listSize) scheduleTimeout(() => finishRound(nextFoundIds), LAST_ITEM_VISIBLE_MS);
    };

    return (
        <GameLayout
            gameId="shopping"
            subtitle={session.describeRound(round.level)}
            level={round.level}
            isTraining={session.isTraining}
            isRoundRunning
            phaseKey={phase}
            onGoBack={session.isTraining ? session.exitGame : showLevels}
            goBackLabel={session.isTraining ? "Sair do treino" : "Voltar às fases"}
            onContentAreaHeightChange={storeGameAreaHeight}
            shelf={
                phase === "study" ? (
                    <Button onPress={finishStudy} testID="shopping-finish-study">
                        Já decorei
                    </Button>
                ) : (
                    <Button
                        variant="outline"
                        height={SECOND_BUTTON_HEIGHT}
                        onPress={() => finishRound(foundIds)}
                        isDisabled={hasFoundEverything}
                        testID="shopping-give-up"
                    >
                        Não lembro mais
                    </Button>
                )
            }
        >
            {phase === "study" ? (
                <View className="flex-1 justify-center" style={{ gap: SPEECH_TO_LIST_GAP }}>
                    <MascotSpeech>Leia com calma. Memorize os itens.</MascotSpeech>
                    <ShoppingListClipboard
                        items={round.listItems}
                        availableHeight={gameAreaHeight - SPEECH_HEIGHT - SPEECH_TO_LIST_GAP}
                    />
                </View>
            ) : (
                <ShoppingShelves
                    options={round.options}
                    foundIds={foundIds}
                    wrongIds={wrongIds}
                    listSize={listSize}
                    availableHeight={gameAreaHeight}
                    onChooseItem={chooseItem}
                />
            )}
        </GameLayout>
    );
};
