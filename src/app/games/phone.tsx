import { LoadingView } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { PhoneGame } from "@/features/games/phone";
import { GameScene } from "@/features/games/shared";

export default function PhoneGameScreen() {
    const { data: gameLevels } = useGetGameLevels();

    return (
        <GameScene gameId="phone">
            {gameLevels ? <PhoneGame savedLevelState={gameLevels.phone} /> : <LoadingView />}
        </GameScene>
    );
}
