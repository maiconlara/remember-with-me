import { View } from "react-native";

import { Button } from "@/shared/components/ui";

interface IFreePlayResultActionsProps {
    gameId: TGameId;
    playedLevel: number;
    nextLevel: number;
    wasRoundCorrect: boolean;
    onPlayNextLevel: () => void;
    onShowLevelPicker: () => void;
}

const PLAY_BUTTON_FLEX = 1.6;

const getPlayLabel = (playedLevel: number, nextLevel: number, wasRoundCorrect: boolean): string => {
    if (nextLevel > playedLevel) return "Próximo nível";
    return wasRoundCorrect ? "Jogar de novo" : "Tentar de novo";
};

/**
 * Footer of a round result in free play: back to the level picker, or
 * straight into the next level after a right round (the same level again
 * after a miss).
 */
export const FreePlayResultActions = ({
    gameId,
    playedLevel,
    nextLevel,
    wasRoundCorrect,
    onPlayNextLevel,
    onShowLevelPicker,
}: IFreePlayResultActionsProps) => (
    <View className="flex-row gap-3">
        <Button variant="outline" onPress={onShowLevelPicker} className="w-auto flex-1" testID={`${gameId}-levels`}>
            Níveis
        </Button>
        <Button
            onPress={onPlayNextLevel}
            className="w-auto"
            style={{ flex: PLAY_BUTTON_FLEX }}
            testID={`${gameId}-continue`}
        >
            {getPlayLabel(playedLevel, nextLevel, wasRoundCorrect)}
        </Button>
    </View>
);
