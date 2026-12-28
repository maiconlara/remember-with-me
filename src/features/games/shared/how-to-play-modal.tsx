import { Text, View } from "react-native";

import { GameModal, WindowCard } from "@/shared/components";
import { Button } from "@/shared/components/ui";

import { GAME_CATALOG } from "./game-catalog";
import { HowToPlaySteps } from "./how-to-play-steps";
import { MAX_STARS_PER_LEVEL, STARS_TO_OPEN_NEXT_LEVEL } from "./level-progress";
import { LevelStars } from "./level-stars";

interface IHowToPlayModalProps {
    gameId: TGameId;
    level: number;
    hasStarGoals: boolean;
    onClose: () => void;
}

const STAR_SIZE = 26;

/**
 * Window over a game that explains how to play and, outside the training, what
 * earns the stars. It is drawn inside the screen, since a window of its own
 * would bring the bars of the phone back.
 */
export const HowToPlayModal = ({ gameId, level, hasStarGoals, onClose }: IHowToPlayModalProps) => {
    const { describePerfectRound } = GAME_CATALOG[gameId];
    const starGoals = [
        { stars: MAX_STARS_PER_LEVEL, text: `${describePerfectRound(level)}.` },
        { stars: STARS_TO_OPEN_NEXT_LEVEL, text: "A próxima fase abre." },
    ];

    return (
        <View className="absolute inset-0">
            <GameModal title="Como jogar" onClose={onClose} closeLabel="Fechar">
                <HowToPlaySteps gameId={gameId} />

                {hasStarGoals ? (
                    <WindowCard className="gap-2.5">
                        {starGoals.map(({ stars, text }) => (
                            <View
                                key={stars}
                                className="flex-row items-center gap-3"
                                accessible
                                accessibilityLabel={`${stars} estrelas: ${text}`}
                            >
                                <LevelStars stars={stars} size={STAR_SIZE} />
                                <Text className="flex-1 font-semibold text-base leading-5 text-outline">{text}</Text>
                            </View>
                        ))}
                    </WindowCard>
                ) : null}

                <Button onPress={onClose} testID="help-close">
                    Entendi
                </Button>
            </GameModal>
        </View>
    );
};
