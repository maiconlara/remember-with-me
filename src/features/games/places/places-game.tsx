import { ReactNode, useRef, useState } from "react";

import { Text, View } from "react-native";

import { ArrowRight, Check, Play } from "lucide-react-native";

import { playSuccessHaptic } from "@/lib";

import { SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { getGridCellWidth, useContentWidth, useScheduledTimeouts } from "@/shared/hooks";
import { shadows } from "@/shared/utils";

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
import { DrawerCell, type TDrawerState } from "./drawer-cell";
import { PLACES_LEVELS } from "./places-levels";
import { type IPlacesRound, buildPlacesRound } from "./places-round";

type TPlacesPhase = "start" | "study" | "recall" | "result";

interface IPlacesAnswer {
    objectId: string;
    isCorrect: boolean;
}

interface IPlacesGameProps {
    savedLevelState: TGameLevelState;
}

const GRID_GAP = 10;
const DRAWER_HEIGHT_RATIO = 0.82;
const NEXT_QUESTION_DELAY_MS = 900;

export const PlacesGame = ({ savedLevelState }: IPlacesGameProps) => {
    const session = useGameSession("places");
    const recordRound = useRecordRound();
    const { level, registerRoundResult } = useAdaptiveLevel({
        gameId: "places",
        savedLevelState,
        maxLevel: PLACES_LEVELS.length,
    });
    const { scheduleTimeout } = useScheduledTimeouts();
    const contentWidth = useContentWidth();

    const [phase, setPhase] = useState<TPlacesPhase>("start");
    const [round, setRound] = useState<IPlacesRound | null>(null);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<IPlacesAnswer[]>([]);
    const [wrongCellIndex, setWrongCellIndex] = useState<number | null>(null);
    const [finishedRounds, setFinishedRounds] = useState(0);
    const [resultTitle, setResultTitle] = useState("");
    const roundStartedAtRef = useRef(0);
    const questionShownAtRef = useRef(0);
    const responseMsSumRef = useRef(0);

    const columns = round?.columns ?? 3;
    const drawerWidth = getGridCellWidth(contentWidth, columns, GRID_GAP, 170);
    const drawerHeight = Math.round(drawerWidth * DRAWER_HEIGHT_RATIO);

    const currentQuestion = round?.questions[questionIndex] ?? null;
    const currentAnswer = currentQuestion
        ? answers.find(({ objectId }) => objectId === currentQuestion.object.id)
        : undefined;
    const correctCount = answers.filter(({ isCorrect }) => isCorrect).length;
    const objectCount = round?.questions.length ?? 0;

    const startRound = () => {
        setRound(buildPlacesRound(level));
        setQuestionIndex(0);
        setAnswers([]);
        setWrongCellIndex(null);
        setPhase("study");
        roundStartedAtRef.current = Date.now();
        responseMsSumRef.current = 0;
    };

    const finishStudy = () => {
        setPhase("recall");
        questionShownAtRef.current = Date.now();
    };

    const finishRound = (finalAnswers: IPlacesAnswer[]) => {
        if (!round) return;

        const isCorrect = finalAnswers.every((answer) => answer.isCorrect);

        recordRound.mutate({
            gameId: "places",
            level: round.level,
            measure: round.questions.length,
            isCorrect,
            responseMs: responseMsSumRef.current / round.questions.length,
            durationMs: Date.now() - roundStartedAtRef.current,
        });
        registerRoundResult(isCorrect);
        setFinishedRounds((count) => count + 1);
        setResultTitle(isCorrect ? getSuccessTitle() : getAlmostTitle());
        setPhase("result");

        if (isCorrect) playSuccessHaptic();
    };

    const goToNextQuestion = (answersSoFar: IPlacesAnswer[]) => {
        if (!round) return;

        setWrongCellIndex(null);

        if (questionIndex + 1 >= round.questions.length) {
            finishRound(answersSoFar);
            return;
        }

        setQuestionIndex(questionIndex + 1);
        questionShownAtRef.current = Date.now();
    };

    const getAnswerForCell = (cellIndex: number) => {
        const objectInCell = round?.cells[cellIndex];
        return objectInCell ? answers.find(({ objectId }) => objectId === objectInCell.id) : undefined;
    };

    const handleDrawerPress = (cellIndex: number) => {
        if (phase !== "recall" || !currentQuestion || currentAnswer || getAnswerForCell(cellIndex)) return;

        const isCorrect = cellIndex === currentQuestion.cellIndex;
        const nextAnswers = [...answers, { objectId: currentQuestion.object.id, isCorrect }];

        responseMsSumRef.current += Date.now() - questionShownAtRef.current;
        setAnswers(nextAnswers);

        if (isCorrect) {
            scheduleTimeout(() => goToNextQuestion(nextAnswers), NEXT_QUESTION_DELAY_MS);
            return;
        }

        setWrongCellIndex(cellIndex);
    };

    const getDrawerState = (cellIndex: number): TDrawerState => {
        if (phase === "study") return "open";

        const answerForCell = getAnswerForCell(cellIndex);

        if (phase === "result") {
            if (!answerForCell) return "open";
            return answerForCell.isCorrect ? "found" : "revealed";
        }

        if (answerForCell?.isCorrect) return "found";
        if (answerForCell) return cellIndex === currentQuestion?.cellIndex ? "revealed" : "open";
        if (cellIndex === wrongCellIndex) return "not-here";
        return "closed";
    };

    const footerByPhase: Record<TPlacesPhase, ReactNode> = {
        start: (
            <Button iconRight={{ icon: Play }} onPress={startRound} testID="places-start">
                Começar
            </Button>
        ),
        study: (
            <Button iconRight={{ icon: Check }} onPress={finishStudy} testID="places-finish-study">
                Já decorei
            </Button>
        ),
        recall:
            currentAnswer && !currentAnswer.isCorrect ? (
                <Button
                    iconRight={{ icon: ArrowRight }}
                    onPress={() => goToNextQuestion(answers)}
                    testID="places-next-question"
                >
                    Continuar
                </Button>
            ) : null,
        result: (
            <Button
                iconRight={{ icon: ArrowRight }}
                onPress={() => session.continueAfterRound(finishedRounds, startRound)}
                testID="places-continue"
            >
                {session.getContinueLabel(finishedRounds)}
            </Button>
        ),
    };

    const drawersGrid = round ? (
        <View className="flex-row flex-wrap justify-center" style={{ gap: GRID_GAP }}>
            {round.cells.map((objectInCell, cellIndex) => (
                <DrawerCell
                    key={`${round.level}-${cellIndex}`}
                    cellIndex={cellIndex}
                    object={objectInCell}
                    state={getDrawerState(cellIndex)}
                    width={drawerWidth}
                    height={drawerHeight}
                    isDisabled={phase !== "recall" || Boolean(currentAnswer)}
                    onPress={handleDrawerPress}
                />
            ))}
        </View>
    ) : null;

    return (
        <GameLayout
            gameId="places"
            roundLabel={session.getRoundLabel(finishedRounds, phase === "result")}
            level={round?.level ?? level}
            onExit={session.exitGame}
            footer={footerByPhase[phase]}
        >
            {phase === "start" ? <StartPanel gameId="places" /> : null}

            {phase === "study" && round ? (
                <View className="gap-4">
                    <View className="gap-1">
                        <SectionLabel>Veja onde ficou cada coisa</SectionLabel>
                        <Text className="font-sans text-[17px] leading-6 text-ink-soft">
                            Sem pressa. Depois as gavetas se fecham.
                        </Text>
                    </View>
                    {drawersGrid}
                </View>
            ) : null}

            {phase === "recall" && round && currentQuestion ? (
                <View className="gap-4">
                    <View className="flex-row items-center gap-4 rounded-2xl bg-surface p-4" style={shadows.card}>
                        <View className="h-16 w-16 items-center justify-center rounded-2xl bg-primary-500">
                            <currentQuestion.object.icon size={30} color="#FFFFFF" strokeWidth={1.8} />
                        </View>
                        <View className="flex-1 gap-0.5">
                            <SectionLabel>{`Objeto ${questionIndex + 1} de ${objectCount}`}</SectionLabel>
                            <Text className="font-bold text-[22px] leading-7 tracking-[-0.3px] text-ink">
                                {currentQuestion.object.whereQuestion}
                            </Text>
                        </View>
                    </View>
                    {drawersGrid}
                </View>
            ) : null}

            {phase === "result" && round ? (
                <RoundResult
                    isCorrect={correctCount === objectCount}
                    title={resultTitle}
                    detail={
                        correctCount === objectCount
                            ? `Você achou os ${objectCount} objetos de primeira.`
                            : `Você achou ${correctCount} de ${objectCount} objetos de primeira.`
                    }
                >
                    {drawersGrid}
                </RoundResult>
            ) : null}
        </GameLayout>
    );
};
