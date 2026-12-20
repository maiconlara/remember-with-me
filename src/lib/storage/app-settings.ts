import { DEFAULT_MUSIC_VOLUME } from "../background-music";
import { DEFAULT_TAP_SOUND_VOLUME } from "../tap-sound";
import { readJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";

export const DEFAULT_APP_SETTINGS: TAppSettings = {
    musicVolume: DEFAULT_MUSIC_VOLUME,
    tapSoundVolume: DEFAULT_TAP_SOUND_VOLUME,
    dailyReminderChoice: "undecided",
};

export const getAppSettings = async (): Promise<TAppSettings> => ({
    ...DEFAULT_APP_SETTINGS,
    ...(await readJson<Partial<TAppSettings>>(STORAGE_KEYS.APP_SETTINGS, {})),
});

const saveAppSettingsChange = (settingsChange: Partial<TAppSettings>): Promise<TAppSettings> =>
    updateJson(STORAGE_KEYS.APP_SETTINGS, DEFAULT_APP_SETTINGS, (currentSettings) => ({
        ...DEFAULT_APP_SETTINGS,
        ...currentSettings,
        ...settingsChange,
    }));

export const saveMusicVolume = (musicVolume: number) => saveAppSettingsChange({ musicVolume });

export const saveTapSoundVolume = (tapSoundVolume: number) => saveAppSettingsChange({ tapSoundVolume });

export const saveDailyReminderChoice = (dailyReminderChoice: TDailyReminderChoice) =>
    saveAppSettingsChange({ dailyReminderChoice });
