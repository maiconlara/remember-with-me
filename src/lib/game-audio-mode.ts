import { setAudioModeAsync } from "expo-audio";

let isGameAudioModeSet = false;

/**
 * Sets once how the game sounds behave on the phone: they play even on silent
 * or vibrate, since the volume sliders in the settings are how players turn
 * them off, and they mix with sound from other apps instead of stopping them.
 */
export const setGameAudioModeOnce = () => {
    if (isGameAudioModeSet) return;
    isGameAudioModeSet = true;

    setAudioModeAsync({
        playsInSilentMode: true,
        interruptionMode: "mixWithOthers",
        shouldPlayInBackground: false,
    }).catch((error: unknown) => console.warn(`Could not set the audio mode: ${String(error)}`));
};
