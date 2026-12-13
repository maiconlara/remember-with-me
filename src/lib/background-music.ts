import { Platform } from "react-native";

import { type AudioPlayer, type AudioStatus, createAudioPlayer, setAudioModeAsync } from "expo-audio";

export const DEFAULT_MUSIC_VOLUME = 0.4;

const BACKGROUND_MUSIC = require("../assets/audio/cyberwave-orchestra-puzzle-game-loop.mp3");
const LOUDEST_PLAYER_VOLUME = 0.6;

let backgroundMusicPlayer: AudioPlayer | null = null;
let appliedMusicVolume = 0;

/**
 * Warns when the phone could not load or play the music, so a silent failure
 * shows up on the development error overlay. On the web the browser blocking
 * sound before the first tap is expected, so it is not reported.
 */
const warnWhenBackgroundMusicFails = (status: AudioStatus) => {
    if (!status.error || Platform.OS === "web") return;
    console.warn(`Background music failed to play: ${status.error}`);
};

/**
 * Creates the looping music player once. The music plays even with the phone
 * on silent or vibrate, since the volume slider is how players turn it off,
 * and it mixes with sound from other apps instead of stopping them.
 */
const getBackgroundMusicPlayer = (): AudioPlayer => {
    if (backgroundMusicPlayer) return backgroundMusicPlayer;

    setAudioModeAsync({
        playsInSilentMode: true,
        interruptionMode: "mixWithOthers",
        shouldPlayInBackground: false,
    }).catch((error: unknown) => console.warn(`Could not set the audio mode: ${String(error)}`));
    backgroundMusicPlayer = createAudioPlayer(BACKGROUND_MUSIC);
    backgroundMusicPlayer.loop = true;
    backgroundMusicPlayer.addListener("playbackStatusUpdate", warnWhenBackgroundMusicFails);

    return backgroundMusicPlayer;
};

/**
 * Plays the looping background music at a position of the music slider, or
 * pauses it at 0. The end of the slider stays well below the full player
 * volume, so the music never covers the game.
 *
 * @param musicVolume - From 0 (no music) to 1 (the loudest the game allows).
 */
export const applyMusicVolume = (musicVolume: number) => {
    const player = getBackgroundMusicPlayer();
    appliedMusicVolume = musicVolume;
    player.volume = musicVolume * LOUDEST_PLAYER_VOLUME;

    if (musicVolume === 0) {
        player.pause();
        return;
    }
    if (!player.playing) player.play();
};

/**
 * Starts the music again when it should be playing but is not, such as on the
 * web, where the browser only lets sound start after the first tap.
 */
export const resumeBackgroundMusicIfStopped = () => {
    if (appliedMusicVolume === 0 || !backgroundMusicPlayer || backgroundMusicPlayer.playing) return;
    backgroundMusicPlayer.play();
};
