import { useState } from "react";

import { Text, View } from "react-native";

import { Trash2 } from "lucide-react-native";

import { Button } from "@/shared/components/ui";

import { useClearProgressHistory, useResetGameLevels } from "@/services";

/**
 * Two-step reset: the first tap only asks for confirmation, since the
 * history cannot be recovered afterwards.
 */
export const ResetHistoryCard = () => {
    const clearProgressHistory = useClearProgressHistory();
    const resetGameLevels = useResetGameLevels();
    const [isConfirming, setIsConfirming] = useState(false);

    const resetEverything = () => {
        clearProgressHistory.mutate();
        resetGameLevels.mutate();
        setIsConfirming(false);
    };

    if (!isConfirming) {
        return (
            <Button variant="ghost" iconLeft={{ icon: Trash2 }} onPress={() => setIsConfirming(true)}>
                Apagar histórico
            </Button>
        );
    }

    return (
        <View className="gap-3 rounded-2xl border border-red-300 bg-red-200 p-5">
            <Text className="font-bold text-lg text-ink">Apagar todo o histórico?</Text>
            <Text className="font-sans text-[15px] leading-5 text-ink-soft">
                Os gráficos ficam vazios e os jogos voltam para o nível inicial. Não dá para desfazer.
            </Text>
            <Button variant="danger" className="border border-red-300 bg-surface" onPress={resetEverything}>
                Apagar tudo
            </Button>
            <Button variant="outline" onPress={() => setIsConfirming(false)}>
                Cancelar
            </Button>
        </View>
    );
};
