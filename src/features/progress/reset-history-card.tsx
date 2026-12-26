import { useState } from "react";

import { Text, View } from "react-native";

import { Button } from "@/shared/components/ui";

import { useGetCloudAccount, useResetAllProgress } from "@/services";

/**
 * Two-step reset: the first tap only asks for confirmation, since the
 * history cannot be recovered afterwards. When signed in, the cloud copy is
 * erased too.
 */
export const ResetHistoryCard = () => {
    const resetAllProgress = useResetAllProgress();
    const { data: cloudAccount } = useGetCloudAccount();
    const [isConfirming, setIsConfirming] = useState(false);

    const resetEverything = () => {
        resetAllProgress.mutate();
        setIsConfirming(false);
    };

    if (!isConfirming) {
        return (
            <Button variant="ghost" onPress={() => setIsConfirming(true)}>
                Apagar histórico
            </Button>
        );
    }

    return (
        <View className="gap-3 rounded-[28px] border-2 border-red-300 bg-red-200 p-5">
            <Text className="font-bold text-lg text-ink">Apagar todo o histórico?</Text>
            <Text className="font-medium text-base leading-[22px] text-ink-soft">
                A evolução fica vazia, as estrelas, os amendoins e a experiência somem e os jogos voltam para o começo.
                {cloudAccount ? " A cópia guardada na sua conta Google também é apagada." : ""} Não dá para desfazer.
            </Text>
            <Button variant="danger" onPress={resetEverything}>
                Apagar tudo
            </Button>
            <Button variant="outline" onPress={() => setIsConfirming(false)}>
                Cancelar
            </Button>
        </View>
    );
};
