import { type AudioStatus, createAudioPlayer } from "expo-audio";

import { setGameAudioModeOnce } from "./game-audio-mode";

export interface IMusicPlayer {
    setVolume: (volume: number) => void;
    play: () => void;
    pause: () => void;
}

/**
 * Warns when the phone could not load or play the music, so a silent failure
 * shows up on the development error overlay.
 */
const warnWhenMusicFails = (status: AudioStatus) => {
    if (status.error) console.warn(`Background music failed to play: ${status.error}`);
};

/**
 * Creates the player that repeats a music file.
 *
 * @returns `setVolume`, from 0 to 1, `play`, which goes on from where the
 *          music stopped, and `pause`.
 */
export const createMusicPlayer = (musicFile: number): IMusicPlayer => {
    setGameAudioModeOnce();
    const audioPlayer = createAudioPlayer(musicFile);
    audioPlayer.loop = true;
    audioPlayer.addListener("playbackStatusUpdate", warnWhenMusicFails);

    return {
        setVolume: (volume) => {
            audioPlayer.volume = volume;
        },
        play: () => {
            if (!audioPlayer.playing) audioPlayer.play();
        },
        pause: () => audioPlayer.pause(),
    };
};
