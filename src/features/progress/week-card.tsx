import { Text, View } from "react-native";

import { Check } from "lucide-react-native";

import { SectionLabel } from "@/shared/components";
import { cn, fromDateKey, getWeekdayInitial, shadows, tabularNums, toDateKey } from "@/shared/utils";

import { type IReportPeriods, hasPlayedOn, summarizeOverallPeriod } from "./progress-metrics";

interface IWeekCardProps {
    history: TProgressHistory;
    periods: IReportPeriods;
}

interface IWeekStatProps {
    value: number;
    label: string;
}

const WeekStat = ({ value, label }: IWeekStatProps) => (
    <View className="flex-1 gap-0.5">
        <Text className="font-display text-[28px] tracking-[-0.5px] text-ink" style={tabularNums}>
            {value}
        </Text>
        <Text className="font-medium text-[14px] leading-5 text-ink-soft">{label}</Text>
    </View>
);

export const WeekCard = ({ history, periods }: IWeekCardProps) => {
    const overall = summarizeOverallPeriod(history, periods.currentWeekDateKeys);
    const todayKey = toDateKey(new Date());

    return (
        <View className="gap-4 rounded-2xl bg-surface p-5" style={shadows.card}>
            <SectionLabel>Últimos 7 dias</SectionLabel>

            <View className="flex-row gap-3">
                <WeekStat
                    value={overall.daysPlayed}
                    label={overall.daysPlayed === 1 ? "dia com treino" : "dias com treino"}
                />
                <WeekStat
                    value={overall.completedSessions}
                    label={overall.completedSessions === 1 ? "treino completo" : "treinos completos"}
                />
                <WeekStat value={overall.minutesPlayed} label="minutos jogando" />
            </View>

            <View className="h-px bg-line" />

            <View className="flex-row justify-between">
                {periods.currentWeekDateKeys.map((dateKey) => {
                    const hasPlayed = hasPlayedOn(history[dateKey]);
                    const isToday = dateKey === todayKey;

                    return (
                        <View key={dateKey} className="items-center gap-1.5">
                            <Text
                                className={cn("font-semibold text-[13px]", isToday ? "text-accent" : "text-ink-muted")}
                            >
                                {getWeekdayInitial(fromDateKey(dateKey))}
                            </Text>
                            <View
                                className={cn(
                                    "h-9 w-9 items-center justify-center rounded-full",
                                    hasPlayed ? "bg-primary-500" : "bg-cream",
                                    isToday && !hasPlayed && "border-2 border-primary-300",
                                )}
                            >
                                {hasPlayed ? <Check size={16} color="#FFFFFF" strokeWidth={2.8} /> : null}
                            </View>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};
