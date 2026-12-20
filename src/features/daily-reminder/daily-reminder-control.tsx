import { Linking, Text, View } from "react-native";

import { BellRing } from "lucide-react-native";

import { DAILY_REMINDER_HOUR, DEFAULT_APP_SETTINGS, isDailyReminderAvailable } from "@/lib";

import { PressableScale, SectionLabel } from "@/shared/components";
import { Button, ToggleSwitch } from "@/shared/components/ui";
import { colors } from "@/shared/utils";

import {
    useDisableDailyReminder,
    useEnableDailyReminder,
    useGetAppSettings,
    useGetNotificationPermission,
} from "@/services";

const openPhoneSettings = () => {
    Linking.openSettings().catch(() => undefined);
};

/**
 * Switch of the noon reminder in the settings window. The whole card toggles
 * it. When the reminder is on but the phone blocks the game's notifications,
 * it says so and offers to open the phone settings. Hidden where reminders are
 * not available, such as the web version.
 */
export const DailyReminderControl = () => {
    const { data: appSettings = DEFAULT_APP_SETTINGS } = useGetAppSettings();
    const { data: isPermissionGranted } = useGetNotificationPermission();
    const enableDailyReminder = useEnableDailyReminder();
    const disableDailyReminder = useDisableDailyReminder();

    if (!isDailyReminderAvailable()) return null;

    const isReminderEnabled = appSettings.dailyReminderChoice === "enabled";
    const isSaving = enableDailyReminder.isPending || disableDailyReminder.isPending;
    const isBlockedByPhone = isReminderEnabled && !isSaving && isPermissionGranted === false;

    const toggleReminder = () => {
        if (isReminderEnabled) {
            disableDailyReminder.mutate();
            return;
        }
        enableDailyReminder.mutate();
    };

    return (
        <View className="gap-3 rounded-[22px] border-2 border-[#EAD7B7] bg-white/70 p-4">
            <PressableScale
                onPress={toggleReminder}
                isDisabled={isSaving}
                hasTapFeedback
                accessibilityRole="switch"
                accessibilityState={{ checked: isReminderEnabled, disabled: isSaving }}
                accessibilityLabel="Lembrete do treino"
                className="gap-1"
                testID="daily-reminder-switch"
            >
                <View className="flex-row items-center gap-2">
                    <BellRing size={22} color={colors.outline} strokeWidth={2.6} />
                    <SectionLabel className="flex-1">Lembrete do treino</SectionLabel>
                    <Text className="font-rounded text-xl text-jade-deep" testID="daily-reminder-state">
                        {isReminderEnabled ? "Ligado" : "Desligado"}
                    </Text>
                </View>

                <View className="flex-row items-center gap-3">
                    <Text className="flex-1 font-medium text-base leading-[22px] text-ink-soft">
                        Avisa às {DAILY_REMINDER_HOUR}h nos dias em que o treino ainda não foi feito.
                    </Text>
                    <ToggleSwitch isOn={isReminderEnabled} />
                </View>
            </PressableScale>

            {isBlockedByPhone ? (
                <View className="gap-3">
                    <Text
                        className="font-semibold text-base leading-[22px] text-red-400"
                        testID="daily-reminder-blocked"
                    >
                        O celular está bloqueando os avisos do jogo. Libere as notificações nos ajustes do celular.
                    </Text>
                    <Button
                        variant="outline"
                        height={52}
                        onPress={openPhoneSettings}
                        testID="daily-reminder-open-phone-settings"
                    >
                        Abrir ajustes do celular
                    </Button>
                </View>
            ) : null}
        </View>
    );
};
