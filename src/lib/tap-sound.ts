import { Platform } from "react-native";

import { Asset } from "expo-asset";
import { type AudioPlayer, type AudioStatus, createAudioPlayer } from "expo-audio";

import { setGameAudioModeOnce } from "./game-audio-mode";
import { playTapHaptic } from "./haptics";

export const DEFAULT_TAP_SOUND_VOLUME = 0.5;

const TAP_SOUND = require("../assets/audio/tap-bloop.wav");
const LOUDEST_TAP_PLAYER_VOLUME = 0.37;
const TAP_SOUND_PLAYER_COUNT = 4;
const MAX_TAP_SOUND_PLAYER_REPLACEMENTS = 8;

let tapSoundPlayers: AudioPlayer[] = [];
let isTapSoundLoadStarted = false;
let nextTapSoundPlayerIndex = 0;
let appliedTapSoundVolume = DEFAULT_TAP_SOUND_VOLUME;
let tapSoundPlayerReplacementCount = 0;

const getTapPlayerVolume = () => appliedTapSoundVolume * LOUDEST_TAP_PLAYER_VOLUME;

/**
 * Creates a player of the tap sound file. When the phone fails to open the
 * file, the player could never sound again, so it is swapped for a new one
 * before its turn comes.
 *
 * @param tapSoundUri - Address of the tap sound file on the device.
 */
const createTapSoundPlayer = (tapSoundUri: string): AudioPlayer => {
    const player = createAudioPlayer({ uri: tapSoundUri });
    player.volume = getTapPlayerVolume();
    player.addListener("playbackStatusUpdate", (status: AudioStatus) => {
        if (!status.error || Platform.OS === "web") return;
        replaceFailedTapSoundPlayer(player, tapSoundUri, status.error);
    });
    return player;
};

const replaceFailedTapSoundPlayer = (failedPlayer: AudioPlayer, tapSoundUri: string, error: string) => {
    const failedPlayerIndex = tapSoundPlayers.indexOf(failedPlayer);
    if (failedPlayerIndex === -1) return;

    if (tapSoundPlayerReplacementCount >= MAX_TAP_SOUND_PLAYER_REPLACEMENTS) {
        console.warn(`Tap sound failed to load and was not replaced again: ${error}`);
        return;
    }

    tapSoundPlayerReplacementCount += 1;
    console.warn(`Tap sound failed to load, replacing its player: ${error}`);
    tapSoundPlayers[failedPlayerIndex] = createTapSoundPlayer(tapSoundUri);
    failedPlayer.remove();
};

/**
 * Copies the tap sound to the device once and then creates its players. In
 * development the file would otherwise stream from the computer for every
 * player, and a dropped request left one of them silent. Taps take turns
 * among several players: each tap starts one that is already waiting at the
 * beginning, so the sound comes out at once and quick taps overlap.
 *
 * The file ends in silence to last more than a second. Android loads a sound
 * shorter than its output buffer (up to 0.75 s) whole while it waits, closes
 * the output and then plays it silent (androidx/media issue 3610).
 */
const loadTapSoundPlayers = () => {
    if (isTapSoundLoadStarted) return;
    isTapSoundLoadStarted = true;
    setGameAudioModeOnce();

    Asset.fromModule(TAP_SOUND)
        .downloadAsync()
        .then((tapSoundFile) => {
            const tapSoundUri = tapSoundFile.localUri ?? tapSoundFile.uri;
            tapSoundPlayers = Array.from({ length: TAP_SOUND_PLAYER_COUNT }, () => createTapSoundPlayer(tapSoundUri));
        })
        .catch((error: unknown) => {
            isTapSoundLoadStarted = false;
            console.warn(`Could not load the tap sound: ${String(error)}`);
        });
};

/**
 * Sets how loud the tap sound plays, from a position of its slider, and
 * starts loading the sound the first time. The middle of the slider is the
 * soft level chosen for the game, and the end of the slider plays it at twice
 * that volume.
 *
 * @param tapSoundVolume - From 0 (no sound) to 1 (the loudest the game allows).
 */
export const applyTapSoundVolume = (tapSoundVolume: number) => {
    appliedTapSoundVolume = Number.isFinite(tapSoundVolume) ? tapSoundVolume : DEFAULT_TAP_SOUND_VOLUME;
    tapSoundPlayers.forEach((player) => {
        player.volume = getTapPlayerVolume();
    });
    loadTapSoundPlayers();
};

/**
 * Plays the soft "bloop" of a tap on the player whose turn it is, then gets
 * the following player back to the exact beginning. That player last sounded
 * a few taps ago, so its short sound has already ended and nothing is cut.
 */
export const playTapSound = () => {
    if (appliedTapSoundVolume === 0) return;
    if (tapSoundPlayers.length === 0) {
        loadTapSoundPlayers();
        return;
    }

    tapSoundPlayers[nextTapSoundPlayerIndex].play();

    nextTapSoundPlayerIndex = (nextTapSoundPlayerIndex + 1) % tapSoundPlayers.length;
    const upcomingPlayer = tapSoundPlayers[nextTapSoundPlayerIndex];
    upcomingPlayer.pause();
    upcomingPlayer.seekTo(0, 0, 0).catch(() => undefined);
};

/**
 * Touch feedback of buttons and game pieces: the tap sound and, on phones, a
 * light vibration.
 */
export const playTapFeedback = () => {
    playTapSound();
    playTapHaptic();
};
