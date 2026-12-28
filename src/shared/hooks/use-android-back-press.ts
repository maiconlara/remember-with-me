import { useCallback } from "react";

import { BackHandler, Platform } from "react-native";

import { useFocusEffect } from "expo-router";

/**
 * Runs an action in place of leaving the screen when the player uses the back
 * button or gesture of Android, only while the screen is the one in front.
 *
 * @param goBackInsideScreen - What going back does.
 */
export const useAndroidBackPress = (goBackInsideScreen: () => void) => {
    useFocusEffect(
        useCallback(() => {
            if (Platform.OS !== "android") return undefined;

            const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
                goBackInsideScreen();
                return true;
            });
            return () => subscription.remove();
        }, [goBackInsideScreen]),
    );
};
