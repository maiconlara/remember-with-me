import { BackHandler, Text, View } from "react-native";

import { GameModal } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useCloseModalScreen } from "@/shared/hooks";

import { BreathingMascot, useGetHatRoomRatio } from "@/features/mascot";

const MASCOT_SIZE = 170;

/**
 * Asks before leaving the game for the phone's home screen, so a stray tap on
 * the exit button does not close it. Staying is the main choice.
 */
export const ExitModal = () => {
    const closeExitModal = useCloseModalScreen();
    const hatRoom = MASCOT_SIZE * useGetHatRoomRatio("waving");

    return (
        <GameModal title="Já vai?" onClose={closeExitModal} closeLabel="Continuar jogando">
            <View className="items-center gap-3">
                <View style={{ marginTop: hatRoom }}>
                    <BreathingMascot pose="waving" size={MASCOT_SIZE} />
                </View>
                <Text className="text-center font-semibold text-lg leading-6 text-outline">
                    Seu progresso está guardado. Até a próxima!
                </Text>
            </View>

            <View className="gap-2.5">
                <Button onPress={closeExitModal} testID="exit-stay">
                    Continuar jogando
                </Button>
                <Button variant="outline" height={56} onPress={() => BackHandler.exitApp()} testID="exit-confirm">
                    Sair do jogo
                </Button>
            </View>
        </GameModal>
    );
};
