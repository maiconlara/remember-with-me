import { ReactNode, useRef, useState } from "react";

import { View, useWindowDimensions } from "react-native";

import { ArrowRight, Play } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { playSuccessHaptic } from "@/lib";

import { Button } from "@/shared/components/ui";
import { useContentWidth, useScheduledTimeouts } from "@/shared/hooks";

import { useRecordRound } from "@/services";

import {
    GameLayout,
    RoundResult,
    StartPanel,
    getAlmostTitle,
    getSuccessTitle,
    useAdaptiveLevel,
    useGameSession,
} from "../shared";
import { MemoryCard, type TMemoryCardState } from "./memory-card";
import { getPairsBoardLayout } from "./pairs-board-layout";
import { PairsHero } from "./pairs-hero";
import { PAIRS_LEVELS } from "./pairs-levels";
import { type IPairsCard, type IPairsRound, buildPairsRound } from "./pairs-round";
import { PairsStat } from "./pairs-stat";

type TPairsPhase = "start" | "play" | "result";

interface IPairsGameProps {
    savedLevelState: TGameLevelState;
}

const GRID_GAP = 10;
const SCREEN_CHROME_HEIGHT = 200;
const MISMATCH_VISIBLE_MS = 1100;
const FINISH_DELAY_MS = 700;

const describePairsResult = (round: IPairsRound, attempts: number): string => {
    const foundText = `Você achou os ${round.pairCount} pares em ${attempts} tentativas.`;
    return attempts <= round.maxAttempts ? foundText : `${foundText} A meta era até ${round.maxAttempts}.`;
};

export const PairsGame = ({ savedLevelState }: IPairsGameProps) => {
    const session = useGameSession("pairs");
    const recordRound = useRecordRound();
    const { level, registerRoundResult } = useAdaptiveLevel({
        gameId: "pairs",
        savedLevelState,
        maxLevel: PAIRS_LEVELS.length,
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
    const roundStartedAtRef = useRef(0);

    const boardLayout = getPairsBoardLayout({
        cardCount: round?.cards.length ?? 2,
        availableWidth: contentWidth,
        availableHeight: windowHeight - insets.top - insets.bottom - SCREEN_CHROME_HEIGHT,
        gap: GRID_GAP,
    });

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
        registerRoundResult(isCorrect);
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
            <Button iconRight={{ icon: Play }} onPress={startRound} testID="pairs-start">
                Começar
            </Button>
        ),
        play: null,
        result: (
            <Button
                iconRight={{ icon: ArrowRight }}
                onPress={() => session.continueAfterRound(finishedRounds, startRound)}
                testID="pairs-continue"
            >
                {session.getContinueLabel(finishedRounds)}
            </Button>
        ),
    };

    return (
        <GameLayout
            gameId="pairs"
            roundLabel={session.getRoundLabel(finishedRounds, phase === "result")}
            level={round?.level ?? level}
            onExit={session.exitGame}
            footer={footerByPhase[phase]}
        >
            {phase === "start" ? <StartPanel gameId="pairs" hero={<PairsHero />} /> : null}

            {phase === "play" && round ? (
                <View className="gap-4">
                    <View className="flex-row gap-3">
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
                    isCorrect={attempts <= round.maxAttempts}
                    title={resultTitle}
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
