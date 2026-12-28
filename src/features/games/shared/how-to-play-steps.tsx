import { Text, View } from "react-native";

import { GAME_CATALOG } from "./game-catalog";
import { HowToPlayPicture } from "./how-to-play-picture";

interface IHowToPlayStepsProps {
    gameId: TGameId;
}

/**
 * The three steps of a game, each with a small drawing and a short sentence.
 */
export const HowToPlaySteps = ({ gameId }: IHowToPlayStepsProps) => (
    <View className="gap-3">
        {GAME_CATALOG[gameId].howToPlaySteps.map((stepText, stepIndex) => (
            <View key={stepText} className="flex-row items-center gap-3.5">
                <HowToPlayPicture gameId={gameId} stepIndex={stepIndex} />
                <Text className="flex-1 font-semibold text-[19px] leading-[25px] text-outline">{stepText}</Text>
            </View>
        ))}
    </View>
);
