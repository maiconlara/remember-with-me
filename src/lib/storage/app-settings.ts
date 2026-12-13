import { DEFAULT_MUSIC_VOLUME } from "../background-music";
import { readJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";

export const DEFAULT_APP_SETTINGS: TAppSettings = {
    musicVolume: DEFAULT_MUSIC_VOLUME,
};

export const getAppSettings = async (): Promise<TAppSettings> => ({
    ...DEFAULT_APP_SETTINGS,
    ...(await readJson<Partial<TAppSettings>>(STORAGE_KEYS.APP_SETTINGS, {})),
});

export const saveMusicVolume = (musicVolume: number): Promise<TAppSettings> =>
    updateJson(STORAGE_KEYS.APP_SETTINGS, DEFAULT_APP_SETTINGS, (currentSettings) => ({
        ...DEFAULT_APP_SETTINGS,
        ...currentSettings,
        musicVolume,
    }));
