import { ReactNode } from "react";

import { View } from "react-native";

import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";

import {
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
} from "@expo-google-fonts/plus-jakarta-sans";

import { applyMusicVolume, applyRewardSoundsVolume, applyTapSoundVolume, resumeBackgroundMusicIfStopped } from "@/lib";

import {
    useGetAppSettings,
    usePreloadGameImages,
    usePreloadLoadingScreenImages,
    usePreloadScreenImages,
} from "@/services";

import { TitleLoadingScreen } from "@/features/home";

import { GAME_IMAGES, LOADING_SCREEN_IMAGES, SCREEN_IMAGES } from "./app-images";

interface IAppReadyGateProps {
    children: ReactNode;
}

SplashScreen.preventAutoHideAsync().catch(() => undefined);

const hideSplashScreen = () => {
    SplashScreen.hideAsync().catch(() => undefined);
};

const resumeMusicOnTouch = () => {
    resumeBackgroundMusicIfStopped();
    return false;
};

/**
 * Keeps the native splash screen up until the loading screen art is cached,
 * then shows the painted loading screen until the fonts and the screen art
 * are ready. The game pictures load in the background after that, and the
 * background music starts at the saved volume once the game shows up, when
 * the button and reward sounds also get their saved volume. Every touch also
 * restarts the music if the system stopped it (on the web, sound only starts
 * after the first tap).
 */
export const AppReadyGate = ({ children }: IAppReadyGateProps) => {
    const [areFontsLoaded, fontLoadError] = useFonts({
        PlusJakartaSans_400Regular,
        PlusJakartaSans_500Medium,
        PlusJakartaSans_600SemiBold,
        PlusJakartaSans_700Bold,
        PlusJakartaSans_800ExtraBold,
        Fredoka_600SemiBold: require("../assets/fonts/Fredoka_600SemiBold.ttf"),
        Fredoka_700Bold: require("../assets/fonts/Fredoka_700Bold.ttf"),
    });
    const { isPending: isLoadingLoadingScreenImages } = usePreloadLoadingScreenImages(LOADING_SCREEN_IMAGES);
    const { isPending: isLoadingScreenImages } = usePreloadScreenImages(SCREEN_IMAGES);
    usePreloadGameImages(GAME_IMAGES, !isLoadingScreenImages);
    const { data: appSettings } = useGetAppSettings();

    const areFontsSettled = areFontsLoaded || Boolean(fontLoadError);

    if (isLoadingLoadingScreenImages) {
        return null;
    }

    if (!areFontsSettled || isLoadingScreenImages || !appSettings) {
        return <TitleLoadingScreen onLayout={hideSplashScreen} />;
    }

    const showGame = () => {
        hideSplashScreen();
        applyMusicVolume(appSettings.musicVolume);
        applyTapSoundVolume(appSettings.tapSoundVolume);
        applyRewardSoundsVolume(appSettings.tapSoundVolume);
    };

    return (
        <View style={{ flex: 1 }} onLayout={showGame} onStartShouldSetResponderCapture={resumeMusicOnTouch}>
            {children}
        </View>
    );
};
