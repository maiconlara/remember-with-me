import { Asset } from "expo-asset";

import { getBrowserAudioContext, runOnPlayerActions } from "./browser-audio";
import type { IMusicPlayer } from "./music-player";

const VOLUME_SMOOTHING_SECONDS = 0.03;

/**
 * Creates the player that repeats a music file in the browser. Music asked for
 * before the browser allows sound starts on the next tap. It stops while the
 * page is hidden, or it would go on playing with the phone locked.
 *
 * @returns `setVolume`, from 0 to 1, `play`, which goes on from where the
 *          music stopped, and `pause`.
 */
export const createMusicPlayer = (musicFile: number): IMusicPlayer => {
    const audioContext = getBrowserAudioContext();
    const musicElement = new Audio(Asset.fromModule(musicFile).uri);
    const volumeNode = audioContext.createGain();
    let shouldPlay = false;

    musicElement.loop = true;
    musicElement.preload = "auto";
    volumeNode.gain.value = 0;
    audioContext.createMediaElementSource(musicElement).connect(volumeNode).connect(audioContext.destination);

    const playWhenAllowed = () => {
        if (!shouldPlay || document.hidden || !musicElement.paused) return;
        musicElement.play().catch(() => undefined);
    };

    const followPageVisibility = () => {
        if (document.hidden) musicElement.pause();
        else playWhenAllowed();
    };

    runOnPlayerActions(playWhenAllowed);
    document.addEventListener("visibilitychange", followPageVisibility);

    return {
        setVolume: (volume) =>
            volumeNode.gain.setTargetAtTime(volume, audioContext.currentTime, VOLUME_SMOOTHING_SECONDS),
        play: () => {
            shouldPlay = true;
            playWhenAllowed();
        },
        pause: () => {
            shouldPlay = false;
            musicElement.pause();
        },
    };
};
