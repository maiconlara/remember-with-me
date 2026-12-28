import { Platform } from "react-native";

import { Asset } from "expo-asset";
import { type AudioPlayer, type AudioStatus, createAudioPlayer } from "expo-audio";

import { setGameAudioModeOnce } from "./game-audio-mode";

interface ISoundEffectOptions {
    soundFile: number;
    name: string;
    playerCount: number;
    loudestPlayerVolume: number;
    startingVolume: number;
}

export interface ISoundEffect {
    applyVolume: (volume: number) => void;
    play: () => void;
}

const MAX_PLAYER_REPLACEMENTS = 8;
const PLAYER_CREATION_GAP_MS = 60;

let lastPlayerCreationTurn: Promise<void> = Promise.resolve();

/**
 * Lets one player of all the sounds be created at a time, with a pause after
 * it. Android builds each one on the thread that draws the screen, so creating
 * them together freezes the game for a moment.
 */
const waitTurnToCreatePlayer = (): Promise<void> => {
    const currentTurn = lastPlayerCreationTurn;
    lastPlayerCreationTurn = currentTurn.then(
        () =>
            new Promise((resolve) => {
                setTimeout(resolve, PLAYER_CREATION_GAP_MS);
            }),
    );
    return currentTurn;
};

/**
 * Creates a short sound of the game, ready to play the moment it is asked for.
 *
 * The sound file is copied to the device once, on the first `applyVolume`, and
 * only then its players are created. In development the file would otherwise
 * stream from the computer for every player, and a dropped request left one
 * of them silent.
 *
 * The file must last more than a second, ending in silence if needed. Android
 * loads a sound shorter than its output buffer (up to 0.75 s) whole while it
 * waits, closes the output and then plays it silent (androidx/media issue 3610).
 *
 * @param options.name - Names the sound in the development warnings.
 * @param options.playerCount - Players that take turns, at least two. Quick
 *             repeats overlap up to this number.
 * @param options.loudestPlayerVolume - Player volume, from 0 to 1, when the
 *             volume slider is at its end.
 * @param options.startingVolume - Slider position used until `applyVolume` runs.
 * @returns `applyVolume`, which takes a slider position from 0 (no sound) to 1,
 *          and `play`.
 */
export const createSoundEffect = ({
    soundFile,
    name,
    playerCount,
    loudestPlayerVolume,
    startingVolume,
}: ISoundEffectOptions): ISoundEffect => {
    const players: AudioPlayer[] = [];
    let isLoadStarted = false;
    let nextPlayerIndex = 0;
    let appliedVolume = startingVolume;
    let playerReplacementCount = 0;

    const getPlayerVolume = () => appliedVolume * loudestPlayerVolume;

    /**
     * Creates a player of the sound file. When the phone fails to open the
     * file, the player could never sound again, so it is swapped for a new one
     * before its turn comes.
     */
    const createPlayer = (soundUri: string): AudioPlayer => {
        const player = createAudioPlayer({ uri: soundUri });
        player.volume = getPlayerVolume();
        player.addListener("playbackStatusUpdate", (status: AudioStatus) => {
            if (!status.error || Platform.OS === "web") return;
            replaceFailedPlayer(player, soundUri, status.error);
        });
        return player;
    };

    const replaceFailedPlayer = (failedPlayer: AudioPlayer, soundUri: string, error: string) => {
        const failedPlayerIndex = players.indexOf(failedPlayer);
        if (failedPlayerIndex === -1) return;

        if (playerReplacementCount >= MAX_PLAYER_REPLACEMENTS) {
            console.warn(`${name} failed to load and was not replaced again: ${error}`);
            return;
        }

        playerReplacementCount += 1;
        console.warn(`${name} failed to load, replacing its player: ${error}`);
        players[failedPlayerIndex] = createPlayer(soundUri);
        failedPlayer.remove();
    };

    const createMissingPlayers = async (soundUri: string) => {
        while (players.length < playerCount) {
            await waitTurnToCreatePlayer();
            players.push(createPlayer(soundUri));
        }
    };

    const loadPlayers = () => {
        if (isLoadStarted) return;
        isLoadStarted = true;
        setGameAudioModeOnce();

        Asset.fromModule(soundFile)
            .downloadAsync()
            .then((downloadedFile) => createMissingPlayers(downloadedFile.localUri ?? downloadedFile.uri))
            .catch((error: unknown) => {
                isLoadStarted = false;
                console.warn(`Could not load the ${name}: ${String(error)}`);
            });
    };

    const applyVolume = (volume: number) => {
        appliedVolume = Number.isFinite(volume) ? volume : startingVolume;
        players.forEach((player) => {
            player.volume = getPlayerVolume();
        });
        loadPlayers();
    };

    /**
     * Plays the sound on the player whose turn it is, already waiting at the
     * beginning, then gets the following player back to the exact beginning.
     * That player last sounded some turns ago, so nothing is cut.
     */
    const play = () => {
        if (appliedVolume === 0) return;
        if (players.length < playerCount) {
            loadPlayers();
            return;
        }

        players[nextPlayerIndex].play();

        nextPlayerIndex = (nextPlayerIndex + 1) % players.length;
        const upcomingPlayer = players[nextPlayerIndex];
        upcomingPlayer.pause();
        upcomingPlayer.seekTo(0, 0, 0).catch(() => undefined);
    };

    return { applyVolume, play };
};
