import { Text, View } from "react-native";

import { DAILY_REMINDER_HOUR, isDailyReminderAvailable } from "@/lib";

import { ArtPicture, NoticeBoard, SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";

import { useDisableDailyReminder, useEnableDailyReminder, useGetAppSettings } from "@/services";

const ICON_SIZE = 64;

interface IReminderAnswerProps {
    message: string;
}

const ReminderAnswer = ({ message }: IReminderAnswerProps) => (
    <NoticeBoard>
        <Text
            className="text-center font-semibold text-lg leading-6 text-outline"
            testID="daily-reminder-invite-answer"
        >
            {message}
        </Text>
    </NoticeBoard>
);

/**
 * Offer on the end-of-training screen to be reminded at noon on the days the
 * training is still undone. It shows up until the player answers, so the
 * phone's permission question only comes after a training the player chose
 * to finish. After the answer, it confirms what was set and how to change it.
 */
export const DailyReminderInvite = () => {
    const { data: appSettings } = useGetAppSettings();
    const enableDailyReminder = useEnableDailyReminder();
    const disableDailyReminder = useDisableDailyReminder();

    if (!isDailyReminderAvailable() || !appSettings) return null;

    if (enableDailyReminder.data !== undefined) {
        return (
            <ReminderAnswer
                message={
                    enableDailyReminder.data
                        ? `Combinado! Às ${DAILY_REMINDER_HOUR}h o celular avisa nos dias em que o treino ainda não foi feito.`
                        : "O celular não deixou o jogo mandar avisos. Para liberar, abra Ajustes na barra de baixo."
                }
            />
        );
    }

    if (disableDailyReminder.isPending || disableDailyReminder.isSuccess) {
        return <ReminderAnswer message="Tudo bem. Se mudar de ideia, é só ligar o lembrete em Ajustes." />;
    }

    const isAnswering = enableDailyReminder.isPending;
    if (appSettings.dailyReminderChoice !== "undecided" && !isAnswering) return null;

    return (
        <NoticeBoard>
            <View className="flex-row items-center gap-3">
                <ArtPicture artName="bellIcon" size={ICON_SIZE} />
                <View className="flex-1 gap-1">
                    <SectionLabel>Quer um lembrete?</SectionLabel>
                    <Text className="font-medium text-base leading-5 text-outline">
                        O celular avisa às {DAILY_REMINDER_HOUR}h nos dias em que o treino ainda não foi feito.
                    </Text>
                </View>
            </View>

            <View className="gap-2.5">
                <Button
                    onPress={() => enableDailyReminder.mutate()}
                    isDisabled={isAnswering}
                    testID="daily-reminder-invite-accept"
                >
                    Quero o lembrete
                </Button>
                <Button
                    variant="outline"
                    height={56}
                    onPress={() => disableDailyReminder.mutate()}
                    isDisabled={isAnswering}
                    testID="daily-reminder-invite-decline"
                >
                    Agora não
                </Button>
            </View>
        </NoticeBoard>
    );
};
