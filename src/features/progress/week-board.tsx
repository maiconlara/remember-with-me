import { Text, View } from "react-native";

import { NoticeBoard } from "@/shared/components";
import { useGetTodayKey } from "@/shared/hooks";
import { fromDateKey } from "@/shared/utils";

import { Mascot, type TMascotPose, useGetHatRoomRatio } from "@/features/mascot";

import { type IReportPeriods, WEEK_DAY_COUNT, countDaysPlayed, countTrainingStreak } from "./progress-metrics";
import { WeekDays } from "./week-days";

interface IWeekBoardProps {
    history: TProgressHistory;
    periods: IReportPeriods;
}

interface IWeekMessage {
    pose: TMascotPose;
    title: string;
    detail: string;
}

const MASCOT_SIZE = 112;
const MIN_STREAK_TO_SHOW = 2;
const FEW_DAYS = 2;
const GREAT_WEEK_DAYS = 6;

const getMascotPose = (daysPlayed: number): TMascotPose => {
    if (daysPlayed <= FEW_DAYS) return "encouraging";
    return daysPlayed >= GREAT_WEEK_DAYS ? "trophy" : "cheering";
};

const getDetail = (daysPlayed: number, trainingStreak: number): string => {
    if (daysPlayed === WEEK_DAY_COUNT) return `E já são ${trainingStreak} dias seguidos. Que semana!`;
    if (trainingStreak >= MIN_STREAK_TO_SHOW) return `E já são ${trainingStreak} dias seguidos.`;
    return daysPlayed <= FEW_DAYS ? "Bom começo!" : "Continue assim!";
};

/**
 * Picks the kind words of the week from how many of the last seven days had a
 * game and how many days in a row the player came.
 */
const getWeekMessage = (daysPlayed: number, trainingStreak: number): IWeekMessage => {
    if (daysPlayed === 0) {
        return { pose: "encouraging", title: "Que tal jogar hoje?", detail: "Um jogo rapidinho já ajuda." };
    }

    return {
        pose: getMascotPose(daysPlayed),
        title: `Você jogou ${daysPlayed} ${daysPlayed === 1 ? "dia!" : "dias!"}`,
        detail: getDetail(daysPlayed, trainingStreak),
    };
};

/**
 * Board with the last seven days in plain words and a check on each day played.
 */
export const WeekBoard = ({ history, periods }: IWeekBoardProps) => {
    const daysPlayed = countDaysPlayed(history, periods.currentWeekDateKeys);
    const todayKey = useGetTodayKey();
    const trainingStreak = countTrainingStreak(history, fromDateKey(todayKey));
    const { pose, title, detail } = getWeekMessage(daysPlayed, trainingStreak);
    const hatRoom = MASCOT_SIZE * useGetHatRoomRatio(pose);

    return (
        <NoticeBoard>
            <View className="flex-row items-center gap-2.5">
                <View style={{ marginTop: hatRoom }}>
                    <Mascot pose={pose} size={MASCOT_SIZE} />
                </View>
                <View className="flex-1 gap-1">
                    <Text className="font-display text-[25px] leading-[30px] text-outline" maxFontSizeMultiplier={1.25}>
                        {title}
                    </Text>
                    <Text className="font-medium text-[17px] leading-[22px] text-outline">{detail}</Text>
                </View>
            </View>

            <WeekDays history={history} dateKeys={periods.currentWeekDateKeys} />
        </NoticeBoard>
    );
};
