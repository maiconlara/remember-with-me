import { useState } from "react";

import { useLocalSearchParams, useRouter } from "expo-router";

import { useMarkDailySessionCompleted, useSaveCompletedTrainingSteps } from "@/services";

import { DAILY_SESSION_STEPS } from "./daily-session";
import { GAME_CATALOG } from "./game-catalog";

export type TGameSession = ReturnType<typeof useGameSession>;

/**
 * Connects a game screen to today's training. When the screen was opened as
 * a step of the training (`?step=N`), it exposes how many rounds to play and
 * moves on to the next game once they are done; otherwise the game is endless.
 * A game of the training counts as done as soon as its last round ends, even
 * when the player leaves before going to the next one.
 *
 * @param gameId - Game rendered by the screen.
 */
export const useGameSession = (gameId: TGameId) => {
    const router = useRouter();
    const { step } = useLocalSearchParams<{ step?: string }>();
    const markDailySessionCompleted = useMarkDailySessionCompleted();
    const saveCompletedTrainingSteps = useSaveCompletedTrainingSteps();
    const [finishedRounds, setFinishedRounds] = useState(0);

    const stepIndex = step === undefined ? -1 : Number(step);
    const currentStep = DAILY_SESSION_STEPS[stepIndex];
    const isTraining = currentStep?.gameId === gameId;
    const roundsGoal = isTraining ? currentStep.roundsGoal : null;
    const nextStep = isTraining ? DAILY_SESSION_STEPS[stepIndex + 1] : undefined;

    const hasReachedRoundsGoal = roundsGoal !== null && finishedRounds >= roundsGoal;

    const countFinishedRound = () => {
        const nextFinishedRounds = finishedRounds + 1;
        setFinishedRounds(nextFinishedRounds);
        if (nextFinishedRounds !== roundsGoal) return;

        if (nextStep) {
            saveCompletedTrainingSteps.mutate(stepIndex + 1);
            return;
        }
        markDailySessionCompleted.mutate();
    };

    /**
     * Starts the next round, or moves to the next game when the training goal of this one was reached.
     */
    const continueAfterRound = (startNextRound: () => void) => {
        if (!hasReachedRoundsGoal) {
            startNextRound();
            return;
        }

        if (!nextStep) {
            router.replace("/session/done");
            return;
        }

        router.replace({
            pathname: GAME_CATALOG[nextStep.gameId].pathname,
            params: { step: String(stepIndex + 1) },
        });
    };

    const getContinueLabel = (): string => {
        if (!hasReachedRoundsGoal) return "Próxima rodada";
        return nextStep ? "Próximo jogo" : "Concluir treino";
    };

    /**
     * Line under the name of the game while a round is played: the level and,
     * in the training, which round it is.
     */
    const describeRound = (level: number): string => {
        if (roundsGoal === null) return `Fase ${level}`;
        return `Fase ${level}, rodada ${Math.min(finishedRounds + 1, roundsGoal)} de ${roundsGoal}`;
    };

    const exitGame = () => {
        if (router.canGoBack()) {
            router.back();
            return;
        }

        router.replace("/");
    };

    return {
        isTraining,
        trainingGameLabel: `jogo ${stepIndex + 1} de ${DAILY_SESSION_STEPS.length}`,
        continueLabel: getContinueLabel(),
        countFinishedRound,
        continueAfterRound,
        describeRound,
        exitGame,
    };
};
