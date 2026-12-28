import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS, preloadBundledImages } from "@/lib";

const SCREEN_IMAGES_TIMEOUT_MS = 6000;

const resolveFalseAfter = (delayMs: number) =>
    new Promise<boolean>((resolve) => {
        setTimeout(() => resolve(false), delayMs);
    });

/**
 * Caches the art the loading screen needs (home scene, logo and what the
 * elephant wears), so it can replace the native splash screen without a blank
 * frame.
 *
 * @param imageModules - Bundled images the loading screen shows.
 * @param isEnabled - Starts loading only when `true`, once the clothes are known.
 */
export const usePreloadLoadingScreenImages = (imageModules: number[], isEnabled: boolean) =>
    useQuery({
        queryKey: QUERY_KEYS.loadingScreenImages,
        queryFn: () => Promise.race([preloadBundledImages(imageModules), resolveFalseAfter(SCREEN_IMAGES_TIMEOUT_MS)]),
        enabled: isEnabled,
    });

/**
 * Caches the art of the menus and pages (backgrounds, logo, mascot, covers).
 * Gives up after a few seconds, so a slow disk or network never holds the
 * app on the splash screen.
 *
 * @param imageModules - Bundled images the screens show.
 */
export const usePreloadScreenImages = (imageModules: number[]) =>
    useQuery({
        queryKey: QUERY_KEYS.screenImages,
        queryFn: () => Promise.race([preloadBundledImages(imageModules), resolveFalseAfter(SCREEN_IMAGES_TIMEOUT_MS)]),
    });

/**
 * Caches the pictures used inside the games (faces, items, card figures).
 *
 * @param imageModules - Bundled images the games show.
 * @param isEnabled - Starts loading only when `true`, so it never delays the first screen.
 */
export const usePreloadGameImages = (imageModules: number[], isEnabled: boolean) =>
    useQuery({
        queryKey: QUERY_KEYS.gameImages,
        queryFn: () => preloadBundledImages(imageModules),
        enabled: isEnabled,
    });
