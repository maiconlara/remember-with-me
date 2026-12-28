import { Tabs } from "expo-router/js-tabs";

export const unstable_settings = { anchor: "index" };

/**
 * Home, games and progress. The three stay ready from the start, so going from
 * one to another shows it at once. Each one draws its own bar with the tabs,
 * and the back button of the phone always returns to the home.
 */
export default function MainTabsLayout() {
    return (
        <Tabs
            backBehavior="initialRoute"
            tabBar={() => null}
            screenOptions={{
                headerShown: false,
                lazy: false,
                sceneStyle: { backgroundColor: "transparent" },
            }}
        >
            <Tabs.Screen name="index" />
            <Tabs.Screen name="games/index" />
            <Tabs.Screen name="progress" />
            <Tabs.Screen name="shop" />
        </Tabs>
    );
}
