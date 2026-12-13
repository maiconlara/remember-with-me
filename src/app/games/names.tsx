import { LoadingView } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { NamesGame } from "@/features/games/names";

export default function NamesGameScreen() {
    const { data: gameLevels } = useGetGameLevels();

    if (!gameLevels) return <LoadingView />;

    return <NamesGame savedLevelState={gameLevels.names} />;
}
