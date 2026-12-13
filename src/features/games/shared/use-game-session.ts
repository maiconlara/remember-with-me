import { useLocalSearchParams, useRouter } from "expo-router";

import { useMarkDailySessionCompleted } from "@/services";

import { DAILY_SESSION_STEPS } from "./daily-session";
import { GAME_CATALOG } from "./game-catalog";

/**
 * Connects a game screen to today's training. When the screen was opened as
 * a step of the training (`?step=N`), it exposes how many rounds to play and
 * moves on to the next game once they are done; otherwise the game is endless.
 *
 * @param gameId - Game rendered by the screen.
 */
export const useGameSession = (gameId: TGameId) => {
    const router = useRouter();
    const { step } = useLocalSearchParams<{ step?: string }>();
    const markDailySessionCompleted = useMarkDailySessionCompleted();

    const stepIndex = step === undefined ? -1 : Number(step);
    const currentStep = DAILY_SESSION_STEPS[stepIndex];
    const isSessionMode = currentStep?.gameId === gameId;
    const roundsGoal = isSessionMode ? currentStep.roundsGoal : null;
    const nextStep = isSessionMode ? DAILY_SESSION_STEPS[stepIndex + 1] : undefined;

    const hasReachedRoundsGoal = (finishedRounds: number) => roundsGoal !== null && finishedRounds >= roundsGoal;

    const goToNextSessionStep = () => {
        if (nextStep) {
            router.replace({
                pathname: GAME_CATALOG[nextStep.gameId].pathname,
                params: { step: String(stepIndex + 1) },
            });
            return;
        }

        markDailySessionCompleted.mutate();
        router.replace("/session/done");
    };

    const getContinueLabel = (finishedRounds: number): string => {
        if (!hasReachedRoundsGoal(finishedRounds)) return "Próxima rodada";
        return nextStep ? "Próximo jogo" : "Concluir treino";
    };

    /**
     * Starts the next round, or moves to the next game when the training goal of this one was reached.
     */
    const continueAfterRound = (finishedRounds: number, startNextRound: () => void) => {
        if (hasReachedRoundsGoal(finishedRounds)) {
            goToNextSessionStep();
            return;
        }

        startNextRound();
    };

    /**
     * Label of the round on screen. While a round result is shown it still
     * counts that round, so the number never runs ahead of what she sees.
     */
    const getRoundLabel = (finishedRounds: number, isShowingResult: boolean): string => {
        const roundNumber = Math.max(isShowingResult ? finishedRounds : finishedRounds + 1, 1);

        if (roundsGoal !== null) return `Rodada ${Math.min(roundNumber, roundsGoal)} de ${roundsGoal}`;
        return `Rodada ${roundNumber}`;
    };

    const exitGame = () => {
        if (router.canGoBack()) {
            router.back();
            return;
        }

        router.replace("/");
    };

    return {
        isSessionMode,
        getContinueLabel,
        continueAfterRound,
        getRoundLabel,
        exitGame,
    };
};
