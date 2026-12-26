import { createSoundEffect } from "./sound-effect";
import { DEFAULT_TAP_SOUND_VOLUME } from "./tap-sound";

const REWARD_SOUND_PLAYER_COUNT = 2;

const peanutShowerSound = createSoundEffect({
    soundFile: require("../assets/audio/peanut-shower.wav"),
    name: "Peanut shower sound",
    playerCount: REWARD_SOUND_PLAYER_COUNT,
    loudestPlayerVolume: 0.8,
    startingVolume: DEFAULT_TAP_SOUND_VOLUME,
});

const levelUpSound = createSoundEffect({
    soundFile: require("../assets/audio/level-up.wav"),
    name: "Level up sound",
    playerCount: REWARD_SOUND_PLAYER_COUNT,
    loudestPlayerVolume: 0.8,
    startingVolume: DEFAULT_TAP_SOUND_VOLUME,
});

/**
 * Sets how loud the reward sounds play and starts loading them the first
 * time. They follow the same slider as the tap sound.
 *
 * @param gameSoundsVolume - From 0 (no sound) to 1 (the loudest the game allows).
 */
export const applyRewardSoundsVolume = (gameSoundsVolume: number) => {
    peanutShowerSound.applyVolume(gameSoundsVolume);
    levelUpSound.applyVolume(gameSoundsVolume);
};

/**
 * Plays the peanuts going into the counter: one soft bloop for each, like the
 * one of the buttons, a little higher every time. The file starts silent while
 * the peanuts fly, so it is timed with the animation of the peanut shower.
 */
export const playPeanutShowerSound = () => peanutShowerSound.play();

export const playLevelUpSound = () => levelUpSound.play();
