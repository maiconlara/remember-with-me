import { LoadingView, PaintedBackground } from "@/shared/components";

import { useGetProgressHistory, useGetRewardTotals } from "@/services";

import { TrainingCompleted } from "./training-completed";

/**
 * End of the daily training, shown once the history and the peanuts of the
 * player are loaded.
 */
export const SessionDone = () => {
    const { data: history } = useGetProgressHistory();
    const { data: rewardTotals } = useGetRewardTotals();

    return (
        <PaintedBackground sceneName="scenePark">
            {history && rewardTotals ? <TrainingCompleted history={history} /> : <LoadingView />}
        </PaintedBackground>
    );
};
