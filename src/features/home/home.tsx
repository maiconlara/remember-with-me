import { BackHandler, View } from "react-native";

import { useRouter } from "expo-router";

import { toDateKey } from "@/shared/utils";

import { useGetProgressHistory } from "@/services";

import { DAILY_SESSION_STEPS, GAME_CATALOG } from "@/features/games/shared";

import { MenuButton } from "./menu-button";
import { TitleScene } from "./title-scene";
import { CAN_EXIT_APP, MAX_MENU_WIDTH } from "./title-scene-layout";

/**
 * Title screen: painted scene with the mascot, the logo on top and the ways
 * in (daily training, free games and progress) at the bottom, plus a button
 * to leave the game on Android.
 */
export const Home = () => {
    const router = useRouter();
    const { data: history = {} } = useGetProgressHistory();

    const isTrainingDoneToday = history[toDateKey(new Date())]?.isDailySessionCompleted ?? false;

    const startTraining = () => {
        const firstStep = DAILY_SESSION_STEPS[0];
        router.push({ pathname: GAME_CATALOG[firstStep.gameId].pathname, params: { step: "0" } });
    };

    return (
        <TitleScene
            renderMenu={({ buttonHeight, buttonGap }) => (
                <View className="w-full" style={{ maxWidth: MAX_MENU_WIDTH, gap: buttonGap }}>
                    <MenuButton
                        label="Treino"
                        color="brick"
                        height={buttonHeight}
                        onPress={startTraining}
                        badgeLabel={isTrainingDoneToday ? "Feito hoje" : undefined}
                        testID="home-training"
                    />
                    <MenuButton
                        label="Jogos"
                        color="leaf"
                        height={buttonHeight}
                        onPress={() => router.push("/games")}
                        testID="home-games"
                    />
                    <MenuButton
                        label="Evolução"
                        color="sky"
                        height={buttonHeight}
                        onPress={() => router.push("/progress")}
                        testID="home-progress"
                    />
                    {CAN_EXIT_APP ? (
                        <MenuButton
                            label="Sair"
                            color="cream"
                            height={buttonHeight}
                            onPress={() => BackHandler.exitApp()}
                            testID="home-exit"
                        />
                    ) : null}
                </View>
            )}
        />
    );
};
