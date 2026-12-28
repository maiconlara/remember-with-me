import { useState } from "react";

import { useGrantReward, useSaveGameLevel } from "@/services";

import { getRoundReward } from "@/features/rewards";

import { type IAdaptiveLevelStep, clampLevelState, getNextLevelStep } from "./adaptive-level";
import { addRoundToLevelProgress, applyChosenLevelRound, isLevelUnlocked, isPerfectRound } from "./level-progress";

interface IUseGameLevelOptions {
    gameId: TGameId;
    savedLevelState: TGameLevelState;
    maxLevel: number;
    canChooseLevel: boolean;
}

/**
 * Holds the level of a game during play and saves every change.
 *
 * In the daily training the level adapts to each result on its own. In free
 * play (`canChooseLevel`) the player picks any unlocked level and, when a
 * round opens the next level, that level is offered.
 *
 * @returns The level of the next round, the saved progress (stars and
 *          unlocked levels), `chooseLevel` and `registerRoundResult`, which
 *          applies the stars of the level just played and gives its reward.
 */
export const useGameLevel = ({ gameId, savedLevelState, maxLevel, canChooseLevel }: IUseGameLevelOptions) => {
    const saveGameLevel = useSaveGameLevel();
    const grantReward = useGrantReward();

    const [levelStep, setLevelStep] = useState<IAdaptiveLevelStep>(() => ({
        levelState: clampLevelState(savedLevelState, maxLevel),
        correctStreak: 0,
    }));
    const [chosenLevel, setChosenLevel] = useState(levelStep.levelState.highestUnlockedLevel);

    const { levelState } = levelStep;
    const level = canChooseLevel ? chosenLevel : levelState.level;

    const storeLevelStep = (nextStep: IAdaptiveLevelStep) => {
        setLevelStep(nextStep);
        saveGameLevel.mutate({ gameId, levelState: nextStep.levelState });
    };

    const chooseLevel = (nextLevel: number) => {
        if (isLevelUnlocked(levelState, nextLevel)) setChosenLevel(nextLevel);
    };

    const registerRoundResult = (roundStars: number) => {
        grantReward(getRoundReward({ level, stars: roundStars, isVictory: isPerfectRound(roundStars) }));

        if (canChooseLevel) {
            const chosenLevelRound = applyChosenLevelRound(levelState, level, roundStars, maxLevel);

            storeLevelStep({ ...levelStep, levelState: chosenLevelRound.levelState });
            setChosenLevel(chosenLevelRound.nextLevel);
            return;
        }

        const adaptiveStep = getNextLevelStep(levelStep, isPerfectRound(roundStars), maxLevel);

        storeLevelStep({
            ...adaptiveStep,
            levelState: addRoundToLevelProgress(adaptiveStep.levelState, level, roundStars, maxLevel),
        });
    };

    return { level, levelState, chooseLevel, registerRoundResult };
};
