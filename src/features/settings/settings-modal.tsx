import { Linking, Text } from "react-native";

import { Settings } from "lucide-react-native";

import { DEFAULT_APP_SETTINGS } from "@/lib";

import { GameModal } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useCloseModalScreen } from "@/shared/hooks";

import { previewMusicVolume, useGetAppSettings, useSaveMusicVolume } from "@/services";

import { MusicVolumeControl } from "./music-volume-control";

const CREATOR_NAME = "Maicon\u00A0Lara";
const CREATOR_INSTAGRAM_URL = "https://www.instagram.com/maiconlara1/";

const openCreatorInstagram = () => {
    Linking.openURL(CREATOR_INSTAGRAM_URL).catch(() => undefined);
};

/**
 * Settings window shown over the title screen: the music volume and who made
 * the game. Tapping outside the card, the close button or the Android back
 * button returns to the home.
 */
export const SettingsModal = () => {
    const closeSettings = useCloseModalScreen();
    const { data: appSettings = DEFAULT_APP_SETTINGS } = useGetAppSettings();
    const saveMusicVolume = useSaveMusicVolume();

    return (
        <GameModal icon={Settings} title="Ajustes" onClose={closeSettings} closeLabel="Fechar ajustes">
            <MusicVolumeControl
                musicVolume={appSettings.musicVolume}
                onPreviewMusicVolume={previewMusicVolume}
                onSaveMusicVolume={(musicVolume) => saveMusicVolume.mutate(musicVolume)}
            />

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
                , para que ninguém seja esquecido
            </Text>
        </GameModal>
    );
};
