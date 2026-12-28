import { useCallback } from "react";

import { useFocusEffect } from "expo-router";

import { resumeMusicAfterRound, silenceMusicForRound } from "@/lib";

/**
 * Keeps the background music silent while a round runs on the screen in front,
 * and brings it back when the round ends or the player leaves it.
 *
 * @param isRoundRunning - Whether the player is memorizing or answering.
 */
export const useSilenceMusicDuringRound = (isRoundRunning: boolean) => {
    useFocusEffect(
        useCallback(() => {
            if (!isRoundRunning) return undefined;

            silenceMusicForRound();
            return resumeMusicAfterRound;
        }, [isRoundRunning]),
    );
};
