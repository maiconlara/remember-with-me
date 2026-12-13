import { BackHandler, Text, View } from "react-native";

import { DoorOpen } from "lucide-react-native";

import { GameModal } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useCloseModalScreen } from "@/shared/hooks";

/**
 * Asks before leaving the game for the phone's home screen, so a stray tap on
 * the exit button does not close it. Staying is the main choice.
 */
export const ExitModal = () => {
    const closeExitModal = useCloseModalScreen();

    return (
        <GameModal icon={DoorOpen} title="Sair do jogo" onClose={closeExitModal} closeLabel="Continuar jogando">
            <Text className="font-sans text-xl leading-7 text-ink-soft">
                Você quer mesmo sair para a área de trabalho?
            </Text>

            <View className="gap-3">
                <Button onPress={closeExitModal} testID="exit-stay">
                    Não, continuar
                </Button>
                <Button variant="outline" onPress={() => BackHandler.exitApp()} testID="exit-confirm">
                    Sim, sair
                </Button>
            </View>
        </GameModal>
    );
};
