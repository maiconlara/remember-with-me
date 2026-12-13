import { View } from "react-native";

import { Tabs } from "expo-router";

import { colors } from "@/shared/utils";

import { HomeHeader, HomeTabBar } from "@/features/home";

export default function HomeLayout() {
    return (
        <View className="flex-1 bg-background">
            <HomeHeader />
            <Tabs
                tabBar={(tabBarProps) => <HomeTabBar {...tabBarProps} />}
                screenOptions={{
                    headerShown: false,
                    animation: "none",
                    sceneStyle: { backgroundColor: colors.background },
                }}
            >
                <Tabs.Screen name="index" options={{ title: "Treino" }} />
                <Tabs.Screen name="progress" options={{ title: "Evolução" }} />
            </Tabs>
        </View>
    );
}
