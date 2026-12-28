import { useState } from "react";

import { useQueries } from "@tanstack/react-query";

import { QUERY_KEYS, preloadRoundImages } from "@/lib";

interface IPreparedRound {
    level: number;
}

interface IUsePreparedRoundsOptions<TRound extends IPreparedRound> {
    gameId: TGameId;
    levels: readonly number[];
    isWaitingToPlay: boolean;
    buildRound: (level: number) => TRound;
    listRoundPictures: (round: TRound) => number[];
}

/**
 * Creates the next round of a game while the player is still on the path of
 * levels or on a result, and opens its pictures, so the round starts with
 * everything already drawn.
 *
 * @param options.levels - Levels the player may start from this screen.
 * @param options.isWaitingToPlay - Whether no round is running, which is when
 *             the next ones are prepared.
 * @returns A function that gives the round of a level, created on the spot when
 *          the player was faster than the pictures. Each round is given once.
 */
export const usePreparedRounds = <TRound extends IPreparedRound>({
    gameId,
    levels,
    isWaitingToPlay,
    buildRound,
    listRoundPictures,
}: IUsePreparedRoundsOptions<TRound>) => {
    const [takenRoundCount, setTakenRoundCount] = useState(0);

    const preparedRounds = useQueries({
        queries: [...new Set(levels)].map((level) => ({
            queryKey: [...QUERY_KEYS.preparedRounds, gameId, level, takenRoundCount],
            queryFn: async () => {
                const round = buildRound(level);
                await preloadRoundImages(listRoundPictures(round));
                return round;
            },
            enabled: isWaitingToPlay,
            gcTime: 0,
        })),
    });

    return (level: number): TRound => {
        setTakenRoundCount(takenRoundCount + 1);
        return preparedRounds.find(({ data }) => data?.level === level)?.data ?? buildRound(level);
    };
};
