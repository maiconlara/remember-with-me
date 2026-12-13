import { LoadingView } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { ShoppingGame } from "@/features/games/shopping";

export default function ShoppingGameScreen() {
    const { data: gameLevels } = useGetGameLevels();

    if (!gameLevels) return <LoadingView />;

    return <ShoppingGame savedLevelState={gameLevels.shopping} />;
}
