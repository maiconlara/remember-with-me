import { Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Chip } from "@/shared/components/ui";
import { formatLongDate, getGreetingForHour } from "@/shared/utils";

import { useGetProgressHistory } from "@/services";

import { countTrainingStreak } from "@/features/progress";

const MIN_STREAK_TO_SHOW = 2;

export const HomeHeader = () => {
    const insets = useSafeAreaInsets();
    const { data: history = {} } = useGetProgressHistory();

    const now = new Date();
    const trainingStreak = countTrainingStreak(history, now);

    return (
        <View
            className="w-full max-w-[760px] gap-1 self-center bg-background px-6 pb-4"
            style={{ paddingTop: insets.top + 16 }}
        >
            <Text className="text-[13px] font-semibold uppercase tracking-[1.5px] text-ink-muted" numberOfLines={1}>
                {formatLongDate(now)}
            </Text>

            <View className="flex-row items-center justify-between gap-3">
                <Text className="flex-1 font-bold text-2xl tracking-[-0.3px] text-ink" numberOfLines={1}>
                    {getGreetingForHour(now.getHours())}
                </Text>

                {trainingStreak >= MIN_STREAK_TO_SHOW ? (
                    <Chip label={`${trainingStreak} dias seguidos`} tone="green" hasDot />
                ) : null}
            </View>
        </View>
    );
};
