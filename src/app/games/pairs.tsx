import { LoadingView } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { PairsGame } from "@/features/games/pairs";
import { GameScene } from "@/features/games/shared";

export default function PairsGameScreen() {
    const { data: gameLevels } = useGetGameLevels();

    return (
        <GameScene gameId="pairs">
            {gameLevels ? <PairsGame savedLevelState={gameLevels.pairs} /> : <LoadingView />}
        </GameScene>
    );
}
