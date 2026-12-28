import { NO_SAVED_OUTFITS } from "../storage";
import type { ICloudSdk } from "./cloud-sdk";
import { withTimeout } from "./with-timeout";

const PLAYERS_COLLECTION = "players";
const PLAYER_SAVE_SCHEMA_VERSION = 1;
const FIRESTORE_REQUEST_TIMEOUT_MS = 15_000;

const getPlayerSaveReference = (cloudSdk: ICloudSdk, playerId: string) => {
    const { doc, getFirestore } = cloudSdk.firestore;
    return doc(getFirestore(), PLAYERS_COLLECTION, playerId);
};

/**
 * Reads the player's copy in Firestore. Without internet it answers from the
 * Firestore cache on the phone, or fails when nothing is cached.
 *
 * @returns The copy, or `null` when the player has never saved one.
 */
export const fetchRemotePlayerSave = async (cloudSdk: ICloudSdk, playerId: string): Promise<TPlayerSave | null> => {
    const snapshot = await withTimeout(
        cloudSdk.firestore.getDoc(getPlayerSaveReference(cloudSdk, playerId)),
        FIRESTORE_REQUEST_TIMEOUT_MS,
    );
    if (!snapshot.exists()) return null;

    const playerSaveDocument = snapshot.data();

    return {
        gameLevels: playerSaveDocument.gameLevels ?? {},
        progress: playerSaveDocument.progress ?? {},
        rewards: playerSaveDocument.rewards ?? {},
        outfits: { ...NO_SAVED_OUTFITS, ...playerSaveDocument.outfits },
        resetAt: typeof playerSaveDocument.resetAt === "number" ? playerSaveDocument.resetAt : 0,
    };
};

/**
 * Replaces the player's copy in Firestore. When the phone is offline the
 * request times out, but Firestore keeps the write queued and sends it as soon
 * as the internet comes back.
 */
export const uploadRemotePlayerSave = (cloudSdk: ICloudSdk, playerId: string, playerSave: TPlayerSave) => {
    const { serverTimestamp, setDoc } = cloudSdk.firestore;

    return withTimeout(
        setDoc(getPlayerSaveReference(cloudSdk, playerId), {
            schemaVersion: PLAYER_SAVE_SCHEMA_VERSION,
            gameLevels: playerSave.gameLevels,
            progress: playerSave.progress,
            rewards: playerSave.rewards,
            outfits: playerSave.outfits,
            resetAt: playerSave.resetAt,
            updatedAt: serverTimestamp(),
        }),
        FIRESTORE_REQUEST_TIMEOUT_MS,
    );
};

export const deleteRemotePlayerSave = (cloudSdk: ICloudSdk, playerId: string) =>
    withTimeout(cloudSdk.firestore.deleteDoc(getPlayerSaveReference(cloudSdk, playerId)), FIRESTORE_REQUEST_TIMEOUT_MS);
