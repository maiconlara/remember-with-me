import { LoadingView } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { PlacesGame } from "@/features/games/places";

export default function PlacesGameScreen() {
    const { data: gameLevels } = useGetGameLevels();

    if (!gameLevels) return <LoadingView />;

    return <PlacesGame savedLevelState={gameLevels.places} />;
}
