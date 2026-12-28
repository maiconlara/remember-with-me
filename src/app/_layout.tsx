import "./globals.css";

import { View } from "react-native";

import { NavigationBar } from "expo-navigation-bar";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { SafeAreaProvider } from "react-native-safe-area-context";

import { BrowserGameFrame } from "@/shared/components";

import { Providers } from "@/providers";

export const unstable_settings = { anchor: "(tabs)" };

const MODAL_SCREEN_OPTIONS = { presentation: "transparentModal", animation: "fade" } as const;

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <BrowserGameFrame>
                <Providers>
                    <View className="flex-1 bg-background">
                        <Stack
                            screenOptions={{
                                headerShown: false,
                                animation: "fade",
                                contentStyle: { backgroundColor: "transparent" },
                                gestureEnabled: false,
                            }}
                        >
                            <Stack.Screen name="settings" options={MODAL_SCREEN_OPTIONS} />
                            <Stack.Screen name="exit" options={MODAL_SCREEN_OPTIONS} />
                            <Stack.Screen name="google-account" options={MODAL_SCREEN_OPTIONS} />
                            <Stack.Screen name="share-week" options={MODAL_SCREEN_OPTIONS} />
                        </Stack>
                    </View>
                </Providers>
            </BrowserGameFrame>
            <StatusBar style="dark" hidden />
            <NavigationBar hidden />
        </SafeAreaProvider>
    );
}
