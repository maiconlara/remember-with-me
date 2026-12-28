import { useState } from "react";

import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { ArtPicture, Confetti } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useAndroidBackPress } from "@/shared/hooks";
import { toDateKey } from "@/shared/utils";

import { useGrantReward, useMarkTrainingPrizeReceived } from "@/services";

import { CloudSaveInvite } from "@/features/cloud-save";
import { DailyReminderInvite } from "@/features/daily-reminder";
import { TRAINING_PRIZE_PEANUTS, getTrainingProgress } from "@/features/games/shared";
import { countTrainingStreak } from "@/features/progress";
import { CelebrationScreen, FlyingPeanuts, PlayerStatusBar, useRewardCelebration } from "@/features/rewards";

import { TodayResults } from "./today-results";
import { TrainingPrize } from "./training-prize";

interface ITrainingCompletedProps {
    history: TProgressHistory;
}

const LARGEST_MASCOT_SIZE = 236;
const LARGEST_TITLE_SIZE = 38;
const SUN_SIZE = 46;
const TRAINING_PRIZE: TRewardAmounts = { peanuts: TRAINING_PRIZE_PEANUTS, experience: 0 };

/**
 * Celebration of a complete training: the best results of today, how many days
 * in a row the player came and the chest with the prize of the day, given only
 * once a day. The invitations to turn the reminder on and to save the progress
 * come after the prize.
 */
export const TrainingCompleted = ({ history }: ITrainingCompletedProps) => {
    const router = useRouter();
    const grantReward = useGrantReward();
    const markTrainingPrizeReceived = useMarkTrainingPrizeReceived();

    const today = new Date();
    const todayLog = history[toDateKey(today)];
    const [hadPrizeWaiting] = useState(() => getTrainingProgress(todayLog).hasPrizeWaiting);
    const [hasTakenPrize, setHasTakenPrize] = useState(false);

    const trainingStreak = countTrainingStreak(history, today);
    const completedTrainingDays = Object.values(history).filter((dayLog) => dayLog.isDailySessionCompleted).length;

    const {
        stageRef,
        peanutChipRef,
        peanutCounterRef,
        startCelebration,
        flightPath,
        playerLevel,
        landedPeanuts,
        haveAllPeanutsLanded,
        shownPeanuts,
    } = useRewardCelebration({ reward: TRAINING_PRIZE, startDelayMs: 0, isRewardSaved: false });

    const isPrizeWaiting = hadPrizeWaiting && !hasTakenPrize;
    const canShowInvites = !hadPrizeWaiting || haveAllPeanutsLanded;

    const goHome = () => router.dismissTo("/");
    useAndroidBackPress(goHome);

    const takePrize = () => {
        setHasTakenPrize(true);
        markTrainingPrizeReceived.mutate();
        grantReward(TRAINING_PRIZE);
        startCelebration();
    };

    return (
        <CelebrationScreen
            background="scenePark"
            mascotPose="trophy"
            largestMascotSize={LARGEST_MASCOT_SIZE}
            title="Treino completo!"
            largestTitleSize={LARGEST_TITLE_SIZE}
            stageRef={stageRef}
            statusBar={
                <PlayerStatusBar
                    playerLevel={playerLevel}
                    peanuts={shownPeanuts}
                    peanutLandingCount={landedPeanuts}
                    peanutIconRef={peanutCounterRef}
                />
            }
            shelf={
                isPrizeWaiting ? (
                    <Button variant="special" onPress={takePrize} testID="session-done-prize">
                        Receber prêmio
                    </Button>
                ) : (
                    <Button onPress={goHome} testID="session-done-home">
                        Voltar ao início
                    </Button>
                )
            }
            belowWindow={
                canShowInvites ? (
                    <>
                        <DailyReminderInvite />
                        <CloudSaveInvite completedTrainingDays={completedTrainingDays} />
                    </>
                ) : null
            }
            overlay={
                <>
                    <Confetti />
                    {flightPath ? <FlyingPeanuts path={flightPath} /> : null}
                </>
            }
        >
            <TodayResults dayLog={todayLog} />

            <View className="flex-row items-center justify-center gap-2.5">
                <ArtPicture artName="sun" size={SUN_SIZE} />
                <Text className="shrink font-display text-xl leading-7 text-outline" maxFontSizeMultiplier={1.2}>
                    {trainingStreak >= 2 ? `${trainingStreak} dias seguidos` : "Amanhã tem mais!"}
                </Text>
            </View>

            {hadPrizeWaiting ? <TrainingPrize isReceived={hasTakenPrize} peanutIconRef={peanutChipRef} /> : null}
        </CelebrationScreen>
    );
};
