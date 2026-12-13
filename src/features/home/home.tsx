import { Image, StyleSheet, View, useWindowDimensions } from "react-native";

import { useRouter } from "expo-router";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ART, LOGO_ASPECT_RATIO } from "@/shared/art";
import { toDateKey } from "@/shared/utils";

import { useGetProgressHistory } from "@/services";

import { DAILY_SESSION_STEPS, GAME_CATALOG } from "@/features/games/shared";

import { getHomeSceneFrame } from "./home-scene";
import { MENU_BUTTON_DEPTH, MENU_BUTTON_HEIGHT, MenuButton } from "./menu-button";

const MAX_SCENE_ASPECT_RATIO = 0.75;
const MAX_LOGO_WIDTH = 440;
const LOGO_WIDTH_RATIO = 0.84;
const LOGO_HEIGHT_RATIO = 0.24;
const LOGO_TOP_GAP = 12;
const MAX_BUTTONS_WIDTH = 420;
const BUTTON_GAP = 20;
const BUTTONS_BOTTOM_GAP = 24;
const MENU_BUTTON_COUNT = 3;

const FILL_STYLE = [StyleSheet.absoluteFill, { width: "100%", height: "100%" }] as const;

/**
 * Title screen: painted scene with the mascot, the logo on top and the three
 * ways in (daily training, free games and progress) at the bottom. On wide
 * screens the scene keeps a portrait column, framed by a calm sky.
 */
export const Home = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { width: windowWidth, height: windowHeight } = useWindowDimensions();
    const { data: history = {} } = useGetProgressHistory();

    const isTrainingDoneToday = history[toDateKey(new Date())]?.isDailySessionCompleted ?? false;

    const sceneWidth = Math.min(windowWidth, windowHeight * MAX_SCENE_ASPECT_RATIO);
    const logoWidth = Math.min(
        sceneWidth * LOGO_WIDTH_RATIO,
        MAX_LOGO_WIDTH,
        windowHeight * LOGO_HEIGHT_RATIO * LOGO_ASPECT_RATIO,
    );
    const logoBottom = insets.top + LOGO_TOP_GAP + logoWidth / LOGO_ASPECT_RATIO;
    const buttonsHeight =
        MENU_BUTTON_COUNT * (MENU_BUTTON_HEIGHT + MENU_BUTTON_DEPTH) + (MENU_BUTTON_COUNT - 1) * BUTTON_GAP;
    const buttonsTop = windowHeight - insets.bottom - BUTTONS_BOTTOM_GAP - buttonsHeight;
    const sceneFrame = getHomeSceneFrame(sceneWidth, windowHeight, logoBottom, buttonsTop);

    const startTraining = () => {
        const firstStep = DAILY_SESSION_STEPS[0];
        router.push({ pathname: GAME_CATALOG[firstStep.gameId].pathname, params: { step: "0" } });
    };

    return (
        <View className="flex-1 bg-background">
            <Image source={ART.pageBackground} resizeMode="cover" style={FILL_STYLE} accessible={false} />

            <View className="flex-1 self-center overflow-hidden" style={{ width: sceneWidth }}>
                <Image
                    source={ART.homeBackground}
                    resizeMode="cover"
                    style={{ position: "absolute", ...sceneFrame }}
                    accessible={false}
                />

                <View
                    className="flex-1 items-center justify-between px-8"
                    style={{ paddingTop: insets.top + LOGO_TOP_GAP, paddingBottom: insets.bottom + BUTTONS_BOTTOM_GAP }}
                >
                    <Image
                        source={ART.logo}
                        style={{ width: logoWidth, height: logoWidth / LOGO_ASPECT_RATIO }}
                        resizeMode="contain"
                        accessibilityRole="header"
                        accessibilityLabel="Lembra Comigo"
                    />

                    <View className="w-full" style={{ maxWidth: MAX_BUTTONS_WIDTH, gap: BUTTON_GAP }}>
                        <MenuButton
                            label="Treino"
                            color="brick"
                            onPress={startTraining}
                            badgeLabel={isTrainingDoneToday ? "Feito hoje" : undefined}
                            testID="home-training"
                        />
                        <MenuButton
                            label="Jogos"
                            color="leaf"
                            onPress={() => router.push("/games")}
                            testID="home-games"
                        />
                        <MenuButton
                            label="Evolução"
                            color="sky"
                            onPress={() => router.push("/progress")}
                            testID="home-progress"
                        />
                    </View>
                </View>
            </View>
        </View>
    );
};
