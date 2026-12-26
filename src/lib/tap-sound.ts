import { playTapHaptic } from "./haptics";
import { createSoundEffect } from "./sound-effect";

export const DEFAULT_TAP_SOUND_VOLUME = 0.5;

const tapSound = createSoundEffect({
    soundFile: require("../assets/audio/tap-bloop.wav"),
    name: "Tap sound",
    playerCount: 4,
    loudestPlayerVolume: 0.37,
    startingVolume: DEFAULT_TAP_SOUND_VOLUME,
});

/**
 * Sets how loud the tap sound plays, from a position of its slider, and
 * starts loading the sound the first time. The middle of the slider is the
 * soft level chosen for the game, and the end of the slider plays it at twice
 * that volume.
 *
 * @param tapSoundVolume - From 0 (no sound) to 1 (the loudest the game allows).
 */
export const applyTapSoundVolume = (tapSoundVolume: number) => tapSound.applyVolume(tapSoundVolume);

/**
 * Plays the soft "bloop" of a tap.
 */
export const playTapSound = () => tapSound.play();

/**
 * Touch feedback of buttons and game pieces: the tap sound and, on phones, a
 * light vibration.
 */
export const playTapFeedback = () => {
    playTapSound();
    playTapHaptic();
};
