import { useRef, useState } from "react";

import { BundledImage, type TProgressDotState } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useScheduledTimeouts } from "@/shared/hooks";

import { useRecordRound } from "@/services";

import {
    GameLayout,
    GameStartScreen,
    type IResultPicture,
    ResultPictures,
    RoundResult,
    useGameAreaHeight,
    useGameLevel,
    useGameSession,
} from "../shared";
import { NAMES_LEVELS } from "./names-levels";
import { NamesQuestion } from "./names-question";
import { type INamesRound, buildNamesRound } from "./names-round";
import { getNamesRoundStars } from "./names-stars";
import { NamesStudy } from "./names-study";

type TNamesPhase = "start" | "study" | "recall" | "result";

interface INamesAnswer {
    personId: string;
    chosenName: string;
    isCorrect: boolean;
}

interface INamesGameProps {
    savedLevelState: TGameLevelState;
}

const NEXT_QUESTION_DELAY_MS = 900;
const RESULT_PHOTO_SIZE = 62;

/**
 * Names and faces: the player looks at portraits with their names, then picks
 * the name of each face.
 */
export const NamesGame = ({ savedLevelState }: INamesGameProps) => {
    const session = useGameSession("names");
    const recordRound = useRecordRound();
    const { level, levelState, chooseLevel, registerRoundResult } = useGameLevel({
        gameId: "names",
        savedLevelState,
        maxLevel: NAMES_LEVELS.length,
        canChooseLevel: !session.isTraining,
    });
    const { scheduleTimeout, clearScheduledTimeouts } = useScheduledTimeouts();
    const { gameAreaHeight, storeGameAreaHeight } = useGameAreaHeight();

    const [phase, setPhase] = useState<TNamesPhase>("start");
    const [round, setRound] = useState<INamesRound | null>(null);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<INamesAnswer[]>([]);
    const roundStartedAtRef = useRef(0);
    const questionShownAtRef = useRef(0);
    const responseMsSumRef = useRef(0);

    const showLevels = () => {
        clearScheduledTimeouts();
        setPhase("start");
    };

    const playLevel = (levelToPlay: number) => {
        chooseLevel(levelToPlay);
        setRound(buildNamesRound(levelToPlay));
        setQuestionIndex(0);
        setAnswers([]);
        setPhase("study");
        roundStartedAtRef.current = Date.now();
        responseMsSumRef.current = 0;
    };

    if (phase === "start" || !round) {
        return (
            <GameStartScreen
                gameId="names"
                session={session}
                levelState={levelState}
                selectedLevel={level}
                onSelectLevel={chooseLevel}
                onStart={() => playLevel(level)}
            />
        );
    }

    const peopleCount = round.people.length;
    const correctCount = answers.filter(({ isCorrect }) => isCorrect).length;

    if (phase === "result") {
        const pictures: IResultPicture[] = round.people.map(({ id, name, photo }) => ({
            id,
            name,
            isRight: answers.some(({ personId, isCorrect }) => personId === id && isCorrect),
            picture: (
                <BundledImage
                    source={photo}
                    contentFit="cover"
                    style={{ flex: 1, borderRadius: RESULT_PHOTO_SIZE / 2, borderWidth: 3, borderColor: "#4A2511" }}
                    accessible={false}
                />
            ),
        }));

        return (
            <RoundResult
                gameId="names"
                session={session}
                playedLevel={round.level}
                nextLevel={level}
                stars={getNamesRoundStars(answers)}
                detail={
                    correctCount === peopleCount
                        ? `Você lembrou os ${peopleCount} nomes.`
                        : `Você lembrou ${correctCount} dos ${peopleCount} nomes.`
                }
                onPlayLevel={playLevel}
                onShowLevels={showLevels}
            >
                <ResultPictures pictures={pictures} pictureSize={RESULT_PHOTO_SIZE} />
            </RoundResult>
        );
    }

    const currentQuestion = round.questions[questionIndex];
    const currentAnswer = answers.find(({ personId }) => personId === currentQuestion.person.id);

    const finishStudy = () => {
        setPhase("recall");
        questionShownAtRef.current = Date.now();
    };

    const finishRound = (finalAnswers: INamesAnswer[]) => {
        recordRound.mutate({
            gameId: "names",
            level: round.level,
            measure: peopleCount,
            isCorrect: finalAnswers.every(({ isCorrect }) => isCorrect),
            responseMs: responseMsSumRef.current / round.questions.length,
            durationMs: Date.now() - roundStartedAtRef.current,
        });
        registerRoundResult(getNamesRoundStars(finalAnswers));
        session.countFinishedRound();
        setPhase("result");
    };

    const goToNextQuestion = (answersSoFar: INamesAnswer[]) => {
        if (questionIndex + 1 >= round.questions.length) {
            finishRound(answersSoFar);
            return;
        }

        setQuestionIndex(questionIndex + 1);
        questionShownAtRef.current = Date.now();
    };

    const chooseName = (chosenName: string) => {
        if (currentAnswer) return;

        const isCorrect = chosenName === currentQuestion.person.name;
        const nextAnswers = [...answers, { personId: currentQuestion.person.id, chosenName, isCorrect }];

        responseMsSumRef.current += Date.now() - questionShownAtRef.current;
        setAnswers(nextAnswers);

        if (isCorrect) scheduleTimeout(() => goToNextQuestion(nextAnswers), NEXT_QUESTION_DELAY_MS);
    };

    const getDotState = (dotIndex: number): TProgressDotState => {
        const answer = answers[dotIndex];
        if (answer) return answer.isCorrect ? "right" : "missed";
        return dotIndex === questionIndex ? "current" : "pending";
    };

    const isWaitingToContinue = phase === "recall" && currentAnswer?.isCorrect === false;

    const goForward = () => {
        if (phase === "study") finishStudy();
        else goToNextQuestion(answers);
    };

    return (
        <GameLayout
            gameId="names"
            subtitle={session.describeRound(round.level)}
            level={round.level}
            isTraining={session.isTraining}
            phaseKey={phase === "study" ? "study" : `question-${questionIndex}`}
            onGoBack={session.isTraining ? session.exitGame : showLevels}
            goBackLabel={session.isTraining ? "Sair do treino" : "Voltar às fases"}
            shelf={
                phase === "study" || isWaitingToContinue ? (
                    <Button
                        onPress={goForward}
                        testID={phase === "study" ? "names-finish-study" : "names-next-question"}
                    >
                        {phase === "study" ? "Já decorei" : "Continuar"}
                    </Button>
                ) : null
            }
            onContentAreaHeightChange={storeGameAreaHeight}
        >
            {phase === "study" ? (
                <NamesStudy people={round.people} availableHeight={gameAreaHeight} />
            ) : (
                <NamesQuestion
                    question={currentQuestion}
                    chosenName={currentAnswer?.chosenName ?? null}
                    dots={round.questions.map((_, dotIndex) => getDotState(dotIndex))}
                    questionNumber={questionIndex + 1}
                    availableHeight={gameAreaHeight}
                    onChooseName={chooseName}
                />
            )}
        </GameLayout>
    );
};
