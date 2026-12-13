import { LoadingView } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { PairsGame } from "@/features/games/pairs";

export default function PairsGameScreen() {
    const { data: gameLevels } = useGetGameLevels();

    if (!gameLevels) return <LoadingView />;

    return <PairsGame savedLevelState={gameLevels.pairs} />;
}
