import { type RefObject, useRef, useState } from "react";

import type { HostInstance } from "react-native";

import { useReducedMotion } from "react-native-reanimated";

import { playLevelUpSound, playPeanutShowerSound, playSuccessHaptic, playTapHaptic } from "@/lib";

import { useScheduledTimeouts } from "@/shared/hooks";

import { useGetPeanutBalance, useGetRewardTotals } from "@/services";

import type { IPeanutFlightPath, IPoint } from "./flying-peanuts";
import { FLYING_PEANUT_COUNT, getPeanutLandingMs } from "./peanut-shower-timing";
import { type IPlayerLevel, getExperienceBarSteps, getPlayerLevel } from "./player-level";
import { EXPERIENCE_FILL_MS } from "./player-status-bar";

interface IUseRewardCelebrationOptions {
    reward: TRewardAmounts;
    startDelayMs: number;
    isRewardSaved: boolean;
}

interface IMeasuredFrame extends IPoint {
    width: number;
    height: number;
}

const CHIPS_POP_IN_MS = 520;
const PAUSE_BEFORE_EXPERIENCE_MS = 160;
const EMPTY_BAR_MS = 90;
const NO_REWARD: TRewardAmounts = { peanuts: 0, experience: 0 };

const measureFrame = (viewRef: RefObject<HostInstance | null>): Promise<IMeasuredFrame | null> =>
    new Promise((resolve) => {
        if (!viewRef.current) {
            resolve(null);
            return;
        }
        viewRef.current.measureInWindow((x, y, width, height) => resolve({ x, y, width, height }));
    });

const getCenterInside = (frame: IMeasuredFrame, stage: IMeasuredFrame): IPoint => ({
    x: frame.x - stage.x + frame.width / 2,
    y: frame.y - stage.y + frame.height / 2,
});

/**
 * Runs the show of a reward. The counters start from what the player had
 * before it: the peanuts burst out of the card and fall one by one into the
 * counter, with sound and vibration, then the experience bar fills and, if it
 * gets to the end, the player goes up a level. Phones set to reduce motion skip
 * straight to the final amounts.
 *
 * @param options.reward - What the player won.
 * @param options.startDelayMs - How long the show waits before the chips pop in.
 * @param options.isRewardSaved - Whether the totals already count the reward
 *             when the screen opens, as they do after a round.
 * @returns Refs of the views the peanuts fly between, the amounts to show at
 *          each moment and `startCelebration`, which runs only once.
 */
export const useRewardCelebration = ({ reward, startDelayMs, isRewardSaved }: IUseRewardCelebrationOptions) => {
    const { data: rewardTotals = reward } = useGetRewardTotals();
    const peanutBalance = useGetPeanutBalance();
    const { scheduleTimeout } = useScheduledTimeouts();
    const isMotionReduced = useReducedMotion();

    const [totalsBefore] = useState<TRewardAmounts>(() => {
        const alreadyCounted = isRewardSaved ? reward : NO_REWARD;

        return {
            peanuts: Math.max(peanutBalance - alreadyCounted.peanuts, 0),
            experience: Math.max(rewardTotals.experience - alreadyCounted.experience, 0),
        };
    });
    const [landedPeanuts, setLandedPeanuts] = useState(0);
    const [playerLevel, setPlayerLevel] = useState<IPlayerLevel>(() => getPlayerLevel(totalsBefore.experience));
    const [flightPath, setFlightPath] = useState<IPeanutFlightPath | null>(null);

    const stageRef = useRef<HostInstance>(null);
    const peanutChipRef = useRef<HostInstance>(null);
    const peanutCounterRef = useRef<HostInstance>(null);
    const hasStartedRef = useRef(false);

    const levelBefore = getPlayerLevel(totalsBefore.experience).level;
    const hasPeanuts = reward.peanuts > 0;

    const showExperienceStep = (experienceStep: IPlayerLevel) => {
        setPlayerLevel(experienceStep);
        if (experienceStep.level === levelBefore || experienceStep.levelExperience > 0) return;

        playLevelUpSound();
        playSuccessHaptic();
    };

    const scheduleExperience = (startMs: number) => {
        const [firstStep, emptyNextLevelStep, leftoverStep] = getExperienceBarSteps(
            totalsBefore.experience,
            totalsBefore.experience + reward.experience,
        );

        scheduleTimeout(() => showExperienceStep(firstStep), startMs);
        if (!emptyNextLevelStep) return;

        const levelUpMs = startMs + EXPERIENCE_FILL_MS;
        scheduleTimeout(() => showExperienceStep(emptyNextLevelStep), levelUpMs);
        scheduleTimeout(() => setPlayerLevel(leftoverStep), levelUpMs + EMPTY_BAR_MS);
    };

    const landPeanut = () => {
        setLandedPeanuts((count) => count + 1);
        playTapHaptic();
    };

    const startPeanutShower = async () => {
        playPeanutShowerSound();
        for (let order = 0; order < FLYING_PEANUT_COUNT; order++) {
            scheduleTimeout(landPeanut, getPeanutLandingMs(order));
        }

        const [stage, chip, counter] = await Promise.all([
            measureFrame(stageRef),
            measureFrame(peanutChipRef),
            measureFrame(peanutCounterRef),
        ]);
        if (!stage || !chip || !counter) return;

        setFlightPath({ start: getCenterInside(chip, stage), end: getCenterInside(counter, stage) });
    };

    const showFinalAmounts = () => {
        const experienceSteps = getExperienceBarSteps(
            totalsBefore.experience,
            totalsBefore.experience + reward.experience,
        );

        setLandedPeanuts(FLYING_PEANUT_COUNT);
        setPlayerLevel(experienceSteps[experienceSteps.length - 1]);
    };

    const startCelebration = () => {
        if (hasStartedRef.current) return;
        hasStartedRef.current = true;

        if (isMotionReduced) {
            if (hasPeanuts) playPeanutShowerSound();
            scheduleTimeout(showFinalAmounts, startDelayMs + (hasPeanuts ? getPeanutLandingMs(0) : 0));
            return;
        }

        const chipsShownMs = startDelayMs + CHIPS_POP_IN_MS;
        if (!hasPeanuts) {
            scheduleExperience(chipsShownMs);
            return;
        }

        const lastLandingMs = chipsShownMs + getPeanutLandingMs(FLYING_PEANUT_COUNT - 1);
        scheduleTimeout(startPeanutShower, chipsShownMs);
        scheduleExperience(lastLandingMs + PAUSE_BEFORE_EXPERIENCE_MS);
    };

    return {
        stageRef,
        peanutChipRef,
        peanutCounterRef,
        startCelebration,
        flightPath,
        playerLevel,
        hasLeveledUp: playerLevel.level > levelBefore,
        landedPeanuts,
        haveAllPeanutsLanded: landedPeanuts === FLYING_PEANUT_COUNT,
        shownPeanuts: totalsBefore.peanuts + Math.round((reward.peanuts * landedPeanuts) / FLYING_PEANUT_COUNT),
    };
};
