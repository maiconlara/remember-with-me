import { Platform } from "react-native";

import { getLastUpdateTimeAsync } from "expo-application";
import { Image } from "expo-image";

import { readJson, updateJson } from "./storage/json-store";
import { STORAGE_KEYS } from "./storage/keys";

const NEVER_REMOVED = 0;

/**
 * Erases the pictures the phone kept from another version of the game. Android
 * finds each one by a number that changes when a version adds or removes
 * pictures, so an old copy could show up in the place of a new picture.
 */
const removeOldVersionImages = async (): Promise<void> => {
    if (Platform.OS !== "android") return;

    const installedAt = (await getLastUpdateTimeAsync()).getTime();
    const imagesInstalledAt = await readJson(STORAGE_KEYS.IMAGES_INSTALLED_AT, NEVER_REMOVED);
    if (imagesInstalledAt === installedAt) return;

    const hasRemovedImages = await Image.clearDiskCache();
    if (hasRemovedImages) await updateJson(STORAGE_KEYS.IMAGES_INSTALLED_AT, NEVER_REMOVED, () => installedAt);
};

let oldVersionImagesRemoval: Promise<void> | null = null;

/**
 * Runs the removal once each time the game opens. A failure never keeps the
 * new pictures from loading.
 */
export const removeOldVersionImagesOnce = (): Promise<void> => {
    oldVersionImagesRemoval ??= removeOldVersionImages().catch(() => undefined);
    return oldVersionImagesRemoval;
};
