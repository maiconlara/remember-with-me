import { View } from "react-native";

import { useRouter } from "expo-router";

import { useGetTodayKey } from "@/shared/hooks";

import { useGetProgressHistory } from "@/services";

import { HomeGoogleAccountButton, useInviteToSignIn } from "@/features/cloud-save";
import { DAILY_SESSION_STEPS, GAME_CATALOG, getTrainingProgress } from "@/features/games/shared";
import { MainTabBar } from "@/features/main-tabs";
import { PLAYER_STATUS_HEADER_MAX_WIDTH, PlayerStatusHeader } from "@/features/rewards";

import { TitleScene } from "./title-scene";
import { TrainingBoard } from "./training-board";

/**
 * Title screen: painted scene with the mascot, the player level and the
 * peanuts on top with the button of the Google account under them, the board of
 * the daily training under the mascot and the bar with the tabs. The training goes on from the first game still to do today. A
 * signed-out player is invited to sign in when the game opens.
 */
export const Home = () => {
    const router = useRouter();
    const todayKey = useGetTodayKey();
    const { data: history = {} } = useGetProgressHistory();
    const inviteToSignIn = useInviteToSignIn();

    const trainingProgress = getTrainingProgress(history[todayKey]);

    const continueTraining = () => {
        if (trainingProgress.hasPrizeWaiting) {
            router.push("/session/done");
            return;
        }

        const stepIndex = trainingProgress.isCompleted ? 0 : trainingProgress.completedSteps;
        const { gameId } = DAILY_SESSION_STEPS[stepIndex];
        router.push({ pathname: GAME_CATALOG[gameId].pathname, params: { step: String(stepIndex) } });
    };

    return (
        <TitleScene
            onLayout={inviteToSignIn}
            header={
                <>
                    <PlayerStatusHeader />
                    <View className="w-full items-center px-5 pt-2.5">
                        <View
                            className="w-full flex-row"
                            style={{ maxWidth: PLAYER_STATUS_HEADER_MAX_WIDTH }}
                            pointerEvents="box-none"
                        >
                            <HomeGoogleAccountButton />
                        </View>
                    </View>
                </>
            }
            renderBoard={() => (
                <TrainingBoard trainingProgress={trainingProgress} onContinueTraining={continueTraining} />
            )}
            renderBottomBar={() => <MainTabBar screenTab="home" />}
        />
    );
};
