import { Text } from "react-native";

import { Settings } from "lucide-react-native";

import { GameModal } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useCloseModalScreen } from "@/shared/hooks";

/**
 * Settings window shown over the title screen. Tapping outside the card, the
 * close button or the Android back button returns to the home.
 */
export const SettingsModal = () => {
    const closeSettings = useCloseModalScreen();

    return (
        <GameModal icon={Settings} title="Ajustes" onClose={closeSettings} closeLabel="Fechar ajustes">
            <Text className="font-sans text-xl leading-7 text-ink-soft">
                Em breve você vai encontrar as opções do jogo aqui.
            </Text>

            <Button onPress={closeSettings} testID="settings-close">
                Fechar
            </Button>
        </GameModal>
    );
};
