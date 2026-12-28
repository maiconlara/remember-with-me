import { ReactNode, useState } from "react";

import { Platform, StyleSheet, View } from "react-native";

import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";

import { DynaPuff_500Medium } from "@expo-google-fonts/dynapuff/500Medium";
import { DynaPuff_600SemiBold } from "@expo-google-fonts/dynapuff/600SemiBold";
import { DynaPuff_700Bold } from "@expo-google-fonts/dynapuff/700Bold";

import { applyRewardSoundsVolume, applyTapSoundVolume, openBackgroundMusic, startBackgroundMusic } from "@/lib";

import { listOutfitPictures } from "@/shared/outfits";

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

/** Time the phone takes to put the paintings on screen after placing them. */
const PAINTING_SHOW_MS = 120;

SplashScreen.preventAutoHideAsync().catch(() => undefined);

const hideSplashScreen = () => {
    setTimeout(() => SplashScreen.hideAsync().catch(() => undefined), PAINTING_SHOW_MS);
};

/**
 * Keeps the native splash screen up until the loading screen art is ready,
 * then shows the painted loading screen until the fonts and the art of every
 * screen are ready too. The loading screen stays over the game until its first
 * screen is painted. On the web the game pictures load in the background after
 * that; phones open the ones of each round just before it. The background music
 * rises to the saved volume once the game shows up, when the other sounds also
 * get theirs. Browsers keep a page silent until the player touches it, so on
 * the web the loading screen ends in a play button, and the music starts in
 * that touch.
 */
export const AppReadyGate = ({ children }: IAppReadyGateProps) => {
    const [areFontsLoaded, fontLoadError] = useFonts({
        DynaPuff_500Medium,
        DynaPuff_600SemiBold,
        DynaPuff_700Bold,
        Fredoka_700Bold: require("../assets/fonts/Fredoka_700Bold.ttf"),
    });
    const { data: savedOutfits, isPending: isLoadingOutfits } = useGetSavedOutfits();
    const { isPending: isLoadingLoadingScreenImages } = usePreloadLoadingScreenImages(
        [...LOADING_SCREEN_IMAGES, ...listOutfitPictures(savedOutfits?.wornOutfit ?? {})],
        !isLoadingOutfits,
    );
    const { isPending: isLoadingScreenImages } = usePreloadScreenImages(SCREEN_IMAGES);
    usePreloadGameImages(GAME_IMAGES, IS_WEB && !isLoadingScreenImages);
    const { data: appSettings } = useGetAppSettings();
    const [hasEnteredGame, setHasEnteredGame] = useState(!IS_WEB);
    const [isGamePainted, setIsGamePainted] = useState(false);

    const areFontsSettled = areFontsLoaded || Boolean(fontLoadError);
    const isGameReady = areFontsSettled && !isLoadingScreenImages && appSettings !== undefined;

    if (isLoadingLoadingScreenImages) return null;

    const openSounds = () => {
        if (!appSettings) return;

        openBackgroundMusic();
        applyTapSoundVolume(appSettings.tapSoundVolume);
        applyRewardSoundsVolume(appSettings.tapSoundVolume);
    };

    const enterGame = () => {
        if (!appSettings) return;

        startBackgroundMusic(appSettings.musicVolume);
        setHasEnteredGame(true);
    };

    const showGame = () => {
        if (isGamePainted) return;

        if (!IS_WEB) {
            openSounds();
            enterGame();
        }
        setTimeout(() => setIsGamePainted(true), PAINTING_SHOW_MS);
    };

    return (
        <View style={{ flex: 1 }}>
            {isGameReady && hasEnteredGame ? (
                <View key="game" style={{ flex: 1 }} onLayout={showGame}>
                    {children}
                </View>
            ) : null}
            {isGamePainted ? null : (
                <View key="loading-screen" style={StyleSheet.absoluteFill}>
                    <TitleLoadingScreen
                        onLayout={hideSplashScreen}
                        entrance={IS_WEB && isGameReady ? { onShow: openSounds, onEnter: enterGame } : undefined}
                    />
                </View>
            )}
        </View>
    );
};
