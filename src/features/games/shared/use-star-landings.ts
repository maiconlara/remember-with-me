import { useRef } from "react";

import { useReducedMotion } from "react-native-reanimated";

import { playSuccessHaptic, playTapHaptic } from "@/lib";

import { useScheduledTimeouts } from "@/shared/hooks";

import { isPerfectRound } from "./level-progress";
import { getStarLandingMs } from "./result-stars-timing";

/**
 * Vibration of the stars that land on the result of a round, one for each.
 * Phones set to reduce motion show the stars at once, with a single vibration.
 *
 * @param stars - Stars the round earned.
 * @returns `startStarLandings`, for the `onLayout` of the screen. It runs once.
 */
export const useStarLandings = (stars: number) => {
    const { scheduleTimeout } = useScheduledTimeouts();
    const isMotionReduced = useReducedMotion();
    const hasStartedRef = useRef(false);

    const landStar = (starIndex: number) => {
        const isLastOfPerfectRound = isPerfectRound(stars) && starIndex === stars - 1;
        if (isLastOfPerfectRound) {
            playSuccessHaptic();
            return;
        }
        playTapHaptic();
    };

    const startStarLandings = () => {
        if (hasStartedRef.current) return;
        hasStartedRef.current = true;

        if (isMotionReduced) {
            landStar(stars - 1);
            return;
        }

        for (let starIndex = 0; starIndex < stars; starIndex++) {
            scheduleTimeout(() => landStar(starIndex), getStarLandingMs(starIndex));
        }
    };

    return { startStarLandings };
};
