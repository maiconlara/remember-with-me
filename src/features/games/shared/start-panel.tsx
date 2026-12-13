import { ReactNode } from "react";

import { Text, View } from "react-native";

import { SectionLabel } from "@/shared/components";
import { cn } from "@/shared/utils";

import { GAME_CATALOG } from "./game-catalog";
import { GameHero } from "./game-hero";

interface IStartPanelProps {
    gameId: TGameId;
    levelPicker?: ReactNode;
}

/**
 * Start screen of a game: its painted cover, then the level picker when the
 * player can choose one (or the game name otherwise), and the steps to play
 * laid out as a numbered path.
 */
export const StartPanel = ({ gameId, levelPicker }: IStartPanelProps) => {
    const game = GAME_CATALOG[gameId];

    return (
        <View className="gap-6 pb-2">
            <GameHero gameId={gameId} />

            {levelPicker ?? (
                <View className="gap-1 px-1">
                    <Text className="font-display text-[32px] leading-10 text-outline">{game.title}</Text>
                    <Text className="font-sans text-[17px] leading-6 text-ink-soft">{game.description}</Text>
                </View>
            )}

            <View className="px-1">
                <SectionLabel className="mb-4">Como jogar</SectionLabel>

                {game.howToPlaySteps.map((stepText, index) => {
                    const isLastStep = index === game.howToPlaySteps.length - 1;

                    return (
                        <View key={stepText} className="flex-row gap-4">
                            <View className="items-center">
                                <View className="h-9 w-9 items-center justify-center rounded-full border-2 border-outline bg-sunny">
                                    <Text className="font-display text-lg text-outline">{index + 1}</Text>
                                </View>
                                {isLastStep ? null : <View className="my-1 w-1 flex-1 rounded-full bg-sunny/50" />}
                            </View>

                            <Text
                                className={cn(
                                    "flex-1 pt-1.5 font-medium text-lg leading-6 text-ink",
                                    !isLastStep && "pb-6",
                                )}
                            >
                                {stepText}
                            </Text>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};
