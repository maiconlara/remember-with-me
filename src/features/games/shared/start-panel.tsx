import { ReactNode } from "react";

import { Text, View } from "react-native";

import { SectionLabel } from "@/shared/components";
import { cn } from "@/shared/utils";

import { GAME_CATALOG } from "./game-catalog";
import { GameHero } from "./game-hero";

interface IStartPanelProps {
    gameId: TGameId;
    hero: ReactNode;
}

/**
 * Start screen of a game: a scene of the game, its name and the steps to
 * play laid out as a numbered path.
 */
export const StartPanel = ({ gameId, hero }: IStartPanelProps) => {
    const game = GAME_CATALOG[gameId];

    return (
        <View className="gap-6 pb-2">
            <GameHero gameId={gameId}>{hero}</GameHero>

            <View className="gap-1 px-1">
                <Text className="font-display text-[30px] leading-9 tracking-[-0.5px] text-ink">{game.title}</Text>
                <Text className="font-sans text-[17px] leading-6 text-ink-soft">{game.description}</Text>
            </View>

            <View className="px-1">
                <SectionLabel className="mb-4">Como jogar</SectionLabel>

                {game.howToPlaySteps.map((stepText, index) => {
                    const isLastStep = index === game.howToPlaySteps.length - 1;

                    return (
                        <View key={stepText} className="flex-row gap-4">
                            <View className="items-center">
                                <View className="h-9 w-9 items-center justify-center rounded-full bg-primary-500">
                                    <Text className="font-bold text-base text-white">{index + 1}</Text>
                                </View>
                                {isLastStep ? null : <View className="my-1 w-0.5 flex-1 rounded-full bg-primary-100" />}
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
