import { View } from "react-native";

import { LetteringText } from "@/shared/components";
import { Button } from "@/shared/components/ui";

import { GAME_CATALOG } from "./game-catalog";
import { GameLayout } from "./game-layout";
import { LevelPath } from "./level-path";
import { MAX_STARS_PER_LEVEL, countEarnedStars, getLevelStars } from "./level-progress";
import { LevelStars } from "./level-stars";
import { useGameAreaHeight } from "./use-game-area-height";

interface ILevelSelectScreenProps {
    gameId: TGameId;
    levelState: TGameLevelState;
    selectedLevel: number;
    onSelectLevel: (level: number) => void;
    onStart: () => void;
    onExit: () => void;
}

const LEVEL_FONT_SIZE = 23;
const LEVEL_MAX_FONT_SCALE = 1.2;
const STAR_SIZE = 33;

/**
 * Where the player picks a level of a game: the path with every level and, on
 * the shelf, what the chosen one asks for, its best stars and the button that
 * starts it.
 */
export const LevelSelectScreen = ({
    gameId,
    levelState,
    selectedLevel,
    onSelectLevel,
    onStart,
    onExit,
}: ILevelSelectScreenProps) => {
    const { gameAreaHeight, storeGameAreaHeight } = useGameAreaHeight("levels");
    const { maxLevel, describeLevel } = GAME_CATALOG[gameId];

    return (
        <GameLayout
            gameId={gameId}
            subtitle={`${countEarnedStars(levelState)} de ${maxLevel * MAX_STARS_PER_LEVEL} estrelas`}
            level={selectedLevel}
            isTraining={false}
            isRoundRunning={false}
            phaseKey="levels"
            onGoBack={onExit}
            goBackLabel="Voltar aos jogos"
            onContentAreaHeightChange={storeGameAreaHeight}
            shelf={
                <>
                    <View className="flex-row items-center gap-3 px-1">
                        <View className="flex-1">
                            <LetteringText
                                text={`Fase ${selectedLevel}: ${describeLevel(selectedLevel)}`}
                                largestFontSize={LEVEL_FONT_SIZE}
                                maxFontScale={LEVEL_MAX_FONT_SCALE}
                                alignment="left"
                                accessibilityRole="text"
                            />
                        </View>
                        <LevelStars stars={getLevelStars(levelState, selectedLevel)} size={STAR_SIZE} />
                    </View>
                    <Button onPress={onStart} testID={`${gameId}-start`}>
                        Jogar
                    </Button>
                </>
            }
        >
            <View className="flex-1 justify-center">
                <LevelPath
                    levelCount={maxLevel}
                    levelState={levelState}
                    selectedLevel={selectedLevel}
                    onSelectLevel={onSelectLevel}
                    availableHeight={gameAreaHeight}
                />
            </View>
        </GameLayout>
    );
};
