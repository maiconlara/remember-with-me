import { ReactNode, useRef, useState } from "react";

import { Text, View, useWindowDimensions } from "react-native";

import { ArrowRight, Check, Play } from "lucide-react-native";

import { playSuccessHaptic } from "@/lib";

import { SectionLabel } from "@/shared/components";
import { Button, Chip } from "@/shared/components/ui";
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
import { NameOptionButton, type TNameOptionState } from "./name-option-button";
import { NamesHero } from "./names-hero";
import { NAMES_LEVELS } from "./names-levels";
import { type INamesRound, buildNamesRound } from "./names-round";
import { PersonCard } from "./person-card";
import { PersonPhoto } from "./person-photo";

type TNamesPhase = "start" | "study" | "recall" | "result";

interface INamesAnswer {
    personId: string;
    chosenName: string;
    isCorrect: boolean;
}

interface INamesGameProps {
    savedLevelState: TGameLevelState;
}

const GRID_GAP = 12;
const WIDE_LAYOUT_MIN_WIDTH = 560;
const NEXT_QUESTION_DELAY_MS = 900;
const MAX_RECALL_AVATAR_SIZE = 240;
const MAX_OPTIONS_IN_ONE_COLUMN = 4;

export const NamesGame = ({ savedLevelState }: INamesGameProps) => {
    const session = useGameSession("names");
    const recordRound = useRecordRound();
    const { level, registerRoundResult } = useAdaptiveLevel({
        gameId: "names",
        savedLevelState,
        maxLevel: NAMES_LEVELS.length,
    });
    const { scheduleTimeout } = useScheduledTimeouts();
    const contentWidth = useContentWidth();
    const { height: windowHeight } = useWindowDimensions();

    const [phase, setPhase] = useState<TNamesPhase>("start");
    const [round, setRound] = useState<INamesRound | null>(null);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<INamesAnswer[]>([]);
    const [finishedRounds, setFinishedRounds] = useState(0);
    const [resultTitle, setResultTitle] = useState("");
    const roundStartedAtRef = useRef(0);
    const questionShownAtRef = useRef(0);
    const responseMsSumRef = useRef(0);

    const isWideLayout = contentWidth >= WIDE_LAYOUT_MIN_WIDTH;
    const studyColumns = isWideLayout ? 4 : 2;
    const studyCardWidth = getGridCellWidth(contentWidth, studyColumns, GRID_GAP, 220);
    const recallAvatarSize = Math.min(contentWidth * 0.55, windowHeight * 0.27, MAX_RECALL_AVATAR_SIZE);

    const currentQuestion = round?.questions[questionIndex] ?? null;
    const isOptionsInOneColumn = (currentQuestion?.options.length ?? 0) <= MAX_OPTIONS_IN_ONE_COLUMN;
    const optionWidth = isOptionsInOneColumn ? contentWidth : getGridCellWidth(contentWidth, 2, GRID_GAP, 340);
    const currentAnswer = currentQuestion
        ? answers.find(({ personId }) => personId === currentQuestion.person.id)
        : undefined;
    const correctCount = answers.filter(({ isCorrect }) => isCorrect).length;

    const startRound = () => {
        setRound(buildNamesRound(level));
        setQuestionIndex(0);
        setAnswers([]);
        setPhase("study");
        roundStartedAtRef.current = Date.now();
        responseMsSumRef.current = 0;
    };

    const finishStudy = () => {
        setPhase("recall");
        questionShownAtRef.current = Date.now();
    };

    const finishRound = (finalAnswers: INamesAnswer[]) => {
        if (!round) return;

        const isCorrect = finalAnswers.every((answer) => answer.isCorrect);
        const now = Date.now();

        recordRound.mutate({
            gameId: "names",
            level: round.level,
            measure: round.people.length,
            isCorrect,
            responseMs: responseMsSumRef.current / round.questions.length,
            durationMs: now - roundStartedAtRef.current,
        });
        registerRoundResult(isCorrect);
        setFinishedRounds((count) => count + 1);
        setResultTitle(isCorrect ? getSuccessTitle() : getAlmostTitle());
        setPhase("result");

        if (isCorrect) playSuccessHaptic();
    };

    const goToNextQuestion = (answersSoFar: INamesAnswer[]) => {
        if (!round) return;

        if (questionIndex + 1 >= round.questions.length) {
            finishRound(answersSoFar);
            return;
        }

        setQuestionIndex(questionIndex + 1);
        questionShownAtRef.current = Date.now();
    };

    const handleOptionPress = (chosenName: string) => {
        if (!currentQuestion || currentAnswer) return;

        const isCorrect = chosenName === currentQuestion.person.name;
        const nextAnswers = [...answers, { personId: currentQuestion.person.id, chosenName, isCorrect }];

        responseMsSumRef.current += Date.now() - questionShownAtRef.current;
        setAnswers(nextAnswers);

        if (isCorrect) {
            scheduleTimeout(() => goToNextQuestion(nextAnswers), NEXT_QUESTION_DELAY_MS);
        }
    };

    const getOptionState = (optionName: string): TNameOptionState => {
        if (!currentQuestion || !currentAnswer) return "idle";
        if (optionName === currentQuestion.person.name) return "correct";
        if (optionName === currentAnswer.chosenName) return "chosen-wrong";
        return "dimmed";
    };

    const footerByPhase: Record<TNamesPhase, ReactNode> = {
        start: (
            <Button iconRight={{ icon: Play }} onPress={startRound} testID="names-start">
                Começar
            </Button>
        ),
        study: (
            <Button iconRight={{ icon: Check }} onPress={finishStudy} testID="names-finish-study">
                Já decorei
            </Button>
        ),
        recall:
            currentAnswer && !currentAnswer.isCorrect ? (
                <Button
                    iconRight={{ icon: ArrowRight }}
                    onPress={() => goToNextQuestion(answers)}
                    testID="names-next-question"
                >
                    Continuar
                </Button>
            ) : null,
        result: (
            <Button
                iconRight={{ icon: ArrowRight }}
                onPress={() => session.continueAfterRound(finishedRounds, startRound)}
                testID="names-continue"
            >
                {session.getContinueLabel(finishedRounds)}
            </Button>
        ),
    };

    return (
        <GameLayout
            gameId="names"
            roundLabel={session.getRoundLabel(finishedRounds, phase === "result")}
            level={round?.level ?? level}
            onExit={session.exitGame}
            footer={footerByPhase[phase]}
        >
            {phase === "start" ? <StartPanel gameId="names" hero={<NamesHero />} /> : null}

            {phase === "study" && round ? (
                <View className="gap-4">
                    <View className="gap-1">
                        <SectionLabel>Decore o nome de cada pessoa</SectionLabel>
                        <Text className="font-sans text-[17px] leading-6 text-ink-soft">
                            Sem pressa. Quando tiver decorado, toque em Já decorei.
                        </Text>
                    </View>

                    <View className="flex-row flex-wrap" style={{ gap: GRID_GAP }}>
                        {round.people.map((person) => (
                            <PersonCard key={person.id} person={person} width={studyCardWidth} />
                        ))}
                    </View>
                </View>
            ) : null}

            {phase === "recall" && round && currentQuestion ? (
                <View className="gap-5">
                    <View className="items-center gap-3 rounded-2xl bg-surface px-4 py-5" style={shadows.card}>
                        <SectionLabel>{`Pessoa ${questionIndex + 1} de ${round.questions.length}`}</SectionLabel>
                        <PersonPhoto photo={currentQuestion.person.photo} size={recallAvatarSize} />
                        <Text className="text-center font-bold text-[26px] tracking-[-0.5px] text-ink">
                            Qual é o nome?
                        </Text>
                    </View>

                    <View className="flex-row flex-wrap justify-center" style={{ gap: GRID_GAP }}>
                        {currentQuestion.options.map((optionName) => (
                            <NameOptionButton
                                key={optionName}
                                name={optionName}
                                width={optionWidth}
                                state={getOptionState(optionName)}
                                isDisabled={Boolean(currentAnswer)}
                                onPress={handleOptionPress}
                            />
                        ))}
                    </View>
                </View>
            ) : null}

            {phase === "result" && round ? (
                <RoundResult
                    isCorrect={correctCount === round.people.length}
                    title={resultTitle}
                    detail={
                        correctCount === round.people.length
                            ? `Você lembrou os ${round.people.length} nomes.`
                            : `Você lembrou ${correctCount} de ${round.people.length} nomes.`
                    }
                >
                    <View className="gap-3 rounded-2xl bg-surface p-4" style={shadows.card}>
                        <SectionLabel>Quem era quem</SectionLabel>

                        {round.people.map((person) => {
                            const answer = answers.find(({ personId }) => personId === person.id);

                            return (
                                <View key={person.id} className="flex-row items-center gap-3.5">
                                    <PersonPhoto photo={person.photo} size={52} isRound />
                                    <View className="flex-1">
                                        <Text className="font-bold text-lg text-ink">{person.name}</Text>
                                        {answer && !answer.isCorrect ? (
                                            <Text className="font-sans text-[15px] text-ink-soft">
                                                Você escolheu {answer.chosenName}
                                            </Text>
                                        ) : null}
                                    </View>
                                    <Chip
                                        label={answer?.isCorrect ? "Lembrou" : "Errou"}
                                        tone={answer?.isCorrect ? "green" : "red"}
                                        hasDot
                                    />
                                </View>
                            );
                        })}
                    </View>
                </RoundResult>
            ) : null}
        </GameLayout>
    );
};
