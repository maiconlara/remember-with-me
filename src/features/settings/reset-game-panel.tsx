import { Text, View } from "react-native";

import { Button } from "@/shared/components/ui";

import { useGetCloudAccount, useResetAllProgress } from "@/services";

interface IResetGamePanelProps {
    onBack: () => void;
}

const TEXT_CLASS_NAME = "text-center font-medium text-lg leading-6 text-outline";

/**
 * Asks before erasing everything, since it cannot be recovered afterwards, and
 * tells when it is done. When signed in, the cloud copy is erased too.
 */
export const ResetGamePanel = ({ onBack }: IResetGamePanelProps) => {
    const resetAllProgress = useResetAllProgress();
    const { data: cloudAccount } = useGetCloudAccount();

    if (resetAllProgress.isSuccess) {
        return (
            <>
                <Text className={TEXT_CLASS_NAME} testID="settings-reset-done">
                    Pronto! O jogo voltou para o começo.
                </Text>
                <Button onPress={onBack} testID="settings-panel-back">
                    Voltar
                </Button>
            </>
        );
    }

    return (
        <>
            <Text className={TEXT_CLASS_NAME}>
                As estrelas, os amendoins, os itens da loja e o progresso somem, e os jogos voltam para a fase 1.
                {cloudAccount ? " A cópia guardada na sua conta Google também é apagada." : ""} Não dá para desfazer.
            </Text>

            <View className="gap-2.5">
                <Button onPress={onBack} testID="settings-panel-back">
                    Manter meu jogo
                </Button>
                <Button
                    variant="outline"
                    height={56}
                    onPress={() => resetAllProgress.mutate()}
                    isDisabled={resetAllProgress.isPending}
                    testID="settings-confirm-reset"
                >
                    Zerar tudo
                </Button>
            </View>
        </>
    );
};
