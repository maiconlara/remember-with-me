import "./globals.css";

import { View } from "react-native";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { SafeAreaProvider } from "react-native-safe-area-context";

import { Providers } from "@/providers";

export default function RootLayout() {
    return (
        <Providers>
            <SafeAreaProvider>
                <View className="flex-1 bg-background">
                    <Stack
                        screenOptions={{
                            headerShown: false,
                            animation: "fade",
                            contentStyle: { backgroundColor: "transparent" },
                            gestureEnabled: false,
                        }}
                    />
                    <StatusBar style="dark" />
                </View>
            </SafeAreaProvider>
        </Providers>
    );
}
