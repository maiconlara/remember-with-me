import { ReactNode, useRef, useState } from "react";

import { type LayoutChangeEvent, View, useWindowDimensions } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { playSuccessHaptic } from "@/lib";

import { Button } from "@/shared/components/ui";
import { useContentWidth, useScheduledTimeouts } from "@/shared/hooks";

import { useRecordRound } from "@/services";

import {
    FreePlayResultActions,
    GameLayout,
    LevelPicker,
    RoundResult,
    StartPanel,
    getAlmostTitle,
    getSuccessTitle,
    useGameLevel,
    useGameSession,
} from "../shared";
import { MemoryCard, type TMemoryCardState } from "./memory-card";
import { getPairsBoardLayout } from "./pairs-board-layout";
import { PAIRS_LEVELS } from "./pairs-levels";
import { type IPairsCard, type IPairsRound, buildPairsRound } from "./pairs-round";
import { getPairsRoundStars } from "./pairs-stars";
import { PairsStat } from "./pairs-stat";

type TPairsPhase = "start" | "play" | "result";

interface IPairsGameProps {
    savedLevelState: TGameLevelState;
}

const GRID_GAP = 10;
const STATS_TO_BOARD_GAP = 16;
const ESTIMATED_STATS_ROW_HEIGHT = 72;
const SCREEN_CHROME_HEIGHT = 200;
const MISMATCH_VISIBLE_MS = 1100;
const FINISH_DELAY_MS = 700;

const describePairsResult = (round: IPairsRound, attempts: number): string => {
    const foundText = `Você achou os ${round.pairCount} pares em ${attempts} tentativas.`;
    return attempts <= round.maxAttempts ? foundText : `${foundText} A meta era até ${round.maxAttempts}.`;
};

export const PairsGame = ({ savedLevelState }: IPairsGameProps) => {
    const session = useGameSession("pairs");
    const isFreePlay = !session.isSessionMode;
    const recordRound = useRecordRound();
    const { level, levelState, chooseLevel, registerRoundResult } = useGameLevel({
        gameId: "pairs",
        savedLevelState,
        maxLevel: PAIRS_LEVELS.length,
        canChooseLevel: isFreePlay,
    });
    const { scheduleTimeout } = useScheduledTimeouts();
    const contentWidth = useContentWidth();
    const { height: windowHeight } = useWindowDimensions();
    const insets = useSafeAreaInsets();

    const [phase, setPhase] = useState<TPairsPhase>("start");
    const [round, setRound] = useState<IPairsRound | null>(null);
    const [openCardIds, setOpenCardIds] = useState<string[]>([]);
    const [mismatchedCardIds, setMismatchedCardIds] = useState<string[]>([]);
    const [matchedFigureIds, setMatchedFigureIds] = useState<string[]>([]);
    const [attempts, setAttempts] = useState(0);
    const [finishedRounds, setFinishedRounds] = useState(0);
    const [resultTitle, setResultTitle] = useState("");
    const [contentAreaHeight, setContentAreaHeight] = useState<number | null>(null);
    const [statsRowHeight, setStatsRowHeight] = useState(ESTIMATED_STATS_ROW_HEIGHT);
    const roundStartedAtRef = useRef(0);

    const isRoundCorrect = round !== null && attempts <= round.maxAttempts;
    const roundStars = round ? getPairsRoundStars(round, attempts) : 0;

    const boardAvailableHeight =
        contentAreaHeight === null
            ? windowHeight - insets.top - insets.bottom - SCREEN_CHROME_HEIGHT
            : contentAreaHeight - statsRowHeight - STATS_TO_BOARD_GAP;
    const boardLayout = getPairsBoardLayout({
        cardCount: round?.cards.length ?? 2,
        availableWidth: contentWidth,
        availableHeight: boardAvailableHeight,
        gap: GRID_GAP,
    });

    const storeStatsRowHeight = (event: LayoutChangeEvent) => setStatsRowHeight(event.nativeEvent.layout.height);

    const showLevelPicker = () => setPhase("start");

    const startRound = () => {
        setRound(buildPairsRound(level));
        setOpenCardIds([]);
        setMismatchedCardIds([]);
        setMatchedFigureIds([]);
        setAttempts(0);
        setPhase("play");
        roundStartedAtRef.current = Date.now();
    };

    const finishRound = (finalAttempts: number) => {
        if (!round) return;

        const isCorrect = finalAttempts <= round.maxAttempts;
        const durationMs = Date.now() - roundStartedAtRef.current;

        recordRound.mutate({
            gameId: "pairs",
            level: round.level,
            measure: round.pairCount,
            isCorrect,
            responseMs: durationMs / finalAttempts,
            durationMs,
        });
        registerRoundResult(getPairsRoundStars(round, finalAttempts));
        setFinishedRounds((count) => count + 1);
        setResultTitle(isCorrect ? getSuccessTitle() : getAlmostTitle());
        setPhase("result");

        if (isCorrect) playSuccessHaptic();
    };

    const handleCardPress = (card: IPairsCard) => {
        if (phase !== "play" || !round || mismatchedCardIds.length > 0) return;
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
        if (openCardIds.includes(card.id)) return "revealed";
        return "hidden";
    };

    const footerByPhase: Record<TPairsPhase, ReactNode> = {
        start: (
            <Button onPress={startRound} testID="pairs-start">
                {isFreePlay ? `Jogar nível ${level}` : "Começar"}
            </Button>
        ),
        play: null,
        result: isFreePlay ? (
            <FreePlayResultActions
                gameId="pairs"
                playedLevel={round?.level ?? level}
                nextLevel={level}
                wasRoundCorrect={isRoundCorrect}
                onPlayNextLevel={startRound}
                onShowLevelPicker={showLevelPicker}
            />
        ) : (
            <Button onPress={() => session.continueAfterRound(finishedRounds, startRound)} testID="pairs-continue">
                {session.getContinueLabel(finishedRounds)}
            </Button>
        ),
    };

    return (
        <GameLayout
            gameId="pairs"
            roundLabel={
                isFreePlay && phase === "start" ? undefined : session.getRoundLabel(finishedRounds, phase === "result")
            }
            level={phase === "start" ? level : (round?.level ?? level)}
            onExit={session.exitGame}
            footer={footerByPhase[phase]}
            onContentAreaHeightChange={setContentAreaHeight}
        >
            {phase === "start" ? (
                <StartPanel
                    gameId="pairs"
                    levelPicker={
                        isFreePlay ? (
                            <LevelPicker
                                gameId="pairs"
                                levelState={levelState}
                                selectedLevel={level}
                                onSelectLevel={chooseLevel}
                            />
                        ) : undefined
                    }
                />
            ) : null}

            {phase === "play" && round ? (
                <View style={{ gap: STATS_TO_BOARD_GAP }}>
                    <View className="flex-row gap-3" onLayout={storeStatsRowHeight}>
                        <PairsStat label="Pares" value={`${matchedFigureIds.length} de ${round.pairCount}`} />
                        <PairsStat
                            label="Tentativas"
                            value={`${attempts} de ${round.maxAttempts}`}
                            isOverLimit={attempts > round.maxAttempts}
                        />
                    </View>

                    <View
                        className="flex-row flex-wrap self-center"
                        style={{
                            gap: GRID_GAP,
                            width: boardLayout.columns * boardLayout.cardWidth + GRID_GAP * (boardLayout.columns - 1),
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
                                onPress={handleCardPress}
                            />
                        ))}
                    </View>
                </View>
            ) : null}

            {phase === "result" && round ? (
                <RoundResult
                    isCorrect={isRoundCorrect}
                    title={resultTitle}
                    level={round.level}
                    stars={roundStars}
                    detail={describePairsResult(round, attempts)}
                >
                    <View className="flex-row gap-3">
                        <PairsStat label="Pares" value={`${round.pairCount} de ${round.pairCount}`} />
                        <PairsStat
                            label="Tentativas"
                            value={`${attempts} de ${round.maxAttempts}`}
                            isOverLimit={attempts > round.maxAttempts}
                        />
                    </View>
                </RoundResult>
            ) : null}
        </GameLayout>
    );
};
