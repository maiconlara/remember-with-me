import { Linking, Text, View } from "react-native";

import { Music, Pointer, Settings } from "lucide-react-native";

import { DEFAULT_APP_SETTINGS, playTapSound } from "@/lib";

import { GameModal } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useCloseModalScreen } from "@/shared/hooks";

import {
    previewMusicVolume,
    previewTapSoundVolume,
    useGetAppSettings,
    useSaveMusicVolume,
    useSaveTapSoundVolume,
} from "@/services";

import { DailyReminderControl } from "@/features/daily-reminder";

import { VolumeControl } from "./volume-control";

const CREATOR_NAME = "Maicon\u00A0Lara";
const CREATOR_INSTAGRAM_URL = "https://www.instagram.com/maiconlara1/";
const PRIVACY_POLICY_URL = "https://lembra-comigo.web.app/privacidade";

const openCreatorInstagram = () => {
    Linking.openURL(CREATOR_INSTAGRAM_URL).catch(() => undefined);
};

const openPrivacyPolicy = () => {
    Linking.openURL(PRIVACY_POLICY_URL).catch(() => undefined);
};

/**
 * Settings window shown over the title screen: the volume of the music and of
 * the game sounds (buttons and rewards), the noon reminder of the training,
 * the notice that the game is not a medical treatment, the privacy policy, and
 * who made the game. Letting go of the game sounds slider plays the button
 * sound once at the new volume. Tapping outside the card, the close button or the Android back
 * button returns to the home.
 */
export const SettingsModal = () => {
    const closeSettings = useCloseModalScreen();
    const { data: appSettings = DEFAULT_APP_SETTINGS } = useGetAppSettings();
    const saveMusicVolume = useSaveMusicVolume();
    const saveTapSoundVolume = useSaveTapSoundVolume();

    const saveAndPlayTapSoundVolume = (tapSoundVolume: number) => {
        saveTapSoundVolume.mutate(tapSoundVolume);
        playTapSound();
    };

    return (
        <GameModal icon={Settings} title="Ajustes" onClose={closeSettings} closeLabel="Fechar ajustes">
            <View className="gap-3">
                <VolumeControl
                    icon={Music}
                    label="Música"
                    silentLabel="Sem música"
                    sliderAccessibilityLabel="Volume da música"
                    volume={appSettings.musicVolume}
                    onPreviewVolume={previewMusicVolume}
                    onSaveVolume={(musicVolume) => saveMusicVolume.mutate(musicVolume)}
                    testIDPrefix="music-volume"
                />
                <VolumeControl
                    icon={Pointer}
                    label="Sons do jogo"
                    silentLabel="Sem som"
                    sliderAccessibilityLabel="Volume dos sons do jogo"
                    volume={appSettings.tapSoundVolume}
                    onPreviewVolume={previewTapSoundVolume}
                    onSaveVolume={saveAndPlayTapSoundVolume}
                    testIDPrefix="tap-sound-volume"
                />
                <DailyReminderControl />
            </View>

            <Button onPress={closeSettings} testID="settings-close">
                Fechar
            </Button>

            <Text className="text-center font-sans text-base leading-[22px] text-ink" testID="settings-health-notice">
                Este jogo estimula a memória. Ele não é um tratamento médico e não faz diagnóstico.
            </Text>

            <Text
                className="self-center px-4 py-2 text-center font-bold text-base text-jade-deep underline"
                onPress={openPrivacyPolicy}
                accessibilityRole="link"
                accessibilityHint="Abre a página no navegador"
                testID="settings-privacy-link"
            >
                Política de privacidade
            </Text>

            <Text className="text-center font-sans text-[13px] leading-5 text-ink-muted">
                Jogo desenvolvido por{" "}
                <Text
                    className="font-bold text-jade-deep underline"
                    onPress={openCreatorInstagram}
                    accessibilityRole="link"
                    accessibilityHint="Abre o Instagram"
                    testID="settings-creator-link"
                >
                    {CREATOR_NAME}
                </Text>
                , assets por Google Gemini
            </Text>
        </GameModal>
    );
};
