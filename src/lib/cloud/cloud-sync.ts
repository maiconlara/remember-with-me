import { AppState } from "react-native";

import { getLastDateKeys } from "@/shared/utils";

import { syncDailyReminders } from "../daily-reminder";
import { QUERY_KEYS, queryClient } from "../react-query";
import {
    NO_SAVED_OUTFITS,
    completeGameLevels,
    keepHistorySince,
    mergeRemoteSaveIntoLocal,
    sumRewards,
} from "../storage";
import {
    type ICloudAccount,
    confirmCloudAccountExists,
    deleteAccountAndRemoteSave,
    isCloudAccountRejected,
    listenToCloudAccount,
    signInWithGoogleAccount,
    signOutOfAccounts,
} from "./cloud-account";
import { isCloudSaveConfigured, loadCloudSdk } from "./cloud-sdk";
import { areJsonValuesEqual } from "./json-equality";
import { fetchRemotePlayerSave, uploadRemotePlayerSave } from "./remote-player-save";

export type TCloudSyncState = "idle" | "syncing" | "saved" | "waiting-for-internet";

/**
 * What the card in the progress screen tells about the cloud copy.
 *
 * `lastSavedAt` is when the copy last matched the phone, in milliseconds
 * since 1970, or `null` before the first sync since the app opened.
 */
export interface ICloudSyncStatus {
    state: TCloudSyncState;
    lastSavedAt: number | null;
}

const CLOUD_SYNC_DELAY_MS = 3 * 60 * 1000;
const CLOUD_HISTORY_DAY_COUNT = 400;
const EMPTY_PLAYER_SAVE: TPlayerSave = {
    gameLevels: {},
    progress: {},
    rewards: {},
    outfits: NO_SAVED_OUTFITS,
    resetAt: 0,
};
const IDLE_SYNC_STATUS: ICloudSyncStatus = { state: "idle", lastSavedAt: null };

let hasStartedCloudSync = false;
let currentCloudAccount: ICloudAccount | null = null;
let cloudSyncStatus = IDLE_SYNC_STATUS;
let pendingSyncTimeout: ReturnType<typeof setTimeout> | null = null;
let runningSync: Promise<void> | null = null;
let isAnotherSyncNeeded = false;
let isDeletingCloudAccount = false;
let resolveFirstCloudAccount: (cloudAccount: ICloudAccount | null) => void = () => undefined;

const firstCloudAccount = new Promise<ICloudAccount | null>((resolve) => {
    resolveFirstCloudAccount = resolve;
});

const setCloudSyncStatus = (nextStatus: ICloudSyncStatus) => {
    cloudSyncStatus = nextStatus;
    queryClient.setQueryData(QUERY_KEYS.cloudSyncStatus, nextStatus);
};

/**
 * Shows the merged progress on screen and updates the noon reminders, since
 * today's training may have been done on another phone.
 */
const applyMergedSave = (mergedSave: TPlayerSave) => {
    queryClient.setQueryData(QUERY_KEYS.gameLevels, completeGameLevels(mergedSave.gameLevels));
    queryClient.setQueryData(QUERY_KEYS.progress, mergedSave.progress);
    queryClient.setQueryData(QUERY_KEYS.rewardTotals, sumRewards(mergedSave.rewards));
    queryClient.setQueryData(QUERY_KEYS.outfits, mergedSave.outfits);
    void syncDailyReminders();
};

const cancelPendingSync = () => {
    if (!pendingSyncTimeout) return;
    clearTimeout(pendingSyncTimeout);
    pendingSyncTimeout = null;
};

/**
 * Brings the cloud copy and the phone copy together: reads the cloud copy,
 * merges it into the phone, and sends the merged result back when it differs.
 * The cloud keeps only the last days of history, so its document stays small.
 * A missing cloud copy may mean the account was deleted elsewhere, so the
 * account is checked before a new copy is created. When a sync fails because
 * the account no longer exists, the game signs out and keeps the progress on
 * the phone.
 */
const syncWithCloud = async (): Promise<void> => {
    const cloudSdk = await loadCloudSdk();
    const cloudAccount = currentCloudAccount;
    if (!cloudSdk || !cloudAccount || isDeletingCloudAccount) return;

    const isStillSameAccount = () => currentCloudAccount?.id === cloudAccount.id;
    setCloudSyncStatus({ ...cloudSyncStatus, state: "syncing" });

    try {
        const remoteSave = await fetchRemotePlayerSave(cloudSdk, cloudAccount.id);
        if (!remoteSave) await confirmCloudAccountExists(cloudSdk);
        if (!isStillSameAccount()) return;

        const mergedSave = await mergeRemoteSaveIntoLocal(remoteSave ?? EMPTY_PLAYER_SAVE);
        applyMergedSave(mergedSave);

        const [firstCloudDateKey] = getLastDateKeys(CLOUD_HISTORY_DAY_COUNT, new Date());
        const cloudSave: TPlayerSave = {
            ...mergedSave,
            progress: keepHistorySince(mergedSave.progress, firstCloudDateKey),
        };

        if (!areJsonValuesEqual(cloudSave, remoteSave)) {
            await uploadRemotePlayerSave(cloudSdk, cloudAccount.id, cloudSave);
        }

        if (isStillSameAccount()) setCloudSyncStatus({ state: "saved", lastSavedAt: Date.now() });
    } catch (error) {
        if (__DEV__) console.warn("Cloud sync failed", error);
        if (!isStillSameAccount()) return;

        setCloudSyncStatus({ ...cloudSyncStatus, state: "waiting-for-internet" });
        if (await isCloudAccountRejected(cloudSdk)) await signOutOfAccounts(cloudSdk);
    }
};

/**
 * Syncs right away. A call made while a sync runs schedules one more sync
 * after it, so no change is left behind.
 */
export const flushCloudSync = (): Promise<void> => {
    cancelPendingSync();

    if (runningSync) {
        isAnotherSyncNeeded = true;
        return runningSync;
    }

    runningSync = syncWithCloud().finally(() => {
        runningSync = null;
        if (!isAnotherSyncNeeded) return;
        isAnotherSyncNeeded = false;
        void flushCloudSync();
    });

    return runningSync;
};

/**
 * Asks for a sync after a local change. Changes made close together share a
 * single sync a few minutes later, so a training session does not send one
 * copy per round.
 */
export const requestCloudSync = () => {
    if (!currentCloudAccount || pendingSyncTimeout) return;

    pendingSyncTimeout = setTimeout(() => {
        pendingSyncTimeout = null;
        void flushCloudSync();
    }, CLOUD_SYNC_DELAY_MS);
};

const storeCloudAccount = (cloudAccount: ICloudAccount | null) => {
    const hasJustSignedIn = cloudAccount !== null && cloudAccount.id !== currentCloudAccount?.id;

    currentCloudAccount = cloudAccount;
    resolveFirstCloudAccount(cloudAccount);
    queryClient.setQueryData(QUERY_KEYS.cloudAccount, cloudAccount);

    if (hasJustSignedIn) {
        void flushCloudSync();
        return;
    }
    if (!cloudAccount) {
        cancelPendingSync();
        setCloudSyncStatus(IDLE_SYNC_STATUS);
    }
};

/**
 * Starts following the signed-in account once: syncs when the app opens with
 * an account, when the player signs in and when the app goes to the
 * background. Does nothing where the cloud copy is not available.
 */
export const startCloudSync = () => {
    if (hasStartedCloudSync) return;
    hasStartedCloudSync = true;

    loadCloudSdk()
        .then((cloudSdk) => {
            if (!cloudSdk) {
                resolveFirstCloudAccount(null);
                return;
            }

            listenToCloudAccount(cloudSdk, storeCloudAccount);
            AppState.addEventListener("change", (appState) => {
                if (appState === "background") void flushCloudSync();
            });
        })
        .catch((error: unknown) => {
            if (__DEV__) console.warn("Cloud save could not start", error);
            resolveFirstCloudAccount(null);
        });
};

/**
 * @returns The signed-in account as soon as Firebase restores it, or `null`.
 */
export const waitForCloudAccount = (): Promise<ICloudAccount | null> => {
    startCloudSync();
    return firstCloudAccount;
};

export const getCloudSyncStatus = (): ICloudSyncStatus => cloudSyncStatus;

export const isCloudSaveAvailable = isCloudSaveConfigured;

/**
 * Signs in with Google. The progress merges with the cloud copy right after.
 *
 * @returns `false` when the player closes the account picker.
 */
export const signInToCloud = async (): Promise<boolean> => {
    const cloudSdk = await loadCloudSdk();
    return cloudSdk ? signInWithGoogleAccount(cloudSdk) : false;
};

/**
 * Sends the latest progress, then signs out. The progress stays on the phone.
 */
export const signOutOfCloud = async (): Promise<void> => {
    const cloudSdk = await loadCloudSdk();
    if (!cloudSdk) return;

    await flushCloudSync();
    await signOutOfAccounts(cloudSdk);
};

/**
 * Deletes the account and its cloud copy, with syncing paused so the copy is
 * not sent again halfway. The progress stays on the phone.
 *
 * @returns `false` when the player closes the account picker.
 */
export const deleteCloudAccount = async (): Promise<boolean> => {
    const cloudSdk = await loadCloudSdk();
    if (!cloudSdk) return false;

    isDeletingCloudAccount = true;
    cancelPendingSync();

    try {
        await runningSync;
        return await deleteAccountAndRemoteSave(cloudSdk);
    } finally {
        isDeletingCloudAccount = false;
    }
};
