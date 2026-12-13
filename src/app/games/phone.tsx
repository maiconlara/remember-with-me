import { LoadingView } from "@/shared/components";

import { useGetGameLevels } from "@/services";

import { PhoneGame } from "@/features/games/phone";

export default function PhoneGameScreen() {
    const { data: gameLevels } = useGetGameLevels();

    if (!gameLevels) return <LoadingView />;

    return <PhoneGame savedLevelState={gameLevels.phone} />;
}
