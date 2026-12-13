import { ActivityIndicator, View } from "react-native";

import { colors } from "@/shared/utils";

export const LoadingView = () => (
    <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color={colors.jade.deep} />
    </View>
);
