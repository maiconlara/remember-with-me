import { View } from "react-native";

import { useRouter } from "expo-router";

import { DoorOpen, Settings } from "lucide-react-native";

import { BUTTON_DEPTH, Button, IconButton } from "@/shared/components/ui";
import { toDateKey } from "@/shared/utils";

import { useGetProgressHistory } from "@/services";

import { GoogleAccountButton, useInviteToSignIn } from "@/features/cloud-save";
import { DAILY_SESSION_STEPS, GAME_CATALOG } from "@/features/games/shared";

import { TitleScene } from "./title-scene";
import { CAN_EXIT_APP, MAX_MENU_WIDTH } from "./title-scene-layout";

const MAIN_BUTTON_WIDTH = "88%";

/**
 * Title screen: painted scene with the mascot, the logo on top and the menu at
 * the bottom. The daily training is the big button; free games and progress
 * sit under it, between the settings button and, on Android, the exit button.
 * The Google account button floats on the left, and a signed-out player is
 * invited to sign in when the game opens.
 */
export const Home = () => {
    const router = useRouter();
    const { data: history = {} } = useGetProgressHistory();
    const inviteToSignIn = useInviteToSignIn();

    const isTrainingDoneToday = history[toDateKey(new Date())]?.isDailySessionCompleted ?? false;

    const startTraining = () => {
        const firstStep = DAILY_SESSION_STEPS[0];
        router.push({ pathname: GAME_CATALOG[firstStep.gameId].pathname, params: { step: "0" } });
    };

    return (
        <TitleScene
            onLayout={inviteToSignIn}
            renderSideButton={({ sideButtonSize }) => (
                <GoogleAccountButton size={sideButtonSize} onPress={() => router.push("/google-account")} />
            )}
            renderMenu={({ mainButtonHeight, secondaryButtonHeight, sideButtonSize, buttonGap }) => (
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

                    <View className="flex-row items-center" style={{ gap: buttonGap }}>
                        <View style={{ width: sideButtonSize }}>
                            <IconButton
                                icon={Settings}
                                hasFilledIcon
                                accessibilityLabel="Ajustes"
                                size={sideButtonSize}
                                depth={BUTTON_DEPTH}
                                onPress={() => router.push("/settings")}
                                testID="home-settings"
                            />
                        </View>

                        <View className="flex-1" style={{ gap: buttonGap }}>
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

                        <View style={{ width: sideButtonSize }}>
                            {CAN_EXIT_APP ? (
                                <IconButton
                                    icon={DoorOpen}
                                    hasFilledIcon
                                    accessibilityLabel="Sair"
                                    size={sideButtonSize}
                                    depth={BUTTON_DEPTH}
                                    onPress={() => router.push("/exit")}
                                    testID="home-exit"
                                />
                            ) : null}
                        </View>
                    </View>
                </View>
            )}
        />
    );
};
