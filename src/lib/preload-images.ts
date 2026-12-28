import { Platform } from "react-native";

import { Asset } from "expo-asset";
import { Image, type ImageRef } from "expo-image";

const readyImages = new Map<number, ImageRef>();

/**
 * Opens an image and keeps it in memory for as long as the game is open. On
 * phones `Image.prefetch` only takes web addresses, so it never got to the
 * files shipped with the app and every screen opened them again by itself.
 */
const keepImageReady = async (imageModule: number): Promise<void> => {
    if (readyImages.has(imageModule)) return;
    readyImages.set(imageModule, await Image.loadAsync(imageModule));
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
 * Image already open in memory, or `undefined` when it was not prepared, such
 * as on the web, where the browser keeps its own cache.
 */
export const getReadyImage = (imageModule: number): ImageRef | undefined => readyImages.get(imageModule);
