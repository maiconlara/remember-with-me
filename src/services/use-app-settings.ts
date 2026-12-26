import { useMutation, useQuery } from "@tanstack/react-query";

import {
    DEFAULT_APP_SETTINGS,
    QUERY_KEYS,
    applyMusicVolume,
    applyRewardSoundsVolume,
    applyTapSoundVolume,
    getAppSettings,
    queryClient,
    saveMusicVolume,
    saveTapSoundVolume,
} from "@/lib";

/**
 * Fills the settings missing from a cached copy with their defaults, such as a
 * setting added after the copy was read.
 */
const completeAppSettings = (settings: Partial<TAppSettings>): TAppSettings => ({
    ...DEFAULT_APP_SETTINGS,
    ...settings,
});

export const useGetAppSettings = () =>
    useQuery({ queryKey: QUERY_KEYS.appSettings, queryFn: getAppSettings, select: completeAppSettings });

/**
 * Shows a settings change on screen right away, keeping the other settings as
 * they are in the cache.
 */
export const showAppSettingsChange = (settingsChange: Partial<TAppSettings>) => {
    const currentSettings = queryClient.getQueryData<Partial<TAppSettings>>(QUERY_KEYS.appSettings) ?? {};
    queryClient.setQueryData(QUERY_KEYS.appSettings, { ...completeAppSettings(currentSettings), ...settingsChange });
};

/**
 * Plays the music at a new volume and shows it on screen without saving it,
 * so the slider answers the finger while it is still dragging.
 *
 * @param musicVolume - From 0 (no music) to 1 (the loudest the game allows).
 */
export const previewMusicVolume = (musicVolume: number) => {
    applyMusicVolume(musicVolume);
    showAppSettingsChange({ musicVolume });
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

/**
 * Applies a new volume to the button and reward sounds and shows it on screen
 * without saving it, so the slider answers the finger while it is still
 * dragging.
 *
 * @param tapSoundVolume - From 0 (no sound) to 1 (the loudest the game allows).
 */
export const previewTapSoundVolume = (tapSoundVolume: number) => {
    applyTapSoundVolume(tapSoundVolume);
    applyRewardSoundsVolume(tapSoundVolume);
    showAppSettingsChange({ tapSoundVolume });
};

/**
 * Saves the volume of the button and reward sounds. Like the music volume, the
 * cache is not overwritten after saving.
 */
export const useSaveTapSoundVolume = () =>
    useMutation({
        mutationFn: saveTapSoundVolume,
        onMutate: previewTapSoundVolume,
    });
