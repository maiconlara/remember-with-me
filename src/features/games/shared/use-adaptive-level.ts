import { useState } from "react";

import { useSaveGameLevel } from "@/services";

import { type IAdaptiveLevelStep, clampLevelState, getNextLevelStep } from "./adaptive-level";

interface IUseAdaptiveLevelOptions {
    gameId: TGameId;
    savedLevelState: TGameLevelState;
    maxLevel: number;
}

/**
 * Holds the difficulty of a game during play and saves every change.
 *
 * @returns The level of the next round and `registerRoundResult`, which
 *          applies a finished round to it.
 */
export const useAdaptiveLevel = ({ gameId, savedLevelState, maxLevel }: IUseAdaptiveLevelOptions) => {
    const saveGameLevel = useSaveGameLevel();

    const [levelStep, setLevelStep] = useState<IAdaptiveLevelStep>(() => ({
        levelState: clampLevelState(savedLevelState, maxLevel),
        correctStreak: 0,
    }));

    const registerRoundResult = (isCorrect: boolean) => {
        const nextStep = getNextLevelStep(levelStep, isCorrect, maxLevel);

        setLevelStep(nextStep);
        saveGameLevel.mutate({ gameId, levelState: nextStep.levelState });
    };

    return { level: levelStep.levelState.level, registerRoundResult };
};
