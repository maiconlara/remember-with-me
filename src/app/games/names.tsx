import { LoadingView } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { NamesGame } from "@/features/games/names";
import { GameScene } from "@/features/games/shared";

export default function NamesGameScreen() {
    const { data: gameLevels } = useGetGameLevels();

    return (
        <GameScene gameId="names">
            {gameLevels ? <NamesGame savedLevelState={gameLevels.names} /> : <LoadingView />}
        </GameScene>
    );
}
