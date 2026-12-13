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

import { VolumeControl } from "./volume-control";

const CREATOR_NAME = "Maicon\u00A0Lara";
const CREATOR_INSTAGRAM_URL = "https://www.instagram.com/maiconlara1/";

const openCreatorInstagram = () => {
    Linking.openURL(CREATOR_INSTAGRAM_URL).catch(() => undefined);
};

/**
 * Settings window shown over the title screen: the volume of the music and of
 * the button sound, and who made the game. Letting go of the button sound
 * slider plays the sound once at the new volume. Tapping outside the card,
 * the close button or the Android back button returns to the home.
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
                    label="Som dos botões"
                    silentLabel="Sem som"
                    sliderAccessibilityLabel="Volume do som dos botões"
                    volume={appSettings.tapSoundVolume}
                    onPreviewVolume={previewTapSoundVolume}
                    onSaveVolume={saveAndPlayTapSoundVolume}
                    testIDPrefix="tap-sound-volume"
                />
            </View>

            <Button onPress={closeSettings} testID="settings-close">
                Fechar
            </Button>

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
