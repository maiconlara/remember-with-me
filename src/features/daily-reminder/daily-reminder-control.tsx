import { Linking, Text, View } from "react-native";

import { DAILY_REMINDER_HOUR, DEFAULT_APP_SETTINGS, isDailyReminderAvailable } from "@/lib";

import { ArtPicture, PressableScale, SectionLabel, WindowCard } from "@/shared/components";
import { Button, ToggleSwitch } from "@/shared/components/ui";

import {
    useDisableDailyReminder,
    useEnableDailyReminder,
    useGetAppSettings,
    useGetNotificationPermission,
} from "@/services";

const ICON_SIZE = 38;

const openPhoneSettings = () => {
    Linking.openSettings().catch(() => undefined);
};

/**
 * Switch of the noon reminder in the settings window. The whole row toggles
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
        <WindowCard className="gap-3">
            <PressableScale
                onPress={toggleReminder}
                isDisabled={isSaving}
                hasTapFeedback
                accessibilityRole="switch"
                accessibilityState={{ checked: isReminderEnabled, disabled: isSaving }}
                accessibilityLabel={`Lembrete do treino, todo dia, às ${DAILY_REMINDER_HOUR} horas`}
                className="flex-row items-center gap-3"
                testID="daily-reminder-switch"
            >
                <ArtPicture artName="bellIcon" size={ICON_SIZE} />
                <View className="flex-1">
                    <SectionLabel>Lembrete</SectionLabel>
                    <Text className="font-medium text-base leading-5 text-outline">
                        todo dia, às {DAILY_REMINDER_HOUR}h
                    </Text>
                </View>
                <ToggleSwitch isOn={isReminderEnabled} />
            </PressableScale>

            {isBlockedByPhone ? (
                <View className="gap-3 pb-1">
                    <Text className="font-semibold text-base leading-5 text-outline" testID="daily-reminder-blocked">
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
        </WindowCard>
    );
};
