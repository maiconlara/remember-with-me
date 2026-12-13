import { Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Illustration, type TIllustrationName } from "@/shared/illustrations";
import { type TDayPeriod, formatLongDate, getDayPeriod, getGreetingForHour } from "@/shared/utils";

const PERIOD_ILLUSTRATIONS: Record<TDayPeriod, TIllustrationName> = {
    morning: "sunWithFace",
    afternoon: "sun",
    night: "moonFace",
};

const capitalizeFirstLetter = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

export const HomeHeader = () => {
    const insets = useSafeAreaInsets();
    const now = new Date();

    return (
        <View
            className="w-full max-w-[760px] flex-row items-center gap-3 self-center bg-background px-6 pb-4"
            style={{ paddingTop: insets.top + 16 }}
        >
            <Illustration name={PERIOD_ILLUSTRATIONS[getDayPeriod(now.getHours())]} size={52} />

            <View className="flex-1">
                <Text className="font-display text-[28px] leading-[34px] tracking-[-0.5px] text-ink" numberOfLines={1}>
                    {getGreetingForHour(now.getHours())}!
                </Text>
                <Text className="font-medium text-base text-ink-soft" numberOfLines={1}>
                    {capitalizeFirstLetter(formatLongDate(now))}
                </Text>
            </View>
        </View>
    );
};
