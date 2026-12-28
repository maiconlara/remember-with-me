import { Asset } from "expo-asset";

import { getBrowserAudioContext } from "./browser-audio";
import type { ISoundEffect, ISoundEffectOptions } from "./sound-effect";

export type { ISoundEffect };

/**
 * Creates a short sound of the game for the browser. The file is opened once,
 * on the first `applyVolume`, and every `play` sounds at once, over the ones
 * still playing.
 *
 * @param options.name - Names the sound in the development warnings.
 * @param options.loudestPlayerVolume - Volume, from 0 to 1, when the volume
 *             slider is at its end.
 * @param options.startingVolume - Slider position used until `applyVolume` runs.
 * @returns `applyVolume`, which takes a slider position from 0 (no sound) to 1,
 *          and `play`.
 */
export const createSoundEffect = ({
    soundFile,
    name,
    loudestPlayerVolume,
    startingVolume,
}: ISoundEffectOptions): ISoundEffect => {
    let appliedVolume = startingVolume;
    let openedSound: AudioBuffer | null = null;
    let isLoadStarted = false;

    const openSoundFile = async () => {
        const response = await fetch(Asset.fromModule(soundFile).uri);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        openedSound = await getBrowserAudioContext().decodeAudioData(await response.arrayBuffer());
    };

    const loadSound = () => {
        if (isLoadStarted) return;
        isLoadStarted = true;

        openSoundFile().catch((error: unknown) => {
            isLoadStarted = false;
            console.warn(`Could not load the ${name}: ${String(error)}`);
        });
    };

    const applyVolume = (volume: number) => {
        appliedVolume = Number.isFinite(volume) ? volume : startingVolume;
        loadSound();
    };

    const play = () => {
        if (appliedVolume === 0) return;
        if (!openedSound) {
            loadSound();
            return;
        }

        const audioContext = getBrowserAudioContext();
        const soundSource = audioContext.createBufferSource();
        const volumeNode = audioContext.createGain();

        soundSource.buffer = openedSound;
        volumeNode.gain.value = appliedVolume * loudestPlayerVolume;
        soundSource.connect(volumeNode).connect(audioContext.destination);
        soundSource.start();
    };

    return { applyVolume, play };
};
