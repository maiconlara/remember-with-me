import { ActivityIndicator, View } from "react-native";

import { colors } from "@/shared/utils";

/**
 * Wait sign that goes over the painted scene of a screen.
 */
export const LoadingView = () => (
    <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color={colors.jade.deep} />
    </View>
);
