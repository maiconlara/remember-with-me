import { Platform } from "react-native";

import { Asset } from "expo-asset";
import { Image, type ImageRef } from "expo-image";

import { removeOldVersionImagesOnce } from "./remove-old-version-images";

/** The round on screen plus the two that may come next: another level or the same one again. */
const KEPT_ROUND_COUNT = 3;

const readyImages = new Map<number, ImageRef>();
let readyRoundImages: ReadonlyMap<number, ImageRef>[] = [];

/**
 * Image already open in memory, or `undefined` when it was not prepared, such
 * as on the web, where the browser keeps its own cache.
 */
export const getReadyImage = (imageModule: number): ImageRef | undefined =>
    readyImages.get(imageModule) ??
    readyRoundImages.find((roundImages) => roundImages.has(imageModule))?.get(imageModule);

const openImage = async (imageModule: number): Promise<ImageRef> => {
    const readyImage = getReadyImage(imageModule);
    if (readyImage) return readyImage;

    await removeOldVersionImagesOnce();
    return Image.loadAsync(imageModule);
};

/**
 * Opens an image and keeps it in memory for as long as the game is open. On
 * phones `Image.prefetch` only takes web addresses, so it never got to the
 * files shipped with the app and every screen opened them again by itself.
 */
const keepImageReady = async (imageModule: number): Promise<void> => {
    if (readyImages.has(imageModule)) return;
    readyImages.set(imageModule, await openImage(imageModule));
};

const cacheImagesInBrowser = async (imageModules: number[]): Promise<boolean> => {
    const assets = await Asset.loadAsync(imageModules);
    return Image.prefetch(
        assets.map((asset) => asset.localUri ?? asset.uri),
        "memory-disk",
    );
};

/**
 * Prepares images shipped with the app, so the screens that use them draw them
 * right away instead of loading on first show.
 *
 * @param imageModules - Bundled images, as returned by `require`.
 * @returns `true` when every image is ready, `false` when any failed.
 */
export const preloadBundledImages = async (imageModules: number[]): Promise<boolean> => {
    if (Platform.OS === "web") return cacheImagesInBrowser(imageModules);

    const results = await Promise.allSettled(imageModules.map(keepImageReady));
    return results.every(({ status }) => status === "fulfilled");
};

/**
 * Opens the pictures of a round before it starts. Only the latest rounds stay
 * in memory, since the pictures of all the games together would take too much
 * of it.
 *
 * @param imageModules - Bundled images the round shows.
 */
export const preloadRoundImages = async (imageModules: number[]): Promise<void> => {
    if (Platform.OS === "web") {
        await cacheImagesInBrowser(imageModules);
        return;
    }

    const roundImages = new Map<number, ImageRef>();
    await Promise.allSettled(
        imageModules.map(async (imageModule) => {
            roundImages.set(imageModule, await openImage(imageModule));
        }),
    );
    readyRoundImages = [...readyRoundImages, roundImages].slice(-KEPT_ROUND_COUNT);
};
