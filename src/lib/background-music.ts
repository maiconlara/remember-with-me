import { type AudioPlayer, createAudioPlayer, setAudioModeAsync } from "expo-audio";

export const DEFAULT_MUSIC_VOLUME = 0.4;

const BACKGROUND_MUSIC = require("../assets/audio/cyberwave-orchestra-puzzle-game-loop.mp3");
const LOUDEST_PLAYER_VOLUME = 0.6;

let backgroundMusicPlayer: AudioPlayer | null = null;
let appliedMusicVolume = 0;

const getBackgroundMusicPlayer = (): AudioPlayer => {
    if (backgroundMusicPlayer) return backgroundMusicPlayer;

    setAudioModeAsync({ interruptionMode: "mixWithOthers", shouldPlayInBackground: false }).catch(() => undefined);
    backgroundMusicPlayer = createAudioPlayer(BACKGROUND_MUSIC);
    backgroundMusicPlayer.loop = true;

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
