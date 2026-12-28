import { ReactNode } from "react";

import { Platform, View } from "react-native";

import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";

import { DynaPuff_500Medium } from "@expo-google-fonts/dynapuff/500Medium";
import { DynaPuff_600SemiBold } from "@expo-google-fonts/dynapuff/600SemiBold";
import { DynaPuff_700Bold } from "@expo-google-fonts/dynapuff/700Bold";

import { applyMusicVolume, applyRewardSoundsVolume, applyTapSoundVolume, resumeBackgroundMusicIfStopped } from "@/lib";

import {
    useGetAppSettings,
    useGetSavedOutfits,
    usePreloadGameImages,
    usePreloadLoadingScreenImages,
    usePreloadScreenImages,
} from "@/services";

import { TitleLoadingScreen } from "@/features/home";

import { GAME_IMAGES, LOADING_SCREEN_IMAGES, SCREEN_IMAGES } from "./app-images";

interface IAppReadyGateProps {
    children: ReactNode;
}

const IS_WEB = Platform.OS === "web";

SplashScreen.preventAutoHideAsync().catch(() => undefined);

const hideSplashScreen = () => {
    SplashScreen.hideAsync().catch(() => undefined);
};

const resumeMusicOnTouch = () => {
    resumeBackgroundMusicIfStopped();
    return false;
};

/**
 * Keeps the native splash screen up until the loading screen art is ready,
 * then shows the painted loading screen until the fonts and the art of every
 * screen are ready too. On the web the game pictures load in the background
 * after that; phones open them from the app itself. The background music
 * starts at the saved volume once the game shows up, when the other sounds
 * also get theirs. Every touch also restarts the music if the system stopped
 * it (on the web, sound only starts after the first tap).
 */
export const AppReadyGate = ({ children }: IAppReadyGateProps) => {
    const [areFontsLoaded, fontLoadError] = useFonts({
        DynaPuff_500Medium,
        DynaPuff_600SemiBold,
        DynaPuff_700Bold,
        Fredoka_700Bold: require("../assets/fonts/Fredoka_700Bold.ttf"),
    });
    const { isPending: isLoadingLoadingScreenImages } = usePreloadLoadingScreenImages(LOADING_SCREEN_IMAGES);
    const { isPending: isLoadingScreenImages } = usePreloadScreenImages(SCREEN_IMAGES);
    usePreloadGameImages(GAME_IMAGES, IS_WEB && !isLoadingScreenImages);
    const { data: appSettings } = useGetAppSettings();
    const { isPending: isLoadingOutfits } = useGetSavedOutfits();

    const areFontsSettled = areFontsLoaded || Boolean(fontLoadError);

    if (isLoadingLoadingScreenImages || isLoadingOutfits) {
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
