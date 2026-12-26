import { Text, View } from "react-native";

import { DAILY_REMINDER_HOUR, isDailyReminderAvailable } from "@/lib";

import { SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { shadows } from "@/shared/utils";

import { useDisableDailyReminder, useEnableDailyReminder, useGetAppSettings } from "@/services";

const CARD_CLASS_NAME = "w-full gap-3 rounded-[28px] border-[3px] border-outline bg-[#FFF8EC] p-5";

interface IReminderAnswerCardProps {
    message: string;
    testID: string;
}

const ReminderAnswerCard = ({ message, testID }: IReminderAnswerCardProps) => (
    <View className={CARD_CLASS_NAME} style={shadows.card}>
        <Text className="text-center font-semibold text-lg leading-7 text-jade-deep" testID={testID}>
            {message}
        </Text>
    </View>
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
            <ReminderAnswerCard
                message={
                    enableDailyReminder.data
                        ? `Combinado! Às ${DAILY_REMINDER_HOUR}h o celular avisa nos dias em que o treino ainda não foi feito.`
                        : "O celular não deixou o jogo mandar avisos. Para liberar, toque na engrenagem da tela inicial."
                }
                testID="daily-reminder-invite-answer"
            />
        );
    }

    if (disableDailyReminder.isPending || disableDailyReminder.isSuccess) {
        return (
            <ReminderAnswerCard
                message="Tudo bem. Se mudar de ideia, é só ligar o lembrete na engrenagem da tela inicial."
                testID="daily-reminder-invite-answer"
            />
        );
    }

    const isAnswering = enableDailyReminder.isPending;
    if (appSettings.dailyReminderChoice !== "undecided" && !isAnswering) return null;

    return (
        <View className={CARD_CLASS_NAME} style={shadows.card}>
            <View className="gap-1">
                <SectionLabel>Quer um lembrete?</SectionLabel>
                <Text className="font-medium text-base leading-[22px] text-ink-soft">
                    O celular pode avisar às {DAILY_REMINDER_HOUR}h nos dias em que o treino ainda não foi feito.
                </Text>
            </View>

            <Button
                onPress={() => enableDailyReminder.mutate()}
                isDisabled={isAnswering}
                testID="daily-reminder-invite-accept"
            >
                Quero o lembrete
            </Button>
            <Button
                variant="ghost"
                height={52}
                onPress={() => disableDailyReminder.mutate()}
                isDisabled={isAnswering}
                testID="daily-reminder-invite-decline"
            >
                Agora não
            </Button>
        </View>
    );
};
