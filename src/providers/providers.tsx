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

import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient } from "@/lib";

interface IProvidersProps {
    children: ReactNode;
}

SplashScreen.preventAutoHideAsync().catch(() => undefined);

const hideSplashScreen = () => {
    SplashScreen.hideAsync().catch(() => undefined);
};

export const Providers = ({ children }: IProvidersProps) => {
    const [areFontsLoaded, fontLoadError] = useFonts({
        PlusJakartaSans_400Regular,
        PlusJakartaSans_500Medium,
        PlusJakartaSans_600SemiBold,
        PlusJakartaSans_700Bold,
        PlusJakartaSans_800ExtraBold,
        Fredoka_600SemiBold: require("../assets/fonts/Fredoka_600SemiBold.ttf"),
        Fredoka_700Bold: require("../assets/fonts/Fredoka_700Bold.ttf"),
    });

    if (!areFontsLoaded && !fontLoadError) {
        return null;
    }

    return (
        <QueryClientProvider client={queryClient}>
            <View style={{ flex: 1 }} onLayout={hideSplashScreen}>
                {children}
            </View>
        </QueryClientProvider>
    );
};
