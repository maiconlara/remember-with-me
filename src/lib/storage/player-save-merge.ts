import { type TOutfitItemId, keepOwnedPieces } from "@/shared/outfits";

import { completeLevelState } from "./game-level-state";
import { NO_SAVED_OUTFITS } from "./outfits";

/**
 * Tells whether data saved at `updatedAt` survives the last erase of the
 * history. Without any erase, everything is kept.
 */
const isSavedAfterReset = (updatedAt: number | undefined, resetAt: number): boolean =>
    resetAt === 0 || (updatedAt ?? 0) > resetAt;

const mergeStarsByLevel = (localStars: number[], remoteStars: number[]): number[] =>
    Array.from({ length: Math.max(localStars.length, remoteStars.length) }, (_, index) =>
        Math.max(localStars[index] ?? 0, remoteStars[index] ?? 0),
    );

/**
 * Merges the two copies of one game. Stars and open levels keep the best of
 * both, while the training level comes from the copy saved last, since the
 * training level also goes down after mistakes.
 */
const mergeLevelStates = (
    localState: Partial<TGameLevelState> | undefined,
    remoteState: Partial<TGameLevelState> | undefined,
    resetAt: number,
): TGameLevelState | undefined => {
    const keptLocalState =
        localState && isSavedAfterReset(localState.updatedAt, resetAt) ? completeLevelState(localState) : undefined;
    const keptRemoteState =
        remoteState && isSavedAfterReset(remoteState.updatedAt, resetAt) ? completeLevelState(remoteState) : undefined;

    if (!keptLocalState || !keptRemoteState) {
        const onlyState = keptLocalState ?? keptRemoteState;
        return onlyState && { ...onlyState, updatedAt: onlyState.updatedAt ?? 0 };
    }

    const localUpdatedAt = keptLocalState.updatedAt ?? 0;
    const remoteUpdatedAt = keptRemoteState.updatedAt ?? 0;
    const latestState = remoteUpdatedAt > localUpdatedAt ? keptRemoteState : keptLocalState;

    return {
        level: latestState.level,
        isCalibrating: latestState.isCalibrating,
        highestUnlockedLevel: Math.max(
            keptLocalState.highestUnlockedLevel,
            keptRemoteState.highestUnlockedLevel,
            latestState.level,
        ),
        starsByLevel: mergeStarsByLevel(keptLocalState.starsByLevel, keptRemoteState.starsByLevel),
        updatedAt: Math.max(localUpdatedAt, remoteUpdatedAt),
    };
};

/**
 * Merges the levels saved on the phone with the ones from the cloud.
 *
 * @param resetAt - Last erase of the history known by either copy.
 */
export const mergeSavedGameLevels = (
    localLevels: TSavedGameLevels,
    remoteLevels: TSavedGameLevels,
    resetAt: number,
): TSavedGameLevels => {
    const gameIds = Object.keys({ ...localLevels, ...remoteLevels }) as TGameId[];
    const mergedLevels: TSavedGameLevels = {};

    for (const gameId of gameIds) {
        const mergedState = mergeLevelStates(localLevels[gameId], remoteLevels[gameId], resetAt);
        if (mergedState) mergedLevels[gameId] = mergedState;
    }

    return mergedLevels;
};

/**
 * Picks the copy of one game's day with more rounds. The totals of the two
 * copies cannot be added up, since one of them may already include the other.
 */
const pickFullerGameDay = (
    localStats: TGameDayStats | undefined,
    remoteStats: TGameDayStats | undefined,
): TGameDayStats | undefined => {
    if (!localStats || !remoteStats) return localStats ?? remoteStats;
    return remoteStats.rounds > localStats.rounds ? remoteStats : localStats;
};

const mergeDayLogs = (
    localDay: TDayLog | undefined,
    remoteDay: TDayLog | undefined,
    resetAt: number,
): TDayLog | undefined => {
    const keptLocalDay = localDay && isSavedAfterReset(localDay.updatedAt, resetAt) ? localDay : undefined;
    const keptRemoteDay = remoteDay && isSavedAfterReset(remoteDay.updatedAt, resetAt) ? remoteDay : undefined;

    if (!keptLocalDay || !keptRemoteDay) {
        const onlyDay = keptLocalDay ?? keptRemoteDay;
        return onlyDay && { ...onlyDay, updatedAt: onlyDay.updatedAt ?? 0 };
    }

    const gameIds = Object.keys({ ...keptLocalDay.games, ...keptRemoteDay.games }) as TGameId[];
    const games: TDayLog["games"] = {};

    for (const gameId of gameIds) {
        const gameStats = pickFullerGameDay(keptLocalDay.games[gameId], keptRemoteDay.games[gameId]);
        if (gameStats) games[gameId] = gameStats;
    }

    return {
        dateKey: keptLocalDay.dateKey,
        isDailySessionCompleted: keptLocalDay.isDailySessionCompleted || keptRemoteDay.isDailySessionCompleted,
        completedTrainingSteps: Math.max(
            keptLocalDay.completedTrainingSteps ?? 0,
            keptRemoteDay.completedTrainingSteps ?? 0,
        ),
        hasReceivedTrainingPrize: Boolean(
            keptLocalDay.hasReceivedTrainingPrize || keptRemoteDay.hasReceivedTrainingPrize,
        ),
        games,
        updatedAt: Math.max(keptLocalDay.updatedAt ?? 0, keptRemoteDay.updatedAt ?? 0),
    };
};

/**
 * Merges the history saved on the phone with the one from the cloud: every
 * day of both, and for a day on both, each game from the copy with more rounds.
 *
 * @param resetAt - Last erase of the history known by either copy.
 */
export const mergeProgressHistories = (
    localHistory: TProgressHistory,
    remoteHistory: TProgressHistory,
    resetAt: number,
): TProgressHistory => {
    const dateKeys = Object.keys({ ...localHistory, ...remoteHistory });
    const mergedHistory: TProgressHistory = {};

    for (const dateKey of dateKeys) {
        const mergedDay = mergeDayLogs(localHistory[dateKey], remoteHistory[dateKey], resetAt);
        if (mergedDay) mergedHistory[dateKey] = mergedDay;
    }

    return mergedHistory;
};

/**
 * Merges the rewards saved on the phone with the ones from the cloud: every
 * phone of both, with the larger amounts for a phone that is on both.
 *
 * @param resetAt - Last erase of the history known by either copy.
 */
export const mergeRewardsByPhone = (
    localRewards: TRewardsByPhone,
    remoteRewards: TRewardsByPhone,
    resetAt: number,
): TRewardsByPhone => {
    const mergedRewards: TRewardsByPhone = {};

    for (const [phoneCode, phoneRewards] of [...Object.entries(localRewards), ...Object.entries(remoteRewards)]) {
        if (!isSavedAfterReset(phoneRewards.updatedAt, resetAt)) continue;

        const otherCopy = mergedRewards[phoneCode] ?? phoneRewards;
        mergedRewards[phoneCode] = {
            peanuts: Math.max(otherCopy.peanuts, phoneRewards.peanuts),
            experience: Math.max(otherCopy.experience, phoneRewards.experience),
            updatedAt: Math.max(otherCopy.updatedAt, phoneRewards.updatedAt),
        };
    }

    return mergedRewards;
};

/**
 * Joins the accessories bought on both copies. One that is on both was paid
 * once, on the day it was first bought.
 */
const mergePurchases = (
    localPurchases: TPurchasesByItem,
    remotePurchases: TPurchasesByItem,
    resetAt: number,
): TPurchasesByItem => {
    const itemIds = Object.keys({ ...localPurchases, ...remotePurchases }) as TOutfitItemId[];
    const mergedPurchases: TPurchasesByItem = {};

    for (const itemId of itemIds) {
        const [firstPurchase] = [localPurchases[itemId], remotePurchases[itemId]]
            .filter((purchase) => purchase !== undefined)
            .filter(({ boughtAt }) => isSavedAfterReset(boughtAt, resetAt))
            .sort((purchase, otherPurchase) => purchase.boughtAt - otherPurchase.boughtAt);
        if (firstPurchase) mergedPurchases[itemId] = firstPurchase;
    }

    return mergedPurchases;
};

/**
 * Merges the accessories saved on the phone with the ones from the cloud:
 * every one bought on either copy, with the elephant dressed as the player
 * left it last.
 *
 * @param resetAt - Last erase of the history known by either copy.
 */
export const mergeSavedOutfits = (
    localOutfits: TSavedOutfits,
    remoteOutfits: TSavedOutfits,
    resetAt: number,
): TSavedOutfits => {
    const purchasesByItem = mergePurchases(localOutfits.purchasesByItem, remoteOutfits.purchasesByItem, resetAt);
    const latestOutfits =
        remoteOutfits.wornOutfitUpdatedAt > localOutfits.wornOutfitUpdatedAt ? remoteOutfits : localOutfits;
    const { wornOutfit, wornOutfitUpdatedAt } = isSavedAfterReset(latestOutfits.wornOutfitUpdatedAt, resetAt)
        ? latestOutfits
        : NO_SAVED_OUTFITS;

    return { purchasesByItem, wornOutfit: keepOwnedPieces(wornOutfit, purchasesByItem), wornOutfitUpdatedAt };
};

/**
 * Keeps only the days from `firstDateKey` on, so the cloud copy stays small.
 *
 * @param firstDateKey - Oldest day to keep, in the `YYYY-MM-DD` format.
 */
export const keepHistorySince = (history: TProgressHistory, firstDateKey: string): TProgressHistory =>
    Object.fromEntries(Object.entries(history).filter(([dateKey]) => dateKey >= firstDateKey));
