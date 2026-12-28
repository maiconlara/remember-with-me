import { LevelSelectScreen } from "./level-select-screen";
import { TrainingGameIntro } from "./training-game-intro";
import type { TGameSession } from "./use-game-session";

interface IGameStartScreenProps {
    gameId: TGameId;
    session: TGameSession;
    levelState: TGameLevelState;
    selectedLevel: number;
    onSelectLevel: (level: number) => void;
    onStart: () => void;
}

/**
 * First screen of a game: how to play when it is part of the daily training,
 * or the path to pick a level otherwise.
 */
export const GameStartScreen = ({
    gameId,
    session,
    levelState,
    selectedLevel,
    onSelectLevel,
    onStart,
}: IGameStartScreenProps) =>
    session.isTraining ? (
        <TrainingGameIntro
            gameId={gameId}
            trainingGameLabel={session.trainingGameLabel}
            onStart={onStart}
            onExit={session.exitGame}
        />
    ) : (
        <LevelSelectScreen
            gameId={gameId}
            levelState={levelState}
            selectedLevel={selectedLevel}
            onSelectLevel={onSelectLevel}
            onStart={onStart}
            onExit={session.exitGame}
        />
    );
