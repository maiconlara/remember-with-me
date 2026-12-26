import { View } from "react-native";

import { useRouter } from "expo-router";

import { Button } from "@/shared/components/ui";
import { toDateKey } from "@/shared/utils";

import { useGetProgressHistory, useGetRewardTotals } from "@/services";

import { useInviteToSignIn } from "@/features/cloud-save";
import { DAILY_SESSION_STEPS, GAME_CATALOG } from "@/features/games/shared";
import { PlayerStatusBar, getPlayerLevel } from "@/features/rewards";

import { HomeBottomBar } from "./home-bottom-bar";
import { TitleScene } from "./title-scene";
import { MAX_MENU_WIDTH } from "./title-scene-layout";

const MAIN_BUTTON_WIDTH = "88%";
const SECONDARY_BUTTONS_WIDTH = "72%";

/**
 * Title screen: painted scene with the mascot, the player level and the
 * peanuts on top, the menu under the mascot and a bar at the bottom with the
 * account, the shop, the settings and the exit. The daily training is the big
 * button; free games and progress sit under it. A signed-out player is invited
 * to sign in when the game opens.
 */
export const Home = () => {
    const router = useRouter();
    const { data: history = {} } = useGetProgressHistory();
    const { data: rewardTotals } = useGetRewardTotals();
    const inviteToSignIn = useInviteToSignIn();

    const isTrainingDoneToday = history[toDateKey(new Date())]?.isDailySessionCompleted ?? false;

    const startTraining = () => {
        const firstStep = DAILY_SESSION_STEPS[0];
        router.push({ pathname: GAME_CATALOG[firstStep.gameId].pathname, params: { step: "0" } });
    };

    return (
        <TitleScene
            onLayout={inviteToSignIn}
            renderHeader={() =>
                rewardTotals ? (
                    <PlayerStatusBar
                        playerLevel={getPlayerLevel(rewardTotals.experience)}
                        peanuts={rewardTotals.peanuts}
                    />
                ) : null
            }
            renderMenu={({ mainButtonHeight, secondaryButtonHeight, buttonGap }) => (
                <View className="w-full" style={{ maxWidth: MAX_MENU_WIDTH, gap: buttonGap }}>
                    <View className="self-center" style={{ width: MAIN_BUTTON_WIDTH }}>
                        <Button
                            height={mainButtonHeight}
                            onPress={startTraining}
                            badgeLabel={isTrainingDoneToday ? "Feito hoje" : undefined}
                            testID="home-training"
                        >
                            Treino
                        </Button>
                    </View>

                    <View className="self-center" style={{ width: SECONDARY_BUTTONS_WIDTH, gap: buttonGap }}>
                        <Button
                            height={secondaryButtonHeight}
                            onPress={() => router.push("/games")}
                            testID="home-games"
                        >
                            Jogos
                        </Button>
                        <Button
                            height={secondaryButtonHeight}
                            onPress={() => router.push("/progress")}
                            testID="home-progress"
                        >
                            Evolução
                        </Button>
                    </View>
                </View>
            )}
            renderBottomBar={({ bottomBarIconSize }) => <HomeBottomBar iconSize={bottomBarIconSize} />}
        />
    );
};
