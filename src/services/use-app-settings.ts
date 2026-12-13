import { useMutation, useQuery } from "@tanstack/react-query";

import {
    DEFAULT_APP_SETTINGS,
    QUERY_KEYS,
    applyMusicVolume,
    getAppSettings,
    queryClient,
    saveMusicVolume,
} from "@/lib";

export const useGetAppSettings = () => useQuery({ queryKey: QUERY_KEYS.appSettings, queryFn: getAppSettings });

/**
 * Plays the music at a new volume and shows it on screen without saving it,
 * so the slider answers the finger while it is still dragging.
 *
 * @param musicVolume - From 0 (no music) to 1 (the loudest the game allows).
 */
export const previewMusicVolume = (musicVolume: number) => {
    applyMusicVolume(musicVolume);
    const currentSettings = queryClient.getQueryData<TAppSettings>(QUERY_KEYS.appSettings) ?? DEFAULT_APP_SETTINGS;
    queryClient.setQueryData(QUERY_KEYS.appSettings, { ...currentSettings, musicVolume });
};

/**
 * Saves the music volume. The cache is not overwritten after saving, because
 * a slower save of an earlier change would bring an old volume back for a
 * moment.
 */
export const useSaveMusicVolume = () =>
    useMutation({
        mutationFn: saveMusicVolume,
        onMutate: previewMusicVolume,
    });
