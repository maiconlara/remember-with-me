import { LoadingView } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { GameScene } from "@/features/games/shared";
import { ShoppingGame } from "@/features/games/shopping";

export default function ShoppingGameScreen() {
    const { data: gameLevels } = useGetGameLevels();

    return (
        <GameScene gameId="shopping">
            {gameLevels ? <ShoppingGame savedLevelState={gameLevels.shopping} /> : <LoadingView />}
        </GameScene>
    );
}
