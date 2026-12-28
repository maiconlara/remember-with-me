import { useRef, useState } from "react";

import { View } from "react-native";

import { LetteringText } from "@/shared/components";
import { useContentWidth, useScheduledTimeouts } from "@/shared/hooks";

import { useRecordRound } from "@/services";

import {
    GameLayout,
    GameStartScreen,
    RoundResult,
    useGameAreaHeight,
    useGameLevel,
    useGameSession,
    usePreparedRounds,
} from "../shared";
import { MEMORY_CARD_DEPTH, MemoryCard, type TMemoryCardState } from "./memory-card";
import { PAIRS_BOARD_FRAME, PairsBoard } from "./pairs-board";
import { getPairsBoardLayout } from "./pairs-board-layout";
import { PAIRS_LEVELS } from "./pairs-levels";
import { type IPairsCard, type IPairsRound, buildPairsRound, listPairsRoundPictures } from "./pairs-round";
import { getPairsRoundStars } from "./pairs-stars";

type TPairsPhase = "start" | "play" | "result";

interface IPairsGameProps {
    savedLevelState: TGameLevelState;
}

const CARD_GAP = 10;
const COUNTERS_HEIGHT = 34;
const COUNTERS_TO_BOARD_GAP = 12;
const PAIRS_FONT_SIZE = 23;
const ATTEMPTS_FONT_SIZE = 19;
const COUNTER_MAX_FONT_SCALE = 1.2;
const MISMATCH_VISIBLE_MS = 1100;
const FINISH_DELAY_MS = 700;

const describeAttempts = (attempts: number) => `${attempts} ${attempts === 1 ? "jogada" : "jogadas"}`;

const describePairsResult = ({ pairCount, maxAttempts }: IPairsRound, attempts: number): string => {
    const foundText = `Você achou os ${pairCount} pares em ${describeAttempts(attempts)}.`;
    return attempts <= maxAttempts ? foundText : `${foundText} A meta é até ${maxAttempts}.`;
};

/**
 * Memory game: the player opens two cards at a time until every pair is found.
 */
export const PairsGame = ({ savedLevelState }: IPairsGameProps) => {
    const session = useGameSession("pairs");
    const recordRound = useRecordRound();
    const { level, levelState, chooseLevel, registerRoundResult } = useGameLevel({
        gameId: "pairs",
        savedLevelState,
        maxLevel: PAIRS_LEVELS.length,
        canChooseLevel: !session.isTraining,
    });
    const { scheduleTimeout, clearScheduledTimeouts } = useScheduledTimeouts();
    const { gameAreaHeight, storeGameAreaHeight } = useGameAreaHeight("pairs");
    const contentWidth = useContentWidth();

    const [phase, setPhase] = useState<TPairsPhase>("start");
    const [round, setRound] = useState<IPairsRound | null>(null);
    const [openCardIds, setOpenCardIds] = useState<string[]>([]);
    const [mismatchedCardIds, setMismatchedCardIds] = useState<string[]>([]);
    const [matchedFigureIds, setMatchedFigureIds] = useState<string[]>([]);
    const [attempts, setAttempts] = useState(0);
    const roundStartedAtRef = useRef(0);

    const takeRound = usePreparedRounds({
        gameId: "pairs",
        levels: phase === "result" && round ? [level, round.level] : [level],
        isWaitingToPlay: phase === "start" || phase === "result",
        buildRound: buildPairsRound,
        listRoundPictures: listPairsRoundPictures,
    });

    const showLevels = () => {
        clearScheduledTimeouts();
        setPhase("start");
    };

    const playLevel = (levelToPlay: number) => {
        chooseLevel(levelToPlay);
        setRound(takeRound(levelToPlay));
        setOpenCardIds([]);
        setMismatchedCardIds([]);
        setMatchedFigureIds([]);
        setAttempts(0);
        setPhase("play");
        roundStartedAtRef.current = Date.now();
    };

    if (phase === "start" || !round) {
        return (
            <GameStartScreen
                gameId="pairs"
                session={session}
                levelState={levelState}
                selectedLevel={level}
                onSelectLevel={chooseLevel}
                onStart={() => playLevel(level)}
            />
        );
    }

    if (phase === "result") {
        return (
            <RoundResult
                gameId="pairs"
                session={session}
                playedLevel={round.level}
                nextLevel={level}
                stars={getPairsRoundStars(round, attempts)}
                detail={describePairsResult(round, attempts)}
                onPlayLevel={playLevel}
                onShowLevels={showLevels}
            />
        );
    }

    const boardLayout = getPairsBoardLayout({
        cardCount: round.cards.length,
        availableWidth: contentWidth - PAIRS_BOARD_FRAME.width,
        availableHeight: gameAreaHeight - COUNTERS_HEIGHT - COUNTERS_TO_BOARD_GAP - PAIRS_BOARD_FRAME.height,
        gap: CARD_GAP,
        cardDepth: MEMORY_CARD_DEPTH,
    });

    const finishRound = (finalAttempts: number) => {
        const durationMs = Date.now() - roundStartedAtRef.current;

        recordRound.mutate({
            gameId: "pairs",
            level: round.level,
            measure: round.pairCount,
            isCorrect: finalAttempts <= round.maxAttempts,
            responseMs: durationMs / finalAttempts,
            durationMs,
        });
        registerRoundResult(getPairsRoundStars(round, finalAttempts));
        session.countFinishedRound();
        setPhase("result");
    };

    const openCard = (card: IPairsCard) => {
        if (mismatchedCardIds.length > 0) return;
        if (openCardIds.includes(card.id) || matchedFigureIds.includes(card.figure.id)) return;

        const firstCard = round.cards.find(({ id }) => id === openCardIds[0]);
        if (!firstCard) {
            setOpenCardIds([card.id]);
            return;
        }

        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);

        if (firstCard.figure.id === card.figure.id) {
            const nextMatchedFigureIds = [...matchedFigureIds, card.figure.id];

            setMatchedFigureIds(nextMatchedFigureIds);
            setOpenCardIds([]);

            if (nextMatchedFigureIds.length === round.pairCount) {
                scheduleTimeout(() => finishRound(nextAttempts), FINISH_DELAY_MS);
            }
            return;
        }

        setOpenCardIds([firstCard.id, card.id]);
        setMismatchedCardIds([firstCard.id, card.id]);
        scheduleTimeout(() => {
            setOpenCardIds([]);
            setMismatchedCardIds([]);
        }, MISMATCH_VISIBLE_MS);
    };

    const getCardState = (card: IPairsCard): TMemoryCardState => {
        if (matchedFigureIds.includes(card.figure.id)) return "matched";
        if (mismatchedCardIds.includes(card.id)) return "mismatched";
        return openCardIds.includes(card.id) ? "revealed" : "hidden";
    };

    return (
        <GameLayout
            gameId="pairs"
            subtitle={session.describeRound(round.level)}
            level={round.level}
            isTraining={session.isTraining}
            isRoundRunning
            phaseKey={phase}
            onGoBack={session.isTraining ? session.exitGame : showLevels}
            goBackLabel={session.isTraining ? "Sair do treino" : "Voltar às fases"}
            onContentAreaHeightChange={storeGameAreaHeight}
        >
            <View className="flex-1 justify-center" style={{ gap: COUNTERS_TO_BOARD_GAP }}>
                <View
                    className="w-full flex-row items-center self-center px-1"
                    style={{ height: COUNTERS_HEIGHT }}
                    accessible
                    accessibilityLabel={`${matchedFigureIds.length} de ${round.pairCount} pares, ${describeAttempts(attempts)}`}
                >
                    <View className="flex-[1.2]">
                        <LetteringText
                            text={`${matchedFigureIds.length} de ${round.pairCount} pares`}
                            largestFontSize={PAIRS_FONT_SIZE}
                            maxFontScale={COUNTER_MAX_FONT_SCALE}
                            alignment="left"
                        />
                    </View>
                    <View className="flex-1">
                        <LetteringText
                            text={describeAttempts(attempts)}
                            largestFontSize={ATTEMPTS_FONT_SIZE}
                            maxFontScale={COUNTER_MAX_FONT_SCALE}
                            alignment="right"
                        />
                    </View>
                </View>

                <PairsBoard>
                    <View
                        className="flex-row flex-wrap"
                        style={{
                            gap: CARD_GAP,
                            width: boardLayout.columns * boardLayout.cardWidth + CARD_GAP * (boardLayout.columns - 1),
                        }}
                    >
                        {round.cards.map((card) => (
                            <MemoryCard
                                key={card.id}
                                card={card}
                                state={getCardState(card)}
                                width={boardLayout.cardWidth}
                                height={boardLayout.cardHeight}
                                isDisabled={mismatchedCardIds.length > 0}
                                onPress={openCard}
                            />
                        ))}
                    </View>
                </PairsBoard>
            </View>
        </GameLayout>
    );
};
