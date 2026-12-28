import { Linking, Platform, View } from "react-native";

import { useRouter } from "expo-router";

import { DEFAULT_APP_SETTINGS, playTapSound } from "@/lib";

import { Button, TextLink } from "@/shared/components/ui";

import {
    previewMusicVolume,
    previewTapSoundVolume,
    useGetAppSettings,
    useSaveMusicVolume,
    useSaveTapSoundVolume,
} from "@/services";

import { DailyReminderControl } from "@/features/daily-reminder";

import { GoogleAccountRow } from "./google-account-row";
import { VolumeControl } from "./volume-control";

interface ISettingsPanelProps {
    onShowCredits: () => void;
    onShowReset: () => void;
}

const PRIVACY_POLICY_URL = "https://lembra-comigo.web.app/privacidade";
const CAN_EXIT_APP = Platform.OS === "android";

const openPrivacyPolicy = () => {
    Linking.openURL(PRIVACY_POLICY_URL).catch(() => undefined);
};

/**
 * First panel of the settings window: the volume of the music and of the game
 * sounds (buttons and rewards), the noon reminder, the Google account, the way
 * out of the game and the links the player rarely needs. Letting go of the
 * game sounds slider plays the button sound once at the new volume.
 */
export const SettingsPanel = ({ onShowCredits, onShowReset }: ISettingsPanelProps) => {
    const router = useRouter();
    const { data: appSettings = DEFAULT_APP_SETTINGS } = useGetAppSettings();
    const saveMusicVolume = useSaveMusicVolume();
    const saveTapSoundVolume = useSaveTapSoundVolume();

    const saveAndPlayTapSoundVolume = (tapSoundVolume: number) => {
        saveTapSoundVolume.mutate(tapSoundVolume);
        playTapSound();
    };

    return (
        <>
            <View className="gap-3">
                <VolumeControl
                    icon="musicIcon"
                    label="Música"
                    silentLabel="Sem música"
                    sliderAccessibilityLabel="Volume da música"
                    volume={appSettings.musicVolume}
                    onPreviewVolume={previewMusicVolume}
                    onSaveVolume={(musicVolume) => saveMusicVolume.mutate(musicVolume)}
                    testIDPrefix="music-volume"
                />
                <VolumeControl
                    icon="soundsIcon"
                    label="Sons do jogo"
                    silentLabel="Sem som"
                    sliderAccessibilityLabel="Volume dos sons do jogo"
                    volume={appSettings.tapSoundVolume}
                    onPreviewVolume={previewTapSoundVolume}
                    onSaveVolume={saveAndPlayTapSoundVolume}
                    testIDPrefix="tap-sound-volume"
                />
                <DailyReminderControl />
                <GoogleAccountRow />
            </View>

            {CAN_EXIT_APP ? (
                <Button variant="outline" height={56} onPress={() => router.replace("/exit")} testID="settings-exit">
                    Sair do jogo
                </Button>
            ) : null}

            <View className="-my-1.5">
                <View className="flex-row flex-wrap justify-center gap-x-1.5">
                    <TextLink
                        onPress={openPrivacyPolicy}
                        accessibilityRole="link"
                        accessibilityHint="Abre a página no navegador"
                        testID="settings-privacy-link"
                    >
                        Privacidade
                    </TextLink>
                    <TextLink onPress={onShowCredits} testID="settings-credits">
                        Créditos
                    </TextLink>
                    <TextLink onPress={onShowReset} testID="settings-reset">
                        Zerar jogo
                    </TextLink>
                </View>
            </View>
        </>
    );
};
