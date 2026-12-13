import { Asset } from "expo-asset";
import { Image } from "expo-image";

/**
 * Loads images shipped with the app into the image cache, so the screens
 * that use them draw them right away instead of loading on first show.
 *
 * @param imageModules - Bundled images, as returned by `require`.
 * @returns `true` when every image is cached, `false` when any failed.
 */
export const preloadBundledImages = async (imageModules: number[]): Promise<boolean> => {
    const assets = await Asset.loadAsync(imageModules);
    return Image.prefetch(
        assets.map((asset) => asset.localUri ?? asset.uri),
        "memory-disk",
    );
};
