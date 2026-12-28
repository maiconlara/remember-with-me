import { type IMusicPlayer, createMusicPlayer } from "./music-player";

export const DEFAULT_MUSIC_VOLUME = 0.4;

const BACKGROUND_MUSIC = require("../assets/audio/cyberwave-orchestra-puzzle-game-loop.mp3");
const LOUDEST_PLAYER_VOLUME = 0.6;
const FADE_STEP_MS = 80;
const OPENING_FADE_MS = 2000;
const ROUND_START_FADE_MS = 1200;
const ROUND_END_WAIT_MS = 1500;
const ROUND_END_FADE_MS = 2500;

interface IMusicFade {
    targetRatio: number;
    durationMs: number;
}

let backgroundMusicPlayer: IMusicPlayer | null = null;
let chosenMusicVolume = 0;
let isRoundRunning = false;
let fadeRatio = 0;
let fadeWaitId: ReturnType<typeof setTimeout> | undefined;
let fadeStepsId: ReturnType<typeof setInterval> | undefined;

/**
 * Creates the looping music player once.
 */
const getBackgroundMusicPlayer = (): IMusicPlayer => {
    backgroundMusicPlayer ??= createMusicPlayer(BACKGROUND_MUSIC);
    return backgroundMusicPlayer;
};

/**
 * Opens the music file ahead of time, so it plays as soon as it is asked for.
 */
export const openBackgroundMusic = () => {
    getBackgroundMusicPlayer();
};

const setFadeRatio = (nextFadeRatio: number) => {
    fadeRatio = nextFadeRatio;
    getBackgroundMusicPlayer().setVolume(chosenMusicVolume * LOUDEST_PLAYER_VOLUME * fadeRatio);
};

const stopFading = () => {
    clearTimeout(fadeWaitId);
    clearInterval(fadeStepsId);
};

/**
 * Takes the music little by little to silence, where it pauses, or to the
 * volume the player chose.
 *
 * @param fade.targetRatio - Share of the chosen volume to get to, from 0 to 1.
 */
const fadeMusic = ({ targetRatio, durationMs }: IMusicFade) => {
    const startRatio = fadeRatio;
    const startedAt = Date.now();

    stopFading();
    fadeStepsId = setInterval(() => {
        const progress = Math.min((Date.now() - startedAt) / durationMs, 1);
        setFadeRatio(startRatio + (targetRatio - startRatio) * progress);
        if (progress < 1) return;

        stopFading();
        if (targetRatio === 0) getBackgroundMusicPlayer().pause();
    }, FADE_STEP_MS);
};

const raiseMusic = (durationMs: number) => {
    if (chosenMusicVolume === 0) return;
    setFadeRatio(fadeRatio);
    getBackgroundMusicPlayer().play();
    fadeMusic({ targetRatio: 1, durationMs });
};

/**
 * Starts the looping music when the game opens, rising from silence.
 *
 * @param musicVolume - From 0 (no music) to 1 (the loudest the game allows).
 */
export const startBackgroundMusic = (musicVolume: number) => {
    chosenMusicVolume = musicVolume;
    if (!isRoundRunning) raiseMusic(OPENING_FADE_MS);
};

/**
 * Plays the background music at a position of the music slider right away, or
 * pauses it at 0. The end of the slider stays well below the full player
 * volume, so the music never covers the game. During a round it only takes
 * note of the volume.
 *
 * @param musicVolume - From 0 (no music) to 1 (the loudest the game allows).
 */
export const applyMusicVolume = (musicVolume: number) => {
    chosenMusicVolume = musicVolume;
    if (isRoundRunning) return;

    stopFading();
    setFadeRatio(1);
    if (musicVolume === 0) getBackgroundMusicPlayer().pause();
    else getBackgroundMusicPlayer().play();
};

/**
 * Lowers the music and pauses it, so nothing gets in the way of memorizing.
 */
export const silenceMusicForRound = () => {
    isRoundRunning = true;
    if (backgroundMusicPlayer) fadeMusic({ targetRatio: 0, durationMs: ROUND_START_FADE_MS });
};

/**
 * Brings the music back slowly from where it stopped, after the sounds of the
 * result have started. A new round that starts before that keeps the silence.
 */
export const resumeMusicAfterRound = () => {
    isRoundRunning = false;
    stopFading();
    fadeWaitId = setTimeout(() => raiseMusic(ROUND_END_FADE_MS), ROUND_END_WAIT_MS);
};
